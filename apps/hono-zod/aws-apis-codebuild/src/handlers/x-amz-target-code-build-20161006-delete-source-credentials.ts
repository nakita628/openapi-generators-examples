import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeleteSourceCredentialsInputSchema } from '../components'

export const xAmzTargetCodeBuild20161006DeleteSourceCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteSourceCredentials',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeBuild_20161006.DeleteSourceCredentials'),
    }),
  ),
  sValidator('json', DeleteSourceCredentialsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
