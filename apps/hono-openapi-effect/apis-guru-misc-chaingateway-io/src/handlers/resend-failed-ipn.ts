import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ResendFailedIPNSchema, ResendFailedIPNRequestSchema } from '../components'

export const resendFailedIpnHandler = new Hono().post(
  '/resendFailedIPN',
  describeRoute({
    deprecated: false,
    description: 'Returns all subscriptions/IPNs created with an account.',
    operationId: 'resendFailedIPN',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { id: 17766, ok: true },
            schema: resolver(Schema.toStandardSchemaV1(ResendFailedIPNSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'resendFailedIPN',
    tags: ['Subscription/IPN Requests'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.annotate({
          jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
        }),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ResendFailedIPNRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
