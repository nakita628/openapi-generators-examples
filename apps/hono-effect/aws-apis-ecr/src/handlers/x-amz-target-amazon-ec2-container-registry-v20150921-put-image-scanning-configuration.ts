import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PutImageScanningConfigurationRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921PutImageScanningConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration',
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
            'AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PutImageScanningConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
