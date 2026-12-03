import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AnimeSchema,
  CharacterSchema,
  MangaSchema,
  PersonSchema,
  UserProfileSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(AnimeSchema) })),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(MangaSchema) })),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CharacterSchema) })),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(PersonSchema) })),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(UserProfileSchema) })),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
