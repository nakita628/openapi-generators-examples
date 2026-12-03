import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const relativeRedirectHandler = new Hono().get(
  '/relative-redirect/:n',
  describeRoute({
    responses: { '302': { description: 'A redirection.' } },
    summary: 'Relatively 302 Redirects n times.',
    tags: ['Redirects'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
