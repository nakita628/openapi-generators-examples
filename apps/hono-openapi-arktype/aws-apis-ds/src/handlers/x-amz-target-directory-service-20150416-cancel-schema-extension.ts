import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  CancelSchemaExtensionResultSchema,
  CancelSchemaExtensionRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416CancelSchemaExtensionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension',
  describeRoute({
    operationId: 'CancelSchemaExtension',
    description:
      'Cancels an in-progress schema extension to a Microsoft AD directory. Once a schema extension has started replicating to all domain controllers, the task can no longer be canceled. A schema extension can be canceled during any of the following states; <code>Initializing</code>, <code>CreatingSnapshot</code>, and <code>UpdatingSchema</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CancelSchemaExtensionResultSchema) } },
      },
      '480': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': "'DirectoryService_20150416.CancelSchemaExtension'",
    }),
  ),
  validator('json', CancelSchemaExtensionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
