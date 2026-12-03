import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetPermissionsBoundaryForPermissionSetRequestSchema } from '../components'

export const xAmzTargetSwbExternalServiceGetPermissionsBoundaryForPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet',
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
            'SWBExternalService.GetPermissionsBoundaryForPermissionSet',
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GetPermissionsBoundaryForPermissionSetRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
