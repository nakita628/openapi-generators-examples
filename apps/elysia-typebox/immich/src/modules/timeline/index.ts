import { Elysia } from 'elysia'
import {
  AssetVisibilitySchema,
  TimeBucketAssetResponseDtoSchema,
  TimeBucketsResponseDtoSchema,
} from '../../components/schemas'
import { TimelineModel } from './model'

export const timeline = new Elysia()
  .model({
    AssetVisibility: AssetVisibilitySchema,
    TimeBucketAssetResponseDto: TimeBucketAssetResponseDtoSchema,
    TimeBucketsResponseDto: TimeBucketsResponseDtoSchema,
  })
  .get('/timeline/bucket', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimelineModel.getTimeBucketQuery,
    response: { 200: 'TimeBucketAssetResponseDto' },
    detail: {
      tags: ['Timeline'],
      summary: 'Get time bucket',
      description: 'Retrieve a string of all asset ids in a given time bucket.',
      operationId: 'getTimeBucket',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/timeline/buckets', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimelineModel.getTimeBucketsQuery,
    response: { 200: TimelineModel.getTimeBucketsResponse200 },
    detail: {
      tags: ['Timeline'],
      summary: 'Get time buckets',
      description: 'Retrieve a list of all minimal time buckets.',
      operationId: 'getTimeBuckets',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
