import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorGenericSchema, RelationshipNamespacesSchema } from '../components'

export const namespacesHandler = new Hono().get(
  '/namespaces',
  describeRoute({
    description: 'Get all namespaces',
    operationId: 'listRelationshipNamespaces',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RelationshipNamespacesSchema)),
          },
        },
        description: 'relationshipNamespaces',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
        },
        description: 'errorGeneric',
      },
    },
    summary: 'Query namespaces',
    tags: ['relationship'],
  }),
  (c) => { throw new Error('Not implemented') },
)
