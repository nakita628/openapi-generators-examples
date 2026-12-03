import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeBuild_20161006.ListCuratedEnvironmentImages'),
    }),
  ),
  validator('json', ListCuratedEnvironmentImagesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
