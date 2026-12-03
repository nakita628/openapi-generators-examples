import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { GetMetastoreSummaryResponseSchema } from '../components'

export const metastoreSummaryHandler = new Hono().get(
  '/metastore_summary',
  describeRoute({
    tags: ['Metastores'],
    operationId: 'summary',
    summary: 'Get metastore summary',
    description:
      'Gets information about the metastore hosted by this Unity Catalog service (currently the service hosts only one metastore)\n',
    responses: {
      '200': {
        description: 'The metastore summary was successfully retrieved.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetMetastoreSummaryResponseSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
