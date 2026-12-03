import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AcceptSharedDirectoryResultSchema,
  AcceptSharedDirectoryRequestSchema,
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  DirectoryAlreadySharedExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416AcceptSharedDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory',
  describeRoute({
    operationId: 'AcceptSharedDirectory',
    description:
      'Accepts a directory sharing request that was sent from the directory owner account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AcceptSharedDirectoryResultSchema) } },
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DirectoryService_20150416.AcceptSharedDirectory'",
    }),
  ),
  validator('json', AcceptSharedDirectoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
