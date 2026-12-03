import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorSchema, ResponsivityListSchema } from '../components'

export const responsivityHandler = new Hono().get(
  '/responsivity',
  describeRoute({
    description:
      'View your statistical analysis of responsiveness to our translation projects, invitations, notifications and such.',
    operationId: 'getResponsivity',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResponsivityListSchema)),
          },
        },
        description: 'Vendor responsivity stats',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'VendorNotFound - this is not a vendor user account',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'UserNotFound',
      },
    },
    summary: 'View your vendor responsiveness',
    tags: ['User'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        period: Schema.Literals(['monthly', 'weekly']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('monthly')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
