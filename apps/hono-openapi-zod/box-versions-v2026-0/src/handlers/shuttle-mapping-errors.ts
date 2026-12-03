import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, ShuttleMappingErrorsSchema } from '../components'

export const shuttleMappingErrorsHandler = new Hono().get(
  '/shuttle_mapping_errors',
  describeRoute({
    operationId: 'get_shuttle_mapping_errors_v2026.0',
    summary: 'List shuttle mapping errors',
    description:
      'Returns a paginated list of mapping errors for a shuttle job. Only the latest\nrecord for each error is returned. The revision field identifies the mapping\nrevision in which that error was generated.',
    responses: {
      '200': {
        description: 'Returns a paginated list of shuttle mapping errors.',
        content: { 'application/json': { schema: resolver(ShuttleMappingErrorsSchema) } },
      },
      '400': {
        description:
          'Returned when `job_id` is missing or the user has passed in a malformed\n`marker` or `limit` value.',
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
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  ),
  validator('header', z.object({ 'box-version': z.literal('2026.0') })),
  (c) => { throw new Error('Not implemented') },
)
