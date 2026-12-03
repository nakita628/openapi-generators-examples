import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeAgentRequestSchema } from '../components'

export const xAmzTargetFmrsServiceDescribeAgentHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeAgent',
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
      'x-amz-target': Type.Literal('FmrsService.DescribeAgent'),
    }),
  ),
  tbValidator('json', DescribeAgentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
