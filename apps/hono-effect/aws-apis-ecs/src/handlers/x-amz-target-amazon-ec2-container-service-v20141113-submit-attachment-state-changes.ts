import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SubmitAttachmentStateChangesRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113SubmitAttachmentStateChangesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitAttachmentStateChanges',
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
            'AmazonEC2ContainerServiceV20141113.SubmitAttachmentStateChanges',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubmitAttachmentStateChangesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
