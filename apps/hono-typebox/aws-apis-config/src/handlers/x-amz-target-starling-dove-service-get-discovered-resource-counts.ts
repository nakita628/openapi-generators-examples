import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetDiscoveredResourceCountsRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts',
  tbValidator(
    'query',
    Type.Object({ limit: Type.Optional(Type.String()), nextToken: Type.Optional(Type.String()) }),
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
      'x-amz-target': Type.Literal('StarlingDoveService.GetDiscoveredResourceCounts'),
    }),
  ),
  tbValidator('json', GetDiscoveredResourceCountsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
