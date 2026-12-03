import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('WorkMailService.ListMailboxExportJobs'),
    }),
  ),
  validator('json', ListMailboxExportJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
