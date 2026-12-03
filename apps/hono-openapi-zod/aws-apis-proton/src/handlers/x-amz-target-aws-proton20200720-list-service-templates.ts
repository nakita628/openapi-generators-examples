import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ListServiceTemplatesOutputSchema,
  ListServiceTemplatesInputSchema,
} from '../components'

export const xAmzTargetAwsProton20200720ListServiceTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListServiceTemplates',
  describeRoute({
    operationId: 'ListServiceTemplates',
    description: 'List service templates with detail data.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListServiceTemplatesOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AwsProton20200720.ListServiceTemplates'),
    }),
  ),
  validator('json', ListServiceTemplatesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
