import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListCuratedEnvironmentImagesInputSchema } from '../components'

export const xAmzTargetCodeBuild20161006ListCuratedEnvironmentImagesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListCuratedEnvironmentImages',
  sValidator(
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
  sValidator('json', ListCuratedEnvironmentImagesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
