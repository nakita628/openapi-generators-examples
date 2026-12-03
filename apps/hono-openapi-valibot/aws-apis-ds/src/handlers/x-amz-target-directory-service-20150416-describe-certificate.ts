import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  CertificateDoesNotExistExceptionSchema,
  DescribeCertificateResultSchema,
  DescribeCertificateRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416DescribeCertificateHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeCertificate',
  describeRoute({
    operationId: 'DescribeCertificate',
    description:
      'Displays information about the certificate registered for secure LDAP or client certificate authentication.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeCertificateResultSchema) } },
      },
      '480': {
        description: 'DirectoryDoesNotExistException',
        content: { 'application/json': { schema: resolver(DirectoryDoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
      '482': {
        description: 'CertificateDoesNotExistException',
        content: {
          'application/json': { schema: resolver(CertificateDoesNotExistExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '484': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '485': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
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
      'x-amz-target': v.literal('DirectoryService_20150416.DescribeCertificate'),
    }),
  ),
  validator('json', DescribeCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
