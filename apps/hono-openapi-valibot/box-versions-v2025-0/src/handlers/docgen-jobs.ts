import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ job_id: v.string() })),
    validator('header', v.object({ 'box-version': v.literal('2025.0') })),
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
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    validator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
