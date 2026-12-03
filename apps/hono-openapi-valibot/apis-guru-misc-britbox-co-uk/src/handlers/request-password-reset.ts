import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PasswordResetEmailRequestSchema, ServiceErrorSchema } from '../components'

export const requestPasswordResetHandler = new Hono().post(
  '/request-password-reset',
  describeRoute({
    description:
      'Request the password of an account\'s primary profile be reset.\n\nShould be called when a user has forgotten their password.\n\nThis will send an email with a password reset link to the email address of the\nprimary profile of an account.\n\nThe link, once clicked, should take the user to the "reset-password" page of the\nwebsite. Here they will enter their new password and submit to the /reset-password\nendpoint here, along with the password reset token provided in the original link.\n',
    operationId: 'forgotPassword',
    responses: {
      '204': { description: 'OK' },
      '400': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Bad request.',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Invalid access token.',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Forbidden.',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Not found.',
      },
      '415': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Internal server error.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Service error.',
      },
    },
    tags: ['support'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        ff: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
        lang: v.string(),
      }),
    ),
  ),
  validator('json', PasswordResetEmailRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
