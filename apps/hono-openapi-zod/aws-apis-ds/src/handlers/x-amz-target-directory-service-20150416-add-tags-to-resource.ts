import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  AddTagsToResourceResultSchema,
  AddTagsToResourceRequestSchema,
  TagLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416AddTagsToResourceHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.AddTagsToResource',
  describeRoute({
    operationId: 'AddTagsToResource',
    description:
      'Adds or overwrites one or more tags for the specified directory. Each directory can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique to each resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AddTagsToResourceResultSchema) } },
      },
      '480': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'TagLimitExceededException',
        content: { 'application/json': { schema: resolver(TagLimitExceededExceptionSchema) } },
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
      'x-amz-target': z.literal('DirectoryService_20150416.AddTagsToResource'),
    }),
  ),
  validator('json', AddTagsToResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
