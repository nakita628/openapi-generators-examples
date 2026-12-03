import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const redirectToHandler = new Hono()
  .get(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String,
          status_code: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.optionalKey(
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
          url: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.optionalKey(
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
          url: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'TRACE',
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
