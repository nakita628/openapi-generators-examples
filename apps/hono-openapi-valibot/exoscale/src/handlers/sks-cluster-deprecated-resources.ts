import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SksClusterDeprecatedResourceSchema } from '../components'

export const sksClusterDeprecatedResourcesHandler = new Hono().get(
  '/sks-cluster-deprecated-resources/:id',
  describeRoute({
    tags: ['cluster'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(v.array(SksClusterDeprecatedResourceSchema)) },
        },
      },
    },
    description: 'This operation returns the deprecated resources for a given cluster',
    summary: 'Resources that are scheduled to be removed in future kubernetes releases',
    operationId: 'list-sks-cluster-deprecated-resources',
  }),
  validator(
    'param',
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
