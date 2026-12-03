import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, DocGenJobSchema, DocGenJobsFullSchema } from '../components'

export const docgenJobsHandler = new Hono()
  .get(
    '/docgen_jobs/:job_id',
    describeRoute({
      operationId: 'get_docgen_jobs_id_v2025.0',
      summary: 'Get Box Doc Gen job by ID',
      description: 'Get details of the Box Doc Gen job.',
      responses: {
        '200': {
          description: 'Details of the Box Doc Gen job.',
          content: { 'application/json': { schema: resolver(DocGenJobSchema) } },
        },
        '403': {
          description:
            'The client does not have access rights to the content or resource requested.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned if the job is not found or the user does not\nhave access to the associated job.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '429': {
          description: 'The user has sent too many requests in a given amount of time.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected condition was encountered on the server.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Doc Gen'],
    }),
    validator('param', z.object({ job_id: z.string() })),
    validator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_jobs',
    describeRoute({
      operationId: 'get_docgen_jobs_v2025.0',
      summary: 'List all Box Doc Gen jobs',
      description: 'Lists all Box Doc Gen jobs for a user.',
      responses: {
        '200': {
          description: 'A list of Box Doc Gen jobs.',
          content: { 'application/json': { schema: resolver(DocGenJobsFullSchema) } },
        },
        '400': {
          description: 'Returned if the user has passed in a malformed marker or limit value.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'The client does not have access rights to the content or resource requested.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '429': {
          description: 'The user has sent too many requests in a given amount of time.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected condition was encountered on the server.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Doc Gen'],
    }),
    validator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
