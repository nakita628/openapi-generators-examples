import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeDomainInputSchema } from '../components'

export const xAmzTargetSimpleWorkflowServiceDescribeDomainHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.DescribeDomain',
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
      'x-amz-target': "'SimpleWorkflowService.DescribeDomain'",
    }),
  ),
  sValidator('json', DescribeDomainInputSchema),
  (c) => { throw new Error('Not implemented') },
)
