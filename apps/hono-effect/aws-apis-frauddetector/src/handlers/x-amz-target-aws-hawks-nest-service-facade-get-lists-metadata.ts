import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetListsMetadataRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeGetListsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetListsMetadata',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxResults: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('AWSHawksNestServiceFacade.GetListsMetadata'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetListsMetadataRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
