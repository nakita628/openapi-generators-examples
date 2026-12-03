import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListImagesResponseSchema, ListImagesRequestSchema } from '../components'

export const xAmzTargetSageMakerListImagesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListImages',
  describeRoute({
    operationId: 'ListImages',
    description:
      'Lists the images in your account and their properties. The list can be filtered by creation time or modified time, and whether the image name contains a specified string.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListImagesResponseSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.ListImages'",
    }),
  ),
  validator('json', ListImagesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
