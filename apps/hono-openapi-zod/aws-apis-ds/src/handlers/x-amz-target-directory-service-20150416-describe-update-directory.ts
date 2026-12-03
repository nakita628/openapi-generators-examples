import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeUpdateDirectoryResultSchema,
  DescribeUpdateDirectoryRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416DescribeUpdateDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory',
  describeRoute({
    operationId: 'DescribeUpdateDirectory',
    description: ' Describes the updates of a directory for a particular update type. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeUpdateDirectoryResultSchema) } },
      },
      '480': {
        description: 'DirectoryDoesNotExistException',
        content: { 'application/json': { schema: resolver(DirectoryDoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '484': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '485': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', z.object({ NextToken: z.string().exactOptional() })),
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
      'x-amz-target': z.literal('DirectoryService_20150416.DescribeUpdateDirectory'),
    }),
  ),
  validator('json', DescribeUpdateDirectoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
