import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'deploy-targets': Schema.optionalKey(Schema.Array(DeployTargetSchema)),
                  }),
                ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeployTargetSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve Deploy Target details',
      operationId: 'get-deploy-target',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
