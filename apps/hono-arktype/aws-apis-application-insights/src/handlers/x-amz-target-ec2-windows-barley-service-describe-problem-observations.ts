import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeProblemObservationsRequestSchema } from '../components'

export const xAmzTargetEc2WindowsBarleyServiceDescribeProblemObservationsHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations',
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
      'x-amz-target': "'EC2WindowsBarleyService.DescribeProblemObservations'",
    }),
  ),
  sValidator('json', DescribeProblemObservationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
