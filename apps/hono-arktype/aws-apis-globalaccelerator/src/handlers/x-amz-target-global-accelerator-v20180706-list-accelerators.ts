import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListAcceleratorsRequestSchema } from '../components'

export const xAmzTargetGlobalAcceleratorV20180706ListAcceleratorsHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'GlobalAccelerator_V20180706.ListAccelerators'",
    }),
  ),
  sValidator('json', ListAcceleratorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
