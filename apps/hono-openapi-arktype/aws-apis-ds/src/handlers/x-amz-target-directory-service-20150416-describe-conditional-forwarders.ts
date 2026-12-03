import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DescribeConditionalForwardersResultSchema,
  DescribeConditionalForwardersRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416DescribeConditionalForwardersHandler =
  new Hono().post(
    '/#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders',
    describeRoute({
      operationId: 'DescribeConditionalForwarders',
      description:
        '<p>Obtains information about the conditional forwarders for this account.</p> <p>If no input parameters are provided for RemoteDomainNames, this request describes all conditional forwarders for the specified directory ID.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeConditionalForwardersResultSchema) },
          },
        },
        '480': {
          description: 'EntityDoesNotExistException',
          content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
        },
        '481': {
          description: 'DirectoryUnavailableException',
          content: {
            'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '483': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'DirectoryService_20150416.DescribeConditionalForwarders'",
      }),
    ),
    validator('json', DescribeConditionalForwardersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
