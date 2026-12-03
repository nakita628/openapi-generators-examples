import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClubSearchQueryCategorySchema,
  ClubSearchQueryOrderbySchema,
  ClubSearchQueryTypeSchema,
  SearchQuerySortSchema,
  ClubMemberSchema,
  ClubsSearchSchema,
  ClubRelationsSchema,
  ClubSchema,
  ClubStaffSchema,
  PaginationSchema,
} from '../components'

export const clubsHandler = new Hono()
  .get(
    '/clubs/:id',
    describeRoute({
      tags: ['clubs'],
      operationId: 'getClubsById',
      responses: {
        '200': {
          description: 'Returns Club Resource',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: ClubSchema.exactOptional() })),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clubs/:id/members',
    describeRoute({
      tags: ['clubs'],
      operationId: 'getClubMembers',
      responses: {
        '200': {
          description: 'Returns Club Members Resource',
          content: {
            'application/json': {
              schema: resolver(z.intersection(PaginationSchema, ClubMemberSchema)),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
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
    '/clubs/:id/staff',
    describeRoute({
      tags: ['clubs'],
      operationId: 'getClubStaff',
      responses: {
        '200': {
          description: 'Returns Club Staff',
          content: { 'application/json': { schema: resolver(ClubStaffSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clubs/:id/relations',
    describeRoute({
      tags: ['clubs'],
      operationId: 'getClubRelations',
      responses: {
        '200': {
          description: 'Returns Club Relations',
          content: { 'application/json': { schema: resolver(ClubRelationsSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clubs',
    describeRoute({
      tags: ['clubs'],
      operationId: 'getClubsSearch',
      responses: {
        '200': {
          description: 'Returns search results for clubs',
          content: { 'application/json': { schema: resolver(ClubsSearchSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      z.object({
        page: z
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
        q: z.string().exactOptional(),
        type: ClubSearchQueryTypeSchema.exactOptional(),
        category: ClubSearchQueryCategorySchema.exactOptional(),
        order_by: ClubSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
