import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeGatewayInformationInputSchema } from '../components'

export const xAmzTargetStorageGateway20130630DescribeGatewayInformationHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation',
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
      'x-amz-target': "'StorageGateway_20130630.DescribeGatewayInformation'",
    }),
  ),
  sValidator('json', DescribeGatewayInformationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
