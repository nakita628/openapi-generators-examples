import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetNamespaceDeletionStatusRequestSchema } from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus',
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
        'x-amz-target': Type.Literal('IotThingsGraphFrontEndService.GetNamespaceDeletionStatus'),
      }),
    ),
    tbValidator('json', GetNamespaceDeletionStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
