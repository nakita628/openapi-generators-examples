import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceAlreadyExistsFaultSchema,
  ResourceQuotaExceededFaultSchema,
  ImportCertificateResponseSchema,
  ImportCertificateMessageSchema,
  InvalidCertificateFaultSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101ImportCertificateHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ImportCertificate',
  describeRoute({
    operationId: 'ImportCertificate',
    description: 'Uploads the specified certificate.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ImportCertificateResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceAlreadyExistsFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAlreadyExistsFaultSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidCertificateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCertificateFaultSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceQuotaExceededFaultSchema)),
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
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.ImportCertificate'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ImportCertificateMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
