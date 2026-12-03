import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema, ModelRespSchema } from '../components'

export const getModelsHandler = new Hono().get(
  '/getModels',
  describeRoute({
    description:
      'Get brand model names for currently active models. This endpoint does not return model names that have been discontinued or have \nsold less than 10 vehicles in the last month and a half.\n\nThese names are used as arguments for other endpoints. The names are generally not case sensitive\nwhen used with other endpoints, but it is best practice to use the names returned by this endpoint without changes.',
    operationId: 'getModelNames_getModels_get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ModelRespSchema)) },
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
    summary: 'Get a list of model names',
    tags: ['Static Data', 'Starter Plan Or Greater'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String, brandName: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
