import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StartReportCreationInputSchema } from '../components'

export const xAmzTargetResourceGroupsTaggingApi20170126StartReportCreationHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation',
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
      'x-amz-target': Type.Literal('ResourceGroupsTaggingAPI_20170126.StartReportCreation'),
    }),
  ),
  tbValidator('json', StartReportCreationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
