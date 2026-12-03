import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DbaasExternalIntegrationSchema } from '../components'

export const dbaasExternalIntegrationHandler = new Hono().get(
  '/dbaas-external-integration/:integration-id',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(DbaasExternalIntegrationSchema) } },
      },
    },
    description: '[BETA] Get a DBaaS external integration',
    summary: '',
    operationId: 'get-dbaas-external-integration',
  }),
  validator(
    'param',
    v.object({
      'integration-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
