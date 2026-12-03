import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'HealthLake.ListFHIRDatastores'",
    }),
  ),
  validator('json', ListFHIRDatastoresRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
