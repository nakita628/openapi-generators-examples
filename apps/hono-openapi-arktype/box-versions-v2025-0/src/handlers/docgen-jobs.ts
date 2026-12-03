import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ job_id: 'string' })),
    validator('header', type({ 'box-version': "'2025.0'" })),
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
      type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    validator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
