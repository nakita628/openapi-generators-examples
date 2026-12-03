import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const sksClusterVersionHandler = new Hono().get(
  '/sks-cluster-version',
  describeRoute({
    tags: ['cluster'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  'sks-cluster-versions': Schema.optionalKey(Schema.Array(Schema.String)),
                }),
              ),
            ),
          },
        },
      },
    },
    description: '',
    summary: 'List available versions for SKS clusters',
    operationId: 'list-sks-cluster-versions',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'include-deprecated': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
