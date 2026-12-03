import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CategorySchema,
  ErrorCATEGORYINVALIDResponse,
  ErrorCATEGORYNOTFOUNDResponse,
} from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    describeRoute({
      operationId: 'getCategories',
      summary: 'Get all categories',
      description: 'Returns all the categories for a specified version.',
      tags: ['Categories'],
      responses: {
        '200': {
          description: 'The list of categories.',
          headers: {
            Link: { $ref: '#/components/headers/link' },
            'x-total-count': { $ref: '#/components/headers/x-total-count' },
          },
        },
      },
      security: [{ apiKey: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-readme-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories',
    describeRoute({
      operationId: 'createCategory',
      summary: 'Create category',
      description: 'Create a new category inside of this project.',
      tags: ['Categories'],
      responses: {
        '201': { description: 'The category has successfully been created.' },
        '400': ErrorCATEGORYINVALIDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-readme-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CategorySchema
          const M1 = Schema.Unknown
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug',
    describeRoute({
      operationId: 'getCategory',
      summary: 'Get category',
      description: 'Returns the category with this slug.',
      tags: ['Categories'],
      responses: {
        '200': { description: 'The category exists and has been returned.' },
        '404': ErrorCATEGORYNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-readme-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/categories/:slug',
    describeRoute({
      operationId: 'updateCategory',
      summary: 'Update category',
      description: 'Change the properties of a category.',
      tags: ['Categories'],
      responses: {
        '200': { description: 'The category was successfully updated.' },
        '400': ErrorCATEGORYINVALIDResponse,
        '404': ErrorCATEGORYNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-readme-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:slug',
    describeRoute({
      operationId: 'deleteCategory',
      summary: 'Delete category',
      description:
        'Delete the category with this slug.\n>⚠️Heads Up!\n> This will also delete all of the docs within this category.',
      tags: ['Categories'],
      responses: {
        '204': { description: 'The category was deleted.' },
        '404': ErrorCATEGORYNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-readme-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug/docs',
    describeRoute({
      operationId: 'getCategoryDocs',
      summary: 'Get docs for category',
      description: 'Returns the docs and children docs within this category.',
      tags: ['Categories'],
      responses: {
        '200': { description: 'The category exists and all of the docs have been returned.' },
        '404': ErrorCATEGORYNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-readme-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
