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

export const dialogOpenHandler = new Hono().get(
  '/dialog.open',
  describeRoute({
    description: 'Open a dialog with a user',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/dialog.open',
    },
    operationId: 'dialog_open',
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
                    additionalProperties: false,
                    description: 'Schema for successful response from dialog.open method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical success response is quite minimal.',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'missing_trigger', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('validation_errors'),
                      Type.Literal('missing_trigger'),
                      Type.Literal('missing_dialog'),
                      Type.Literal('trigger_exchanged'),
                      Type.Literal('trigger_expired'),
                      Type.Literal('invalid_trigger'),
                      Type.Literal('app_missing_action_url'),
                      Type.Literal('cannot_create_dialog'),
                      Type.Literal('failed_sending_dialog'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('token_revoked'),
                      Type.Literal('no_permission'),
                      Type.Literal('org_login_required'),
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
                    description: 'Schema for error response from dialog.open method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response, before getting to any possible validation errors.',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['dialog'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ dialog: Type.String(), trigger_id: Type.String() })),
  ),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
