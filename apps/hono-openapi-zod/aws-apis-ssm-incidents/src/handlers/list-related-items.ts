import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ListRelatedItemsOutputSchema,
} from '../components'

export const listRelatedItemsHandler = new Hono().post(
  '/listRelatedItems',
  describeRoute({
    operationId: 'ListRelatedItems',
    description: 'List all related items for an incident record.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListRelatedItemsOutputSchema) } },
      },
      '480': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    z.object({
      incidentRecordArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
        }),
      maxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'The maximum number of related items per page.' })
        .exactOptional(),
      nextToken: z
        .string()
        .min(0)
        .max(2000)
        .meta({ description: 'The pagination token to continue to the next page of results.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
