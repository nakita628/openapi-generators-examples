import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.ImportCertificate'",
    }),
  ),
  validator('json', ImportCertificateMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
