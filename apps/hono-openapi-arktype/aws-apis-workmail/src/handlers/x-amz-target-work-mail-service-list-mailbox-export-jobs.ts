import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ListMailboxExportJobsResponseSchema,
  ListMailboxExportJobsRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceListMailboxExportJobsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListMailboxExportJobs',
  describeRoute({
    operationId: 'ListMailboxExportJobs',
    description:
      'Lists the mailbox export jobs started for the specified organization within the last seven days.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListMailboxExportJobsResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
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
      'x-amz-target': "'WorkMailService.ListMailboxExportJobs'",
    }),
  ),
  validator('json', ListMailboxExportJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
