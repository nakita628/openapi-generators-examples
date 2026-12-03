import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StopDataCollectionByAgentIdsRequestSchema } from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101StopDataCollectionByAgentIdsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds',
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
            'AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StopDataCollectionByAgentIdsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
