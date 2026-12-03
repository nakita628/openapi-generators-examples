import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ListIncidentRecordsOutputSchema,
  FilterSchema,
} from '../components'

export const listIncidentRecordsHandler = new Hono().post(
  '/listIncidentRecords',
  describeRoute({
    operationId: 'ListIncidentRecords',
    description:
      'Lists all incident records in your account. Use this command to retrieve the Amazon Resource Name (ARN) of the incident record you want to update. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListIncidentRecordsOutputSchema) } },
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
      filters: z
        .array(FilterSchema)
        .min(0)
        .max(5)
        .meta({
          description:
            "<p>Filters the list of incident records you want to search through. You can filter on the following keys:</p> <ul> <li> <p> <code>creationTime</code> </p> </li> <li> <p> <code>impact</code> </p> </li> <li> <p> <code>status</code> </p> </li> <li> <p> <code>createdBy</code> </p> </li> </ul> <p>Note the following when when you use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all incident records.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns incident records that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns incident records that match any of the values provided.</p> </li> </ul>",
        })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'The maximum number of results per page.' })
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
