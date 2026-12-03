import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema } from '../components'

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

export const pinsListHandler = new Hono().get(
  '/pins.list',
  describeRoute({
    description: 'Lists items pinned to a channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/pins.list',
    },
    operationId: 'pins_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  items: [
                    {
                      channel: 'C2U86NC6H',
                      created: 1508881078,
                      created_by: 'U2U85N1RZ',
                      message: {
                        permalink:
                          'https://hitchhikers.slack.com/archives/C2U86NC6H/p1508197641000151',
                        pinned_to: ['C2U86NC6H'],
                        text: 'What is the meaning of life?',
                        ts: '1508197641.000151',
                        type: 'message',
                        user: 'U2U85N1RZ',
                      },
                      type: 'message',
                    },
                    {
                      channel: 'C2U86NC6H',
                      created: 1508880991,
                      created_by: 'U2U85N1RZ',
                      message: {
                        permalink:
                          'https://hitchhikers.slack.com/archives/C2U86NC6H/p1508284197000015',
                        pinned_to: ['C2U86NC6H'],
                        text: 'The meaning of life, the universe, and everything is 42.',
                        ts: '1503289197.000015',
                        type: 'message',
                        user: 'U2U85N1RZ',
                      },
                      type: 'message',
                    },
                  ],
                  ok: true,
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Any({ description: 'Schema for successful response from pins.list method' }),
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
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('channel_not_found'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('no_permission'),
                      Type.Literal('invalid_arg_name'),
                      Type.Literal('invalid_array_arg'),
                      Type.Literal('invalid_charset'),
                      Type.Literal('invalid_form_data'),
                      Type.Literal('invalid_post_type'),
                      Type.Literal('missing_post_type'),
                      Type.Literal('team_added_to_org'),
                      Type.Literal('invalid_json'),
                      Type.Literal('json_not_object'),
                      Type.Literal('request_timeout'),
                      Type.Literal('upgrade_required'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from pins.list method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['pins:read'] }],
    tags: ['pins'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ token: Type.String(), channel: Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
