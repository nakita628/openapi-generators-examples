import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CharacterFullSchema) }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CharacterAnimeSchema)),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CharacterMangaSchema)),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CharacterVoiceActorsSchema)),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CharacterPicturesSchema)),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CharactersSearchSchema)),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          q: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(CharactersSearchQueryOrderbySchema),
          sort: Schema.optionalKey(SearchQuerySortSchema),
          letter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
