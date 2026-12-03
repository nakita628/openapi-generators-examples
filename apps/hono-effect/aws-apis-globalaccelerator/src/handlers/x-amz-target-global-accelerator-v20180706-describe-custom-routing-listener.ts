import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeCustomRoutingListenerRequestSchema } from '../components'

export const xAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'GlobalAccelerator_V20180706.DescribeCustomRoutingListener',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DescribeCustomRoutingListenerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
