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
  UpdateSettingsResultSchema,
  UpdateSettingsRequestSchema,
  IncompatibleSettingsExceptionSchema,
  UnsupportedSettingsExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416UpdateSettingsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.UpdateSettings',
  describeRoute({
    operationId: 'UpdateSettings',
    description: 'Updates the configurable settings for the specified directory.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateSettingsResultSchema) } },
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
        description: 'DirectoryUnavailableException',
        content: { 'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) } },
      },
      '483': {
        description: 'IncompatibleSettingsException',
        content: { 'application/json': { schema: resolver(IncompatibleSettingsExceptionSchema) } },
      },
      '484': {
        description: 'UnsupportedSettingsException',
        content: { 'application/json': { schema: resolver(UnsupportedSettingsExceptionSchema) } },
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
      'x-amz-target': z.literal('DirectoryService_20150416.UpdateSettings'),
    }),
  ),
  validator('json', UpdateSettingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
