import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeNamespaceRequestSchema } from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace',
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
      'x-amz-target': "'IotThingsGraphFrontEndService.DescribeNamespace'",
    }),
  ),
  sValidator('json', DescribeNamespaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
