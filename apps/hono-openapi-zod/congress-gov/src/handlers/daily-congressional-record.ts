import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DailyCongressionalRecord2Schema,
  DailyCongressionalRecordIssueSchema,
  DailyCongressionalRecordArticlesSchema,
} from '../components'

export const dailyCongressionalRecordHandler = new Hono()
  .get(
    '/daily-congressional-record',
    describeRoute({
      operationId: 'getDailyCongressionalRecords',
      tags: ['daily-congressional-record'],
      summary: 'Returns a list of daily congressional record issues sorted by most recent.',
      description: 'Returns a list of daily congressional record issues sorted by most recent.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(DailyCongressionalRecord2Schema) },
            'application/xml': { schema: resolver(DailyCongressionalRecord2Schema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/daily-congressional-record/:volumeNumber',
    describeRoute({
      operationId: 'getDailyCongressionalRecordsByVolumeNumber',
      tags: ['daily-congressional-record'],
      summary:
        'Returns a list of daily Congressional Records filtered by the specified volume number.',
      description:
        'Returns a list of daily Congressional Records filtered by the specified volume number.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(DailyCongressionalRecord2Schema) },
            'application/xml': { schema: resolver(DailyCongressionalRecord2Schema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        volumeNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/daily-congressional-record/:volumeNumber/:issueNumber',
    describeRoute({
      operationId: 'getDailyCongressionalRecordIssue',
      tags: ['daily-congressional-record'],
      summary:
        'Returns a list of daily Congressional Records filtered by the specified volume number and specified issue number.',
      description:
        'Returns a list of daily Congressional Records filtered by the specified volume number and specified issue number.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(DailyCongressionalRecordIssueSchema) },
            'application/xml': { schema: resolver(DailyCongressionalRecordIssueSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        volumeNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        issueNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/daily-congressional-record/:volumeNumber/:issueNumber/articles',
    describeRoute({
      operationId: 'getDailyCongressionalRecordIssueArticles',
      tags: ['daily-congressional-record'],
      summary:
        'Returns a list of daily Congressional Record articles filtered by the specified volume number and specified issue number.',
      description:
        'Returns a list of daily Congressional Record articles filtered by the specified volume number and specified issue number.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(DailyCongressionalRecordArticlesSchema) },
            'application/xml': { schema: resolver(DailyCongressionalRecordArticlesSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        volumeNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        issueNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
