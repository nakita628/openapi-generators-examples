import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DeregisterEventTopicResultSchema,
  DeregisterEventTopicRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416DeregisterEventTopicHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic',
  describeRoute({
    operationId: 'DeregisterEventTopic',
    description:
      'Removes the specified directory as a publisher to the specified Amazon SNS topic.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeregisterEventTopicResultSchema) } },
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
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '483': {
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
      'x-amz-target': "'DirectoryService_20150416.DeregisterEventTopic'",
    }),
  ),
  validator('json', DeregisterEventTopicRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
