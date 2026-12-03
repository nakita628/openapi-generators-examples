import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        timezone: z.string().default('UTC').exactOptional(),
        cameras: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(z.any())) } },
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
      z.object({
        cameras: z.string().default('all').exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        scale: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(30)
          .exactOptional(),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Start timestamp (unix)' }),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'End timestamp (unix)' }),
      }),
    ),
    validator(
      'query',
      z.object({
        keep: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        cameras: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
