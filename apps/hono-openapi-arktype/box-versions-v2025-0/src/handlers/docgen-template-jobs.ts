import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ClientErrorSchema, DocGenJobsSchema } from '../components'

export const docgenTemplateJobsHandler = new Hono().get(
  '/docgen_template_jobs/:template_id',
  describeRoute({
    operationId: 'get_docgen_template_jobs_id_v2025.0',
    summary: 'Get list of all Box Doc Gen jobs for template',
    description: 'Lists the users jobs which use this template.',
    responses: {
      '200': {
        description: 'A single Box Doc Gen template.',
        content: { 'application/json': { schema: resolver(DocGenJobsSchema) } },
      },
      '400': {
        description: 'Returned if the user has passed in a malformed marker or limit value.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '403': {
        description: 'The client does not have access rights to the content or resource requested.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '404': {
        description:
          'Returned if the template is not found or the user does not\nhave access to the associated template.',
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
    tags: ['Box Doc Gen templates'],
  }),
  validator('param', type({ template_id: 'string' })),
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
