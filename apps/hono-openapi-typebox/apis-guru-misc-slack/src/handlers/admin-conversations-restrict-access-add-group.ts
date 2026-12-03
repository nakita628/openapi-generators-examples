import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const adminConversationsRestrictAccessAddGroupHandler = new Hono().post(
  '/admin.conversations.restrictAccess.addGroup',
  describeRoute({
    description: 'Add an allowlist of IDP groups for accessing a channel',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.restrictAccess.addGroup',
    },
    operationId: 'admin_conversations_restrictAccess_addGroup',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkTrueSchema },
                  {
                    description:
                      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkFalseSchema },
                  {
                    description:
                      'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.conversations:write'] }],
    tags: ['admin.conversations.restrictAccess', 'admin'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        channel_id: Type.String({ description: 'The channel to link this group to.' }),
        group_id: Type.String({
          description:
            'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to be an allowlist for the private channel.',
        }),
        team_id: Type.Optional(
          Type.String({
            description:
              'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
          }),
        ),
        token: Type.String({
          description: 'Authentication token. Requires scope: `admin.conversations:write`',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
