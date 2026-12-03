import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, ShuttleDiscoveredSubjectsSchema } from '../components'

export const shuttleDiscoveredSubjectsHandler = new Hono().get(
  '/shuttle_discovered_subjects',
  describeRoute({
    operationId: 'get_shuttle_discovered_subjects_v2026.0',
    summary: 'List shuttle discovered subjects',
    description:
      'Returns a paginated list of subjects discovered on the source system for\nthe shuttle job identified by `job_id`.',
    responses: {
      '200': {
        description: 'Returns a paginated list of discovered subjects.',
        content: { 'application/json': { schema: resolver(ShuttleDiscoveredSubjectsSchema) } },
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
    v.object({
      job_id: v.string(),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  ),
  validator('header', v.object({ 'box-version': v.literal('2026.0') })),
  (c) => { throw new Error('Not implemented') },
)
