import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CharactersSearchQueryOrderbySchema,
  SearchQuerySortSchema,
  CharacterPicturesSchema,
  CharacterAnimeSchema,
  CharactersSearchSchema,
  CharacterFullSchema,
  CharacterMangaSchema,
  CharacterSchema,
  CharacterVoiceActorsSchema,
} from '../components'

export const charactersHandler = new Hono()
  .get(
    '/characters/:id/full',
    describeRoute({
      tags: ['characters'],
      operationId: 'getCharacterFullById',
      responses: {
        '200': {
          description: 'Returns complete character resource data',
          content: {
            'application/json': { schema: resolver(type({ 'data?': CharacterFullSchema })) },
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
    '/characters/:id',
    describeRoute({
      tags: ['characters'],
      operationId: 'getCharacterById',
      responses: {
        '200': {
          description: 'Returns character resource',
          content: { 'application/json': { schema: resolver(type({ 'data?': CharacterSchema })) } },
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
    '/characters/:id/anime',
    describeRoute({
      tags: ['characters'],
      operationId: 'getCharacterAnime',
      responses: {
        '200': {
          description: 'Returns anime that character is in',
          content: { 'application/json': { schema: resolver(CharacterAnimeSchema) } },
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
    '/characters/:id/manga',
    describeRoute({
      tags: ['characters'],
      operationId: 'getCharacterManga',
      responses: {
        '200': {
          description: 'Returns manga that character is in',
          content: { 'application/json': { schema: resolver(CharacterMangaSchema) } },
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
    '/characters/:id/voices',
    describeRoute({
      tags: ['characters'],
      operationId: 'getCharacterVoiceActors',
      responses: {
        '200': {
          description: "Returns the character's voice actors",
          content: { 'application/json': { schema: resolver(CharacterVoiceActorsSchema) } },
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
    '/characters/:id/pictures',
    describeRoute({
      tags: ['characters'],
      operationId: 'getCharacterPictures',
      responses: {
        '200': {
          description: 'Returns pictures related to the entry',
          content: { 'application/json': { schema: resolver(CharacterPicturesSchema) } },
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
    '/characters',
    describeRoute({
      tags: ['characters'],
      operationId: 'getCharactersSearch',
      responses: {
        '200': {
          description: 'Returns search results for characters',
          content: { 'application/json': { schema: resolver(CharactersSearchSchema) } },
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
        'order_by?': CharactersSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
