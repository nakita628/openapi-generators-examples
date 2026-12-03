import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, DocGenJobsSchema } from '../components'

export const docgenBatchJobsHandler = new Hono().get(
  '/docgen_batch_jobs/:batch_id',
  describeRoute({
    operationId: 'get_docgen_batch_jobs_id_v2025.0',
    summary: 'Get Box Doc Gen jobs by batch ID',
    description: 'Lists Box Doc Gen jobs in a batch.',
    responses: {
      '200': {
        description: 'Returns a list of Box Doc Gen jobs in a Box Doc Gen batch.',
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
          'Returned if the batch is not found or the user does not\nhave access to the associated batch.',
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
  validator('param', z.object({ batch_id: z.string() })),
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
