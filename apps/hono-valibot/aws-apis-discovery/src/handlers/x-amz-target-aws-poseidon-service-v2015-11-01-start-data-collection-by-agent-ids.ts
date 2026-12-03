import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StartDataCollectionByAgentIdsRequestSchema } from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101StartDataCollectionByAgentIdsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds'),
      }),
    ),
    sValidator('json', StartDataCollectionByAgentIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
