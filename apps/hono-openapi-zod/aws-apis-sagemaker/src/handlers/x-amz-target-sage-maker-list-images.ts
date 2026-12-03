import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.ListImages'),
    }),
  ),
  validator('json', ListImagesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
