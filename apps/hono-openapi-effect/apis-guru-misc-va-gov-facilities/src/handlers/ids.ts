import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiErrorSchema, FacilitiesIdsResponseSchema, GenericErrorSchema } from '../components'

export const idsHandler = new Hono().get(
  '/ids',
  describeRoute({
    description: 'Retrieves all available facility IDs only',
    operationId: 'getFacilityIds',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FacilitiesIdsResponseSchema)),
          },
        },
        description: 'Success',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'Missing API token',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'Invalid API token',
      },
      '406': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Requested format unacceptable',
      },
      '429': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'API rate limit exceeded',
      },
    },
    security: [{ apikey: [] }],
    summary: 'Bulk download of all facility IDs',
    tags: ['facilities'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        type: Schema.optionalKey(Schema.Literals(['health', 'cemetery', 'benefits', 'vet_center'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
