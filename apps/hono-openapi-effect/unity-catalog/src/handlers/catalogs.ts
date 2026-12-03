import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CatalogInfoSchema,
  CreateCatalogSchema,
  UpdateCatalogSchema,
  ListCatalogsResponseSchema,
} from '../components'

export const catalogsHandler = new Hono()
  .get(
    '/catalogs',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'listCatalogs',
      summary: 'List catalogs',
      description:
        'Lists the available catalogs. There is no guarantee of a specific ordering of the elements in the list.\n',
      responses: {
        '200': {
          description: 'The catalog list was successfully retrieved.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCatalogsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_token: Schema.optionalKey(Schema.String),
          max_results: Schema.optionalKey(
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
              .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(1000)),
          ),
          include_browse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'createCatalog',
      summary: 'Create a catalog',
      description: 'Creates a new catalog instance.\n',
      responses: {
        '200': {
          description: 'The new catalog was successfully created.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogInfoSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateCatalogSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:name',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'getCatalog',
      summary: 'Get a catalog',
      description: 'Gets the specified catalog.\n',
      responses: {
        '200': {
          description: 'The catalog was successfully retrieved.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogInfoSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_browse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:name',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'deleteCatalog',
      summary: 'Delete a catalog',
      description: 'Deletes the catalog that matches the supplied name.\n',
      responses: {
        '200': {
          description: 'The catalog was successfully deleted.',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/:name',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'updateCatalog',
      summary: 'Update a catalog',
      description: 'Updates the catalog that matches the supplied name.\n',
      responses: {
        '200': {
          description: 'The catalog was successfully updated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogInfoSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateCatalogSchema)),
    (c) => { throw new Error('Not implemented') },
  )
