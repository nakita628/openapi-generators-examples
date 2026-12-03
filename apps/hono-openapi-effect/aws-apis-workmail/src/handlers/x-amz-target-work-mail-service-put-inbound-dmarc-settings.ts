import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PutInboundDmarcSettingsResponseSchema,
  PutInboundDmarcSettingsRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServicePutInboundDmarcSettingsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutInboundDmarcSettings',
  describeRoute({
    operationId: 'PutInboundDmarcSettings',
    description: 'Enables or disables a DMARC policy for a given organization.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutInboundDmarcSettingsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'OrganizationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'OrganizationStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationStateExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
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
        'x-amz-target': Schema.Literal('WorkMailService.PutInboundDmarcSettings'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutInboundDmarcSettingsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
