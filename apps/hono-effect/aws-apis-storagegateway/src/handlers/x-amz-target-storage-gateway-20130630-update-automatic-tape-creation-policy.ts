import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateAutomaticTapeCreationPolicyInputSchema } from '../components'

export const xAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy',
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
            'StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateAutomaticTapeCreationPolicyInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
