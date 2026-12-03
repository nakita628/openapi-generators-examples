import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(ImportCertificateResponseSchema) } },
      },
      '480': {
        description: 'ResourceAlreadyExistsFault',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsFaultSchema) } },
      },
      '481': {
        description: 'InvalidCertificateFault',
        content: { 'application/json': { schema: resolver(InvalidCertificateFaultSchema) } },
      },
      '482': {
        description: 'ResourceQuotaExceededFault',
        content: { 'application/json': { schema: resolver(ResourceQuotaExceededFaultSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.ImportCertificate'),
    }),
  ),
  validator('json', ImportCertificateMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
