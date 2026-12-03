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

export const conversationsLeaveHandler = new Hono().post(
  '/conversations.leave',
  describeRoute({
    description: 'Leaves a conversation.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.leave',
    },
    operationId: 'conversations_leave',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { not_in_channel: Type.Optional(Type.Literal(true)), ok: DefsOkTrueSchema },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from conversations.leave method',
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
            examples: { response: { value: { error: 'cant_leave_general', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('method_not_supported_for_channel_type'),
                      Type.Literal('last_member'),
                      Type.Literal('missing_scope'),
                      Type.Literal('channel_not_found'),
                      Type.Literal('is_archived'),
                      Type.Literal('cant_leave_general'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('user_is_bot'),
                      Type.Literal('user_is_restricted'),
                      Type.Literal('user_is_ultra_restricted'),
                      Type.Literal('invalid_arg_name'),
                      Type.Literal('invalid_array_arg'),
                      Type.Literal('invalid_charset'),
                      Type.Literal('invalid_form_data'),
                      Type.Literal('invalid_post_type'),
                      Type.Literal('missing_post_type'),
                      Type.Literal('invalid_json'),
                      Type.Literal('json_not_object'),
                      Type.Literal('request_timeout'),
                      Type.Literal('upgrade_required'),
                      Type.Literal('team_added_to_org'),
                      Type.Literal('missing_charset'),
                      Type.Literal('superfluous_charset'),
                    ]),
                    needed: Type.Optional(Type.String()),
                    ok: DefsOkFalseSchema,
                    provided: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from conversations.leave method',
                  },
                ),
              ),
            ),
          },
        },
        description:
          'Typical error response when attempting to leave a workspace\'s "general" channel',
      },
    },
    security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    tags: ['conversations'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        channel: Type.Optional(Type.String({ description: 'Conversation to leave' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
