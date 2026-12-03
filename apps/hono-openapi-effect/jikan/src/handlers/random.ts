import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AnimeSchema,
  CharacterSchema,
  MangaSchema,
  PersonSchema,
  UserProfileSchema,
} from '../components'

export const randomHandler = new Hono()
  .get(
    '/random/anime',
    describeRoute({
      tags: ['random'],
      operationId: 'getRandomAnime',
      responses: {
        '200': {
          description: 'Returns a random anime resource',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(AnimeSchema) })),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/random/manga',
    describeRoute({
      tags: ['random'],
      operationId: 'getRandomManga',
      responses: {
        '200': {
          description: 'Returns a random manga resource',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(MangaSchema) })),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/random/characters',
    describeRoute({
      tags: ['random'],
      operationId: 'getRandomCharacters',
      responses: {
        '200': {
          description: 'Returns a random character resource',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CharacterSchema) }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/random/people',
    describeRoute({
      tags: ['random'],
      operationId: 'getRandomPeople',
      responses: {
        '200': {
          description: 'Returns a random person resource',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(PersonSchema) }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/random/users',
    describeRoute({
      tags: ['random'],
      operationId: 'getRandomUsers',
      responses: {
        '200': {
          description: 'Returns a random user profile resource',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(UserProfileSchema) }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
