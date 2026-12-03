import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CustomPageSchema } from '../components'

export const custompagesHandler = new Hono()
  .get(
    '/custompages',
    describeRoute({
      description: 'Returns a list of custom pages associated with the project API key',
      operationId: 'getCustomPages',
      responses: {
        '200': { description: 'OK', headers: { Link: { $ref: '#/components/headers/link' } } },
      },
      security: [{ apiKey: [] }],
      summary: 'Get custom pages',
      tags: ['Custom Pages'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custompages',
    describeRoute({
      description: 'Create a new custom page inside of this project',
      operationId: 'createCustomPage',
      responses: {
        '201': { description: 'The custom page has successfully been created' },
        '400': { description: 'There was a validation error during creation' },
      },
      security: [{ apiKey: [] }],
      summary: 'Create custom page',
      tags: ['Custom Pages'],
    }),
    validator('json', Schema.toStandardSchemaV1(CustomPageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custompages/:slug',
    describeRoute({
      description: 'Returns the custom page with this slug',
      operationId: 'getCustomPage',
      responses: {
        '200': { description: 'The custom page exists and has been returned' },
        '404': { description: 'There is no custom page with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Get custom page',
      tags: ['Custom Pages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custompages/:slug',
    describeRoute({
      description: 'Update a custom page with this slug',
      operationId: 'updateCustomPage',
      responses: {
        '200': { description: 'The custom page has successfully been updated' },
        '400': { description: 'There was a validation error during update' },
        '404': { description: 'There is no custom page with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Update custom page',
      tags: ['Custom Pages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CustomPageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custompages/:slug',
    describeRoute({
      description: 'Delete the custom page with this slug',
      operationId: 'deleteCustomPage',
      responses: {
        '204': { description: 'The custom page has successfully been updated' },
        '404': { description: 'There is no custom page with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Delete custom page',
      tags: ['Custom Pages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
