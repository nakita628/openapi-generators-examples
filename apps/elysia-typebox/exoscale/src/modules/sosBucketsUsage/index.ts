import { Elysia } from 'elysia'
import { SosBucketUsageSchema, ZoneNameSchema } from '../../components/schemas'
import { SosBucketsUsageModel } from './model'

export const sosBucketsUsage = new Elysia()
  .model({ SosBucketUsage: SosBucketUsageSchema, ZoneName: ZoneNameSchema })
  .get('/sos-buckets-usage', () => { throw new Error('Not implemented') }, {
    response: { 200: SosBucketsUsageModel.listSosBucketsUsageResponse200 },
    detail: {
      tags: ['sos'],
      summary: 'List SOS Buckets Usage',
      operationId: 'list-sos-buckets-usage',
    },
  })
