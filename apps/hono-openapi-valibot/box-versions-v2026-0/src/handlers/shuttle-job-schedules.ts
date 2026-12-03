import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientErrorSchema,
  ShuttleJobScheduleSchema,
  ShuttleJobScheduleCreateRequestSchema,
  ShuttleJobSchedulesSchema,
  ShuttleJobScheduleUpdateRequestSchema,
} from '../components'

export const shuttleJobSchedulesHandler = new Hono()
  .get(
    '/shuttle_job_schedules',
    describeRoute({
      operationId: 'get_shuttle_job_schedules_v2026.0',
      summary: 'List shuttle job schedules',
      description:
        'Returns a paginated list of schedules for the shuttle job identified by\n`job_id`.',
      responses: {
        '200': {
          description: 'Returns a paginated list of shuttle job schedules.',
          content: { 'application/json': { schema: resolver(ShuttleJobSchedulesSchema) } },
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
  .post(
    '/shuttle_job_schedules',
    describeRoute({
      operationId: 'post_shuttle_job_schedules_v2026.0',
      summary: 'Create shuttle job schedule',
      description:
        "Creates a schedule that starts runs of the shuttle job identified by\n`job_id`. The schedule starts a run either at a wall-clock time or after\nanother job's run meets a condition. Schedules cannot start a run in\n`scan` mode.",
      responses: {
        '201': {
          description: 'Returns the newly created shuttle job schedule.',
          content: { 'application/json': { schema: resolver(ShuttleJobScheduleSchema) } },
        },
        '400': {
          description:
            'Returned when the request body is malformed or required fields are\nmissing.',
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
            'Returned when a referenced shuttle job cannot be found or the user\ndoes not have access to it.',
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
    validator('header', v.object({ 'box-version': v.literal('2026.0') })),
    validator('json', ShuttleJobScheduleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    describeRoute({
      operationId: 'get_shuttle_job_schedules_id_v2026.0',
      summary: 'Get shuttle job schedule',
      description: 'Retrieves the shuttle job schedule identified by its ID.',
      responses: {
        '200': {
          description: 'Returns the shuttle job schedule.',
          content: { 'application/json': { schema: resolver(ShuttleJobScheduleSchema) } },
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
            'Returned when the shuttle job schedule is not found or the user does\nnot have access to it.',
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
    validator('param', v.object({ shuttle_job_schedule_id: v.string() })),
    validator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    describeRoute({
      operationId: 'put_shuttle_job_schedules_id_v2026.0',
      summary: 'Update shuttle job schedule',
      description:
        'Updates the mutable properties of an existing shuttle job schedule\nidentified by its ID. Only the fields supplied in the request body are\nchanged. The owning job cannot be changed.',
      responses: {
        '200': {
          description: 'Returns the updated shuttle job schedule.',
          content: { 'application/json': { schema: resolver(ShuttleJobScheduleSchema) } },
        },
        '400': {
          description: 'Returned when the request body is malformed, empty, or fails\nvalidation.',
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
            'Returned when the shuttle job schedule is not found or the user does\nnot have access to it.',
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
    validator('param', v.object({ shuttle_job_schedule_id: v.string() })),
    validator('header', v.object({ 'box-version': v.literal('2026.0') })),
    validator('json', ShuttleJobScheduleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    describeRoute({
      operationId: 'delete_shuttle_job_schedules_id_v2026.0',
      summary: 'Delete shuttle job schedule',
      description:
        'Permanently deletes the shuttle job schedule identified by its ID. This\ndoes not affect runs that have already started.',
      responses: {
        '204': {
          description:
            'Returns an empty response when the shuttle job schedule was\nsuccessfully deleted.',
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
            'Returned when the shuttle job schedule is not found or the user does\nnot have access to it.',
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
    validator('param', v.object({ shuttle_job_schedule_id: v.string() })),
    validator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
