import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ShuttleDiscoveredSubjectsSchema)),
          },
        },
      },
      '400': {
        description:
          'Returned when `job_id` is missing or the user has passed in a malformed\n`marker` or `limit` value.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '401': {
        description:
          'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '403': {
        description:
          'Returned when the authenticated user is not an admin or co-admin with\npermission to manage enterprise properties.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '404': {
        description:
          'Returned when the shuttle job is not found or the user does not have\naccess to it.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '429': {
        description:
          'Returned when the user has sent too many requests in a given amount of\ntime.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Shuttle'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        job_id: Schema.String,
        marker: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  ),
  (c) => { throw new Error('Not implemented') },
)
