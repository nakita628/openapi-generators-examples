import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartSessionResponseSchema,
  StartSessionRequestSchema,
  SessionAlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetAmazonAthenaStartSessionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.StartSession',
  describeRoute({
    operationId: 'StartSession',
    description:
      'Creates a session for running calculations within a workgroup. The session is ready when it reaches an <code>IDLE</code> state.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartSessionResponseSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'SessionAlreadyExistsException',
        content: { 'application/json': { schema: resolver(SessionAlreadyExistsExceptionSchema) } },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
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
      'x-amz-target': v.literal('AmazonAthena.StartSession'),
    }),
  ),
  validator('json', StartSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
