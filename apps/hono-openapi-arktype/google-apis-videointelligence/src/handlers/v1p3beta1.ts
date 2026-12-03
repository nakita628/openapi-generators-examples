import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    }),
  ),
  validator('json', GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
