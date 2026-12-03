import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PeopleSearchQueryOrderbySchema,
  SearchQuerySortSchema,
  PersonPicturesSchema,
  PersonAnimeSchema,
  PeopleSearchSchema,
  PersonFullSchema,
  PersonMangaSchema,
  PersonSchema,
  PersonVoiceActingRolesSchema,
} from '../components'

export const peopleHandler = new Hono()
  .get(
    '/people/:id/full',
    describeRoute({
      tags: ['people'],
      operationId: 'getPersonFullById',
      responses: {
        '200': {
          description: 'Returns complete character resource data',
          content: {
            'application/json': { schema: resolver(type({ 'data?': PersonFullSchema })) },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/:id',
    describeRoute({
      tags: ['people'],
      operationId: 'getPersonById',
      responses: {
        '200': {
          description: 'Returns pictures related to the entry',
          content: { 'application/json': { schema: resolver(type({ 'data?': PersonSchema })) } },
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
    '/people/:id/anime',
    describeRoute({
      tags: ['people'],
      operationId: 'getPersonAnime',
      responses: {
        '200': {
          description: "Returns person's anime staff positions",
          content: { 'application/json': { schema: resolver(PersonAnimeSchema) } },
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
    '/people/:id/voices',
    describeRoute({
      tags: ['people'],
      operationId: 'getPersonVoices',
      responses: {
        '200': {
          description: "Returns person's voice acting roles",
          content: { 'application/json': { schema: resolver(PersonVoiceActingRolesSchema) } },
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
    '/people/:id/manga',
    describeRoute({
      tags: ['people'],
      operationId: 'getPersonManga',
      responses: {
        '200': {
          description: "Returns person's published manga works",
          content: { 'application/json': { schema: resolver(PersonMangaSchema) } },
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
    '/people/:id/pictures',
    describeRoute({
      tags: ['people'],
      operationId: 'getPersonPictures',
      responses: {
        '200': {
          description: 'Returns a list of pictures of the person',
          content: { 'application/json': { schema: resolver(PersonPicturesSchema) } },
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
    '/people',
    describeRoute({
      tags: ['people'],
      operationId: 'getPeopleSearch',
      responses: {
        '200': {
          description: 'Returns search results for people',
          content: { 'application/json': { schema: resolver(PeopleSearchSchema) } },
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
        'order_by?': PeopleSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
