import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseResponse } from '../components'

export const refreshHandler = new Hono().post(
  '/refresh',
  describeRoute({
    operationId: 'RefreshEntity',
    tags: ['Entity'],
    description: 'Refresh the entity related to entityRef.',
    responses: {
      '200': { description: 'Refreshed' },
      '400': ErrorResponseResponse,
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          authorizationToken: Schema.optionalKey(Schema.String),
          entityRef: Schema.String.annotate({
            description: 'The reference to a single entity that should be refreshed',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['authorizationToken', 'entityRef'].includes(key)),
          ),
        )
        .annotate({ description: 'Options for requesting a refresh of entities in the catalog.' }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
