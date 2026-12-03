import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SksClusterDeprecatedResourceSchema } from '../components'

export const sksClusterDeprecatedResourcesHandler = new Hono().get(
  '/sks-cluster-deprecated-resources/:id',
  describeRoute({
    tags: ['cluster'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Array(SksClusterDeprecatedResourceSchema)),
            ),
          },
        },
      },
    },
    description: 'This operation returns the deprecated resources for a given cluster',
    summary: 'Resources that are scheduled to be removed in future kubernetes releases',
    operationId: 'list-sks-cluster-deprecated-resources',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
