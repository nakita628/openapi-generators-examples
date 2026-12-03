import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema,
  GoogleLongrunningOperationSchema,
} from '../components'

export const v1p3beta1Handler = new Hono().post(
  '/v1p3beta1/videos:annotate',
  describeRoute({
    description:
      'Performs asynchronous video annotation. Progress and results can be retrieved through the `google.longrunning.Operations` interface. `Operation.metadata` contains `AnnotateVideoProgress` (progress). `Operation.response` contains `AnnotateVideoResponse` (results).',
    operationId: 'videointelligence.videos.annotate',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GoogleLongrunningOperationSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
      },
    ],
    tags: ['videos'],
  }),
  validator(
    'query',
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  ),
  validator('json', GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
