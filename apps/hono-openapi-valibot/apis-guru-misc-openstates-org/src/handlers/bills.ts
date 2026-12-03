import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BillSchema,
  BillIncludeSchema,
  BillListSchema,
  BillSortOptionSchema,
  HTTPValidationErrorSchema,
} from '../components'

export const billsHandler = new Hono()
  .get(
    '/bills',
    describeRoute({
      description:
        'Search for bills matching given criteria.\n\nMust either specify a jurisdiction or a full text query (q).  Additional parameters will\nfuther restrict bills returned.',
      operationId: 'bills_search_bills_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BillListSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Bills Search',
      tags: ['bills'],
    }),
    validator(
      'query',
      v.object({
        jurisdiction: v.optional(
          v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
        ),
        session: v.optional(v.pipe(v.string(), v.description('Filter by session identifier.'))),
        chamber: v.optional(v.pipe(v.string(), v.description('Filter by chamber of origination.'))),
        identifier: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
          v.description('Filter to only include bills with this identifier.'),
        ),
        classification: v.optional(
          v.pipe(v.string(), v.description('Filter by classification, e.g. bill or resolution')),
        ),
        subject: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
          v.description('Filter by one or more subjects.'),
        ),
        updated_since: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter to only include bills with updates since a given date.'),
          ),
        ),
        created_since: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter to only include bills created since a given date.'),
          ),
        ),
        action_since: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter to only include bills with an action since a given date.'),
          ),
        ),
        sort: v.pipe(
          v.optional(BillSortOptionSchema, 'updated_desc'),
          v.description('Desired sort order for bill results.'),
        ),
        sponsor: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter to only include bills sponsored by a given name or person ID.'),
          ),
        ),
        sponsor_classification: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter matched sponsors to only include particular types of sponsorships.',
            ),
          ),
        ),
        q: v.optional(v.pipe(v.string(), v.description('Filter by full text search term.'))),
        include: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(BillIncludeSchema),
            ),
            [],
          ),
          v.description('Additional information to include in response.'),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        apikey: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bills/ocd-bill/:openstates_bill_id',
    describeRoute({
      description: 'Obtain bill information by internal ID in the format ocd-bill/*uuid*.',
      operationId: 'bill_detail_by_id_bills_ocd_bill__openstates_bill_id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BillSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Bill Detail By Id',
      tags: ['bills'],
    }),
    validator('param', v.object({ openstates_bill_id: v.string() })),
    validator(
      'query',
      v.object({
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(BillIncludeSchema),
          ),
          [],
        ),
        apikey: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bills/:jurisdiction/:session/:bill_id',
    describeRoute({
      description: 'Obtain bill information based on (state, session, bill_id).',
      operationId: 'bill_detail_bills__jurisdiction___session___bill_id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BillSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Bill Detail',
      tags: ['bills'],
    }),
    validator(
      'param',
      v.object({ jurisdiction: v.string(), session: v.string(), bill_id: v.string() }),
    ),
    validator(
      'query',
      v.object({
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(BillIncludeSchema),
          ),
          [],
        ),
        apikey: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
