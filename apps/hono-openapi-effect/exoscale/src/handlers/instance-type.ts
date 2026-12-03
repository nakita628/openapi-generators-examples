import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InstanceTypeSchema } from '../components'

export const instanceTypeHandler = new Hono()
  .get(
    '/instance-type/:id',
    describeRoute({
      tags: ['instance-type'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(InstanceTypeSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve Instance Type details',
      operationId: 'get-instance-type',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'instance-types': Schema.optionalKey(Schema.Array(InstanceTypeSchema)),
                  }),
                ),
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
