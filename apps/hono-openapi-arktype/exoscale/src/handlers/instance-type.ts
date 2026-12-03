import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { InstanceTypeSchema } from '../components'

export const instanceTypeHandler = new Hono()
  .get(
    '/instance-type/:id',
    describeRoute({
      tags: ['instance-type'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(InstanceTypeSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Instance Type details',
      operationId: 'get-instance-type',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance-type',
    describeRoute({
      tags: ['instance-type'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(type({ 'instance-types?': type(InstanceTypeSchema).array() })),
            },
          },
        },
      },
      description: '',
      summary: 'List Compute instance Types',
      operationId: 'list-instance-types',
    }),
    (c) => { throw new Error('Not implemented') },
  )
