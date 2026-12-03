import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BigOvenModelAPI2CollectionInfoSchema } from '../components'

export const collectionsHandler = new Hono().get(
  '/collections',
  describeRoute({
    deprecated: false,
    operationId: 'Collection_Collections',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Array(BigOvenModelAPI2CollectionInfoSchema)),
            ),
          },
          'application/xml': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Array(BigOvenModelAPI2CollectionInfoSchema)),
            ),
          },
          'text/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Array(BigOvenModelAPI2CollectionInfoSchema)),
            ),
          },
          'text/xml': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Array(BigOvenModelAPI2CollectionInfoSchema)),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary:
      'Get the list of current, seasonal recipe collections. From here, you can use the /collection/{id} endpoint to retrieve the recipes in those collections.',
    tags: ['Collection'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ test: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
