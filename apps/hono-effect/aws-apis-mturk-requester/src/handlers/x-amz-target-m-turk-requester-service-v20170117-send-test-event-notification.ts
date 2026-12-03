import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SendTestEventNotificationRequestSchema } from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification',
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
            'MTurkRequesterServiceV20170117.SendTestEventNotification',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SendTestEventNotificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
