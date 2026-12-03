import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PersonFullSchema }))),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: PersonSchema }))) },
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
          order_by: PeopleSearchQueryOrderbySchema,
          sort: SearchQuerySortSchema,
          letter: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
