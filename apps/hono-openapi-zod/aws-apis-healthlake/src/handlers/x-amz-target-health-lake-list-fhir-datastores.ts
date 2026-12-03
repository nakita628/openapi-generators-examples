import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ListFHIRDatastoresResponseSchema,
  ListFHIRDatastoresRequestSchema,
} from '../components'

export const xAmzTargetHealthLakeListFhirDatastoresHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.ListFHIRDatastores',
  describeRoute({
    operationId: 'ListFHIRDatastores',
    description:
      'Lists all FHIR Data Stores that are in the user’s account, regardless of Data Store status.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListFHIRDatastoresResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('HealthLake.ListFHIRDatastores'),
    }),
  ),
  validator('json', ListFHIRDatastoresRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
