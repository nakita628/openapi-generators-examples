import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListSourceCredentialsInputSchema } from '../components'

export const xAmzTargetCodeBuild20161006ListSourceCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListSourceCredentials',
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
      'x-amz-target': z.literal('CodeBuild_20161006.ListSourceCredentials'),
    }),
  ),
  sValidator('json', ListSourceCredentialsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
