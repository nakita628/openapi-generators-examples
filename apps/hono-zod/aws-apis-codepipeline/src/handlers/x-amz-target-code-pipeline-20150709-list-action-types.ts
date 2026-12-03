import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListActionTypesInputSchema } from '../components'

export const xAmzTargetCodePipeline20150709ListActionTypesHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.ListActionTypes',
  sValidator('query', z.object({ nextToken: z.string().exactOptional() })),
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
      'x-amz-target': z.literal('CodePipeline_20150709.ListActionTypes'),
    }),
  ),
  sValidator('json', ListActionTypesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
