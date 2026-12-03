import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NominationsSchema,
  Nomination2Schema,
  NominationNomineeSchema,
  NominationActionsSchema,
  NominationCommitteesSchema,
  NominationHearing2Schema,
} from '../components'

export const nominationHandler = new Hono()
  .get(
    '/nomination',
    describeRoute({
      operationId: 'getNominations',
      tags: ['nomination'],
      summary: 'Returns a list of nominations sorted by date received from the President.',
      description: 'Returns a list of nominations sorted by date received from the President.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(NominationsSchema) },
            'application/xml': { schema: resolver(NominationsSchema) },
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
    '/nomination/:congress',
    describeRoute({
      operationId: 'getNominationsByCongress',
      tags: ['nomination'],
      summary:
        'Returns a list of nominations filtered by the specified congress and sorted by date received from the President.',
      description:
        'Returns a list of nominations filtered by the specified congress and sorted by date received from the President.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(NominationsSchema) },
            'application/xml': { schema: resolver(NominationsSchema) },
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
    '/nomination/:congress/:nominationNumber',
    describeRoute({
      operationId: 'getNominationByCongressAndNumber',
      tags: ['nomination'],
      summary: 'Returns detailed information for a specified nomination.',
      description: 'Returns detailed information for a specified nomination.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Nomination2Schema) },
            'application/xml': { schema: resolver(Nomination2Schema) },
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
        nominationNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nomination/:congress/:nominationNumber/:ordinal',
    describeRoute({
      operationId: 'getNomineesForNominationPosition',
      tags: ['nomination'],
      summary: 'Returns the list of nominees for a position within the nomination.',
      description: 'Returns the list of nominees for a position within the nomination.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(NominationNomineeSchema) },
            'application/xml': { schema: resolver(NominationNomineeSchema) },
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
        nominationNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ordinal: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nomination/:congress/:nominationNumber/actions',
    describeRoute({
      operationId: 'getNominationActions',
      tags: ['nomination'],
      summary: 'Returns the list of actions on a specified nomination.',
      description: 'Returns the list of actions on a specified nomination.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(NominationActionsSchema) },
            'application/xml': { schema: resolver(NominationActionsSchema) },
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
        nominationNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nomination/:congress/:nominationNumber/committees',
    describeRoute({
      operationId: 'getNominationCommittees',
      tags: ['nomination'],
      summary: 'Returns the list of committees associated with a specified nomination.',
      description: 'Returns the list of committees associated with a specified nomination.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(NominationCommitteesSchema) },
            'application/xml': { schema: resolver(NominationCommitteesSchema) },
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
        nominationNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nomination/:congress/:nominationNumber/hearings',
    describeRoute({
      operationId: 'getNominationHearings',
      tags: ['nomination'],
      summary: 'Returns the list of printed hearings associated with a specified nomination.',
      description: 'Returns the list of printed associated with a specified nomination.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(NominationHearing2Schema) },
            'application/xml': { schema: resolver(NominationHearing2Schema) },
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
        nominationNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
