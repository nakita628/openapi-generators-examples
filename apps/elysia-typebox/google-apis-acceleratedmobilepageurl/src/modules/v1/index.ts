import { Elysia } from 'elysia'
import {
  AmpUrlSchema,
  AmpUrlErrorSchema,
  BatchGetAmpUrlsRequestSchema,
  BatchGetAmpUrlsResponseSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AmpUrl: AmpUrlSchema,
    AmpUrlError: AmpUrlErrorSchema,
    BatchGetAmpUrlsRequest: BatchGetAmpUrlsRequestSchema,
    BatchGetAmpUrlsResponse: BatchGetAmpUrlsResponseSchema,
  })
  .post('/v1/ampUrls:batchGet', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.acceleratedmobilepageurlAmpUrlsBatchGetQuery,
    body: 'BatchGetAmpUrlsRequest',
    response: { 200: 'BatchGetAmpUrlsResponse' },
    detail: {
      tags: ['ampUrls'],
      description:
        'Returns AMP URL(s) and equivalent [AMP Cache URL(s)](/amp/cache/overview#amp-cache-url-format).',
      operationId: 'acceleratedmobilepageurl.ampUrls.batchGet',
    },
  })
