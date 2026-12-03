import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StopDataCollectionByAgentIdsRequestSchema } from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101StopDataCollectionByAgentIdsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds'),
      }),
    ),
    sValidator('json', StopDataCollectionByAgentIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
