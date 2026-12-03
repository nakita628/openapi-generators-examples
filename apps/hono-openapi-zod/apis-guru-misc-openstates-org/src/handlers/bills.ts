import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        jurisdiction: z
          .string()
          .meta({ description: 'Filter by jurisdiction name or ID.' })
          .exactOptional(),
        session: z.string().meta({ description: 'Filter by session identifier.' }).exactOptional(),
        chamber: z
          .string()
          .meta({ description: 'Filter by chamber of origination.' })
          .exactOptional(),
        identifier: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .meta({ description: 'Filter to only include bills with this identifier.' })
          .exactOptional(),
        classification: z
          .string()
          .meta({ description: 'Filter by classification, e.g. bill or resolution' })
          .exactOptional(),
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .meta({ description: 'Filter by one or more subjects.' })
          .exactOptional(),
        updated_since: z
          .string()
          .meta({ description: 'Filter to only include bills with updates since a given date.' })
          .exactOptional(),
        created_since: z
          .string()
          .meta({ description: 'Filter to only include bills created since a given date.' })
          .exactOptional(),
        action_since: z
          .string()
          .meta({ description: 'Filter to only include bills with an action since a given date.' })
          .exactOptional(),
        sort: BillSortOptionSchema.default('updated_desc')
          .meta({ description: 'Desired sort order for bill results.' })
          .exactOptional(),
        sponsor: z
          .string()
          .meta({
            description: 'Filter to only include bills sponsored by a given name or person ID.',
          })
          .exactOptional(),
        sponsor_classification: z
          .string()
          .meta({
            description:
              'Filter matched sponsors to only include particular types of sponsorships.',
          })
          .exactOptional(),
        q: z.string().meta({ description: 'Filter by full text search term.' }).exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BillIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional information to include in response.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
    validator('param', z.object({ openstates_bill_id: z.string() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BillIncludeSchema),
          )
          .default([])
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
      z.object({ jurisdiction: z.string(), session: z.string(), bill_id: z.string() }),
    ),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BillIncludeSchema),
          )
          .default([])
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
