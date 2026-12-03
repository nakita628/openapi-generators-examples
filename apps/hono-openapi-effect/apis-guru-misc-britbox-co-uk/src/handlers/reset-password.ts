import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { PasswordResetRequestSchema, ServiceErrorSchema } from '../components'

export const resetPasswordHandler = new Hono().post(
  '/reset-password',
  describeRoute({
    description:
      'When a user requests to reset their password via the /request-password-reset endpoint, an\nemail is sent to the email address of the primary profile of the account. This email contains a link\nwith a reset token as query parameter. The link should take the user to the "reset-password"\npage of the website.\n\nFrom the reset-password page a user should enter the new password they wish to use. \nIt should then be submitted to this endpoint,\nalong with the reset token from the email link. \nThe token should be provided in the body as resetToken property.\n',
    operationId: 'resetPassword',
    responses: {
      '204': { description: 'OK' },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Bad request.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Invalid access token.',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Forbidden.',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Not found.',
      },
      '415': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal server error.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Service error.',
      },
    },
    tags: ['support'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        ff: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
            ),
          ),
        ),
        lang: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PasswordResetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
