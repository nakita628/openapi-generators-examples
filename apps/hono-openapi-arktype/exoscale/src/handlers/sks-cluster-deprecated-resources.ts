import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(type(SksClusterDeprecatedResourceSchema).array()),
          },
        },
      },
    },
    description: 'This operation returns the deprecated resources for a given cluster',
    summary: 'Resources that are scheduled to be removed in future kubernetes releases',
    operationId: 'list-sks-cluster-deprecated-resources',
  }),
  validator('param', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
