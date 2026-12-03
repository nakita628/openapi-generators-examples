import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, ShuttlePathEntriesSchema } from '../components'

export const shuttlePathEntriesHandler = new Hono().get(
  '/shuttle_path_entries',
  describeRoute({
    operationId: 'get_shuttle_path_entries_v2026.0',
    summary: 'List shuttle path entries',
    description:
      'Returns a paginated list of source or target path entries for a shuttle\njob. Call with only `job_id` and `side` to list the roots, then browse one\nlevel at a time using `path`, `path_id`, or both. Each entry includes\n`path`, `path_id`, `is_directory`, and a `scope` object (`account` or\n`shared_space`) so a mapping can be created from that row without extra\nbrowse state. Valid values depend on the selected system.',
    responses: {
      '200': {
        description: 'Returns a paginated list of shuttle path entries.',
        content: { 'application/json': { schema: resolver(ShuttlePathEntriesSchema) } },
      },
      '400': {
        description:
          'Returned when a required parameter is missing, a parameter is\nmalformed, or the selected system cannot browse the supplied\ncombination of `path` and `path_id`.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '401': {
        description:
          'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '403': {
        description:
          'Returned when the authenticated user is not an admin or co-admin with\npermission to manage enterprise properties.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '404': {
        description:
          'Returned when the shuttle job is not found or the user does not have\naccess to it.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '429': {
        description:
          'Returned when the user has sent too many requests in a given amount of\ntime.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      default: {
        description: 'An unexpected client error.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
    },
    tags: ['Shuttle'],
  }),
  validator(
    'query',
    z.object({
      job_id: z.string(),
      side: z.enum(['source', 'target']),
      path: z.string().min(1).exactOptional(),
      path_id: z.string().exactOptional(),
      account_email: z.string().exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  ),
  validator('header', z.object({ 'box-version': z.literal('2026.0') })),
  (c) => { throw new Error('Not implemented') },
)
