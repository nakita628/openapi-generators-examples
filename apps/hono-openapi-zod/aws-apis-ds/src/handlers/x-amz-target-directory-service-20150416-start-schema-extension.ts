import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  SnapshotLimitExceededExceptionSchema,
  StartSchemaExtensionResultSchema,
  StartSchemaExtensionRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416StartSchemaExtensionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension',
  describeRoute({
    operationId: 'StartSchemaExtension',
    description: 'Applies a schema extension to a Microsoft AD directory.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartSchemaExtensionResultSchema) } },
      },
      '480': {
        description: 'DirectoryUnavailableException',
        content: { 'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) } },
      },
      '481': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '483': {
        description: 'SnapshotLimitExceededException',
        content: { 'application/json': { schema: resolver(SnapshotLimitExceededExceptionSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DirectoryService_20150416.StartSchemaExtension'),
    }),
  ),
  validator('json', StartSchemaExtensionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
