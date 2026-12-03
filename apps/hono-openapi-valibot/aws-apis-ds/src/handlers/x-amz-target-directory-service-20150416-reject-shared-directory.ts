import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  DirectoryAlreadySharedExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  RejectSharedDirectoryResultSchema,
  RejectSharedDirectoryRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416RejectSharedDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory',
  describeRoute({
    operationId: 'RejectSharedDirectory',
    description:
      'Rejects a directory sharing request that was sent from the directory owner account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RejectSharedDirectoryResultSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '482': {
        description: 'DirectoryAlreadySharedException',
        content: {
          'application/json': { schema: resolver(DirectoryAlreadySharedExceptionSchema) },
        },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DirectoryService_20150416.RejectSharedDirectory'),
    }),
  ),
  validator('json', RejectSharedDirectoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
