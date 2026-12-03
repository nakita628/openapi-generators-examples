import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceUnavailableExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ImportCertificateResponseSchema,
  ImportCertificateRequestSchema,
} from '../components'

export const xAmzTargetTransferServiceImportCertificateHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ImportCertificate',
  describeRoute({
    operationId: 'ImportCertificate',
    description:
      'Imports the signing and encryption certificates that you need to create local (AS2) profiles and partner profiles.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ImportCertificateResponseSchema) } },
      },
      '480': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '482': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('TransferService.ImportCertificate'),
    }),
  ),
  validator('json', ImportCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
