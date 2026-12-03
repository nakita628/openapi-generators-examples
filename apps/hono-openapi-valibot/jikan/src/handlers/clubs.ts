import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.partial(v.object({ data: ClubSchema }))) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
              schema: resolver(v.intersect([PaginationSchema, ClubMemberSchema])),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          q: v.string(),
          type: ClubSearchQueryTypeSchema,
          category: ClubSearchQueryCategorySchema,
          order_by: ClubSearchQueryOrderbySchema,
          sort: SearchQuerySortSchema,
          letter: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
