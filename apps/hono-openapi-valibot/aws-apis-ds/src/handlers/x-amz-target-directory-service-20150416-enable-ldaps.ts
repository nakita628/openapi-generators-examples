import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DirectoryService_20150416.EnableLDAPS'),
    }),
  ),
  validator('json', EnableLDAPSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
