import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GenericResponseSchema, HTTPValidationErrorSchema } from '../components'

export const recordingsHandler = new Hono()
  .get(
    '/recordings/storage',
    describeRoute({
      tags: ['Recordings'],
      summary: 'Get Recordings Storage Usage',
      operationId: 'get_recordings_storage_usage_recordings_storage_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
      description: '**Access:** Admin role required.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recordings/summary',
    describeRoute({
      tags: ['Recordings'],
      summary: 'All Recordings Summary',
      description:
        '**Access:** Any authenticated user.\n\nReturns true/false by day indicating if recordings exist',
      operationId: 'all_recordings_summary_recordings_summary_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        timezone: v.optional(v.string(), 'UTC'),
        cameras: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          'all',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recordings/unavailable',
    describeRoute({
      tags: ['Recordings'],
      summary: 'No Recordings',
      description: '**Access:** Any authenticated user.\n\nGet time ranges with no recordings.',
      operationId: 'no_recordings_recordings_unavailable_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(v.array(v.any())) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        cameras: v.optional(v.string(), 'all'),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        scale: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recordings/start/:start/end/:end',
    describeRoute({
      tags: ['Recordings'],
      summary: 'Delete recordings',
      description:
        '**Access:** Admin role required.\n\nDeletes recordings within the specified time range.\n    Recordings can be filtered by cameras and kept based on motion, objects, or audio attributes.',
      operationId: 'delete_recordings_recordings_start__start__end__end__delete',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(GenericResponseSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator(
      'param',
      v.object({
        start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Start timestamp (unix)'),
        ),
        end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('End timestamp (unix)'),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        keep: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        cameras: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          'all',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
