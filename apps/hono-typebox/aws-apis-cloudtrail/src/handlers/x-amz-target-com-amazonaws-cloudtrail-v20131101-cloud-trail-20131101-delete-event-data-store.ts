import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DeleteEventDataStoreRequestSchema } from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteEventDataStoreHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteEventDataStore',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteEventDataStore',
        ),
      }),
    ),
    tbValidator('json', DeleteEventDataStoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
