import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsPagingSchema } from '../components'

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

export const starsListHandler = new Hono().get(
  '/stars.list',
  describeRoute({
    description: 'Lists stars for a user.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/stars.list',
    },
    operationId: 'stars_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    items: Type.Array(Type.Any()),
                    ok: DefsOkTrueSchema,
                    paging: Type.Optional(ObjsPagingSchema),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from stars.list method',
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
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('token_revoked'),
                      Type.Literal('no_permission'),
                      Type.Literal('org_login_required'),
                      Type.Literal('user_is_bot'),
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
                      Type.Literal('fatal_error'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from stars.list method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['stars:read'] }],
    tags: ['stars'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        token: Type.Optional(Type.String()),
        count: Type.Optional(Type.String()),
        page: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
