import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateSolutionRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeCreateSolutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateSolution',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonPersonalize.CreateSolution'",
    }),
  ),
  sValidator('json', CreateSolutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
