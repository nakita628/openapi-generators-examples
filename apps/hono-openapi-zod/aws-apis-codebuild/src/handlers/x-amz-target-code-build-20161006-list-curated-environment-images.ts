import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListCuratedEnvironmentImagesOutputSchema,
  ListCuratedEnvironmentImagesInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006ListCuratedEnvironmentImagesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListCuratedEnvironmentImages',
  describeRoute({
    operationId: 'ListCuratedEnvironmentImages',
    description: 'Gets information about Docker images that are managed by CodeBuild.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListCuratedEnvironmentImagesOutputSchema) },
        },
      },
    },
  }),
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
      'x-amz-target': z.literal('CodeBuild_20161006.ListCuratedEnvironmentImages'),
    }),
  ),
  validator('json', ListCuratedEnvironmentImagesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
