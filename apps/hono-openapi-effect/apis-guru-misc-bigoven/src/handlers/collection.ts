import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  BigOvenModelAPI2CollectionInfoSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
} from '../components'

export const collectionHandler = new Hono()
  .get(
    '/collection/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Collection_GetCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2RecipeSearchResultSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2RecipeSearchResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2RecipeSearchResultSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2RecipeSearchResultSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a recipe collection. A recipe collection is a curated set of recipes.',
      tags: ['Collection'],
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
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rpp: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          pg: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          test: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sessionForLogging: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collection/:id/meta',
    describeRoute({
      deprecated: false,
      operationId: 'Collection_GetCollectionMeta',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2CollectionInfoSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2CollectionInfoSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2CollectionInfoSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2CollectionInfoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets a recipe collection metadata. A recipe collection is a curated set of recipes.',
      tags: ['Collection'],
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
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
