import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const dbaasCaCertificateHandler = new Hono().get(
  '/dbaas-ca-certificate',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ certificate: Schema.optionalKey(Schema.String) }),
              ),
            ),
          },
        },
      },
    },
    description:
      'Returns a CA Certificate required to reach a DBaaS service through a TLS-protected connection.',
    summary: 'Get DBaaS CA Certificate',
    operationId: 'get-dbaas-ca-certificate',
  }),
  (c) => { throw new Error('Not implemented') },
)
