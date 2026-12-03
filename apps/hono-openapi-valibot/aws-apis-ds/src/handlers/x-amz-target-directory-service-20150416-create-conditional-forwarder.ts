import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  EntityAlreadyExistsExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  CreateConditionalForwarderResultSchema,
  CreateConditionalForwarderRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416CreateConditionalForwarderHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder',
  describeRoute({
    operationId: 'CreateConditionalForwarder',
    description:
      'Creates a conditional forwarder associated with your Amazon Web Services directory. Conditional forwarders are required in order to set up a trust relationship with another domain. The conditional forwarder points to the trusted domain.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateConditionalForwarderResultSchema) },
        },
      },
      '480': {
        description: 'EntityAlreadyExistsException',
        content: { 'application/json': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '482': {
        description: 'DirectoryUnavailableException',
        content: { 'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) } },
      },
      '483': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '484': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
      '485': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '486': {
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
      'x-amz-target': v.literal('DirectoryService_20150416.CreateConditionalForwarder'),
    }),
  ),
  validator('json', CreateConditionalForwarderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
