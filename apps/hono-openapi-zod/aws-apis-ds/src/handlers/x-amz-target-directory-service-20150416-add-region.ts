import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  AddRegionResultSchema,
  AddRegionRequestSchema,
  DirectoryAlreadyInRegionExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  RegionLimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416AddRegionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.AddRegion',
  describeRoute({
    operationId: 'AddRegion',
    description: 'Adds two domain controllers in the specified Region for the specified directory.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AddRegionResultSchema) } },
      },
      '480': {
        description: 'DirectoryUnavailableException',
        content: { 'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '483': {
        description: 'DirectoryAlreadyInRegionException',
        content: {
          'application/json': { schema: resolver(DirectoryAlreadyInRegionExceptionSchema) },
        },
      },
      '484': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
      '485': {
        description: 'DirectoryDoesNotExistException',
        content: { 'application/json': { schema: resolver(DirectoryDoesNotExistExceptionSchema) } },
      },
      '486': {
        description: 'RegionLimitExceededException',
        content: { 'application/json': { schema: resolver(RegionLimitExceededExceptionSchema) } },
      },
      '487': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '488': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '489': {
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
      'x-amz-target': z.literal('DirectoryService_20150416.AddRegion'),
    }),
  ),
  validator('json', AddRegionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
