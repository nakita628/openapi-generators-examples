import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DeployTargetSchema } from '../components'

export const deployTargetHandler = new Hono()
  .get(
    '/deploy-target',
    describeRoute({
      tags: ['deploy-target'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ 'deploy-targets': v.array(DeployTargetSchema) })),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List Deploy Targets',
      operationId: 'list-deploy-targets',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy-target/:id',
    describeRoute({
      tags: ['deploy-target'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DeployTargetSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Deploy Target details',
      operationId: 'get-deploy-target',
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
