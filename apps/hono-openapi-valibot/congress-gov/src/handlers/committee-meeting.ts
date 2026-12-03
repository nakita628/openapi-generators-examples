import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CommitteeMeetingSchema, CommitteeMeetingDetailSchema } from '../components'

export const committeeMeetingHandler = new Hono()
  .get(
    '/committee-meeting',
    describeRoute({
      operationId: 'getCommitteeMeetings',
      tags: ['committee-meeting'],
      summary: 'Returns a list of committee meetings.',
      description: 'Returns a list of committee meetings.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeMeetingSchema) },
            'application/xml': { schema: resolver(CommitteeMeetingSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-meeting/:congress',
    describeRoute({
      operationId: 'getCommitteeMeetingsByCongress',
      tags: ['committee-meeting'],
      summary: 'Returns a list of committee meetings filtered by the specified congress.',
      description: 'Returns a list of committee meetings filtered by the specified congress.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeMeetingSchema) },
            'application/xml': { schema: resolver(CommitteeMeetingSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-meeting/:congress/:chamber',
    describeRoute({
      operationId: 'getCommitteeMeetingsByCongressAndChamber',
      tags: ['committee-meeting'],
      summary:
        'Returns a list of committee meetings filtered by the specified congress and chamber.',
      description:
        'Returns a list of committee meetings filtered by the specified congress and chamber.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeMeetingSchema) },
            'application/xml': { schema: resolver(CommitteeMeetingSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        chamber: v.picklist(['house', 'senate', 'joint']),
      }),
    ),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-meeting/:congress/:chamber/:eventId',
    describeRoute({
      operationId: 'getCommitteeMeetingByCongressChamberAndEventId',
      tags: ['committee-meeting'],
      summary: 'Returns detailed information for a specified committee meeting.',
      description: 'Returns detailed information for a specified committee meeting.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeMeetingDetailSchema) },
            'application/xml': { schema: resolver(CommitteeMeetingDetailSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        chamber: v.picklist(['house', 'senate', 'joint']),
        eventId: v.string(),
      }),
    ),
    validator('query', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
