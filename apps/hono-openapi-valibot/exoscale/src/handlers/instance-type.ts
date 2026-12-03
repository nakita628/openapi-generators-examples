import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  .get(
    '/instance-type',
    describeRoute({
      tags: ['instance-type'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ 'instance-types': v.array(InstanceTypeSchema) })),
              ),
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
