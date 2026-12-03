import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': {
              schema: resolver(z.object({ data: CharacterFullSchema.exactOptional() })),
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
    '/characters/:id',
    describeRoute({
      tags: ['characters'],
      operationId: 'getCharacterById',
      responses: {
        '200': {
          description: 'Returns character resource',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: CharacterSchema.exactOptional() })),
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
        order_by: CharactersSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
