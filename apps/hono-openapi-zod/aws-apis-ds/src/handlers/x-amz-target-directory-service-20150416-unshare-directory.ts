import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  InvalidTargetExceptionSchema,
  UnshareDirectoryResultSchema,
  UnshareDirectoryRequestSchema,
  DirectoryNotSharedExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416UnshareDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.UnshareDirectory',
  describeRoute({
    operationId: 'UnshareDirectory',
    description: 'Stops the directory sharing between the directory owner and consumer accounts. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UnshareDirectoryResultSchema) } },
      },
      '480': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'InvalidTargetException',
        content: { 'application/json': { schema: resolver(InvalidTargetExceptionSchema) } },
      },
      '482': {
        description: 'DirectoryNotSharedException',
        content: { 'application/json': { schema: resolver(DirectoryNotSharedExceptionSchema) } },
      },
      '483': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '484': {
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
      'x-amz-target': z.literal('DirectoryService_20150416.UnshareDirectory'),
    }),
  ),
  validator('json', UnshareDirectoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
