import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('DirectoryService_20150416.DescribeConditionalForwarders'),
      }),
    ),
    validator('json', DescribeConditionalForwardersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
