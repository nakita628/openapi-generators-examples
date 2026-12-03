import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema, RegionRespSchema } from '../components'

export const getRegionsHandler = new Hono().get(
  '/getRegions',
  describeRoute({
    description:
      'Get region names. These names are used as arguments for other endpoints. The names are generally not case sensitive\nwhen used with other endpoints, but it is best practice to use the names returned by this endpoint without changes.',
    operationId: 'getRegions_getRegions_get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(RegionRespSchema)) },
        },
        description: 'Successful Response',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
        description: 'Validation Error',
      },
    },
    summary: 'Get a list of region names',
    tags: ['Static Data', 'Starter Plan Or Greater'],
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
