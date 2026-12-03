import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EnableServiceRequestSchema, EnableServiceResponseSchema } from '../components'

export const enableserviceHandler = new Hono().post(
  '/enableservice',
  describeRoute({
    description:
      'It conveys the services that will be enabled for the POI Terminal without the request of the Sale System, and a possible invitation for the Customer to start the services.\nContent of the Enable Service Request message.',
    summary: 'EnableService Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EnableServiceResponseSchema)),
          },
        },
        description:
          'It conveys the result of the Enable Service processing.\nContent of the Enable Service Response message.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(EnableServiceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
