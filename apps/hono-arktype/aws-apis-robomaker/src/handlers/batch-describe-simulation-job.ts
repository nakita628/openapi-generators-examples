import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ArnSchema } from '../components'

export const batchDescribeSimulationJobHandler = new Hono().post(
  '/batchDescribeSimulationJob',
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
    }),
  ),
  sValidator(
    'json',
    type({
      jobs: type(type(ArnSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe('A list of Amazon Resource Names (ARNs) of simulation jobs to describe.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
