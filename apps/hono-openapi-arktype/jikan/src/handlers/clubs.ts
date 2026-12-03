import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type({ 'data?': ClubSchema })) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
            'application/json': { schema: resolver(type(PaginationSchema).and(ClubMemberSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': 'string',
        'type?': ClubSearchQueryTypeSchema,
        'category?': ClubSearchQueryCategorySchema,
        'order_by?': ClubSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
