import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListActivityTypesInputSchema } from '../components'

export const xAmzTargetSimpleWorkflowServiceListActivityTypesHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.ListActivityTypes',
  tbValidator(
    'query',
    Type.Object({
      maximumPageSize: Type.Optional(Type.String()),
      nextPageToken: Type.Optional(Type.String()),
    }),
  ),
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
      'x-amz-target': Type.Literal('SimpleWorkflowService.ListActivityTypes'),
    }),
  ),
  tbValidator('json', ListActivityTypesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
