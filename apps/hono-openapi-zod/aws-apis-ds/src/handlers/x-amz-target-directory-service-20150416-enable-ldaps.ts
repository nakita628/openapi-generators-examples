import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  InvalidLDAPSStatusExceptionSchema,
  NoAvailableCertificateExceptionSchema,
  EnableLDAPSResultSchema,
  EnableLDAPSRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416EnableLdapsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.EnableLDAPS',
  describeRoute({
    operationId: 'EnableLDAPS',
    description: 'Activates the switch for the specific directory to always use LDAP secure calls.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(EnableLDAPSResultSchema) } },
      },
      '480': {
        description: 'DirectoryUnavailableException',
        content: { 'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) } },
      },
      '481': {
        description: 'DirectoryDoesNotExistException',
        content: { 'application/json': { schema: resolver(DirectoryDoesNotExistExceptionSchema) } },
      },
      '482': {
        description: 'NoAvailableCertificateException',
        content: {
          'application/json': { schema: resolver(NoAvailableCertificateExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidLDAPSStatusException',
        content: { 'application/json': { schema: resolver(InvalidLDAPSStatusExceptionSchema) } },
      },
      '484': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
      '485': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '486': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '487': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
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
      'x-amz-target': z.literal('DirectoryService_20150416.EnableLDAPS'),
    }),
  ),
  validator('json', EnableLDAPSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
