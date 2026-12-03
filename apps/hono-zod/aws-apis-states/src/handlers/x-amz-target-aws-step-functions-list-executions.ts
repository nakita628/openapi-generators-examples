import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListExecutionsInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsListExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListExecutions',
  sValidator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AWSStepFunctions.ListExecutions'),
    }),
  ),
  sValidator('json', ListExecutionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
