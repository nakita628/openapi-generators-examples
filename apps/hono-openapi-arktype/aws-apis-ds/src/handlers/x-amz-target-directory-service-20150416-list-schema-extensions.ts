import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListSchemaExtensionsResultSchema,
  ListSchemaExtensionsRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416ListSchemaExtensionsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions',
  describeRoute({
    operationId: 'ListSchemaExtensions',
    description: 'Lists all schema extensions applied to a Microsoft AD Directory.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListSchemaExtensionsResultSchema) } },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '481': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '482': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '483': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'DirectoryService_20150416.ListSchemaExtensions'",
    }),
  ),
  validator('json', ListSchemaExtensionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
