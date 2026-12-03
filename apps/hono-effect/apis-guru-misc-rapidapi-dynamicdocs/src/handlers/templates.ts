import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const templatesHandler = new Hono().post(
  '/templates/:template-token/compile',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'template-token': Schema.String.annotate({ jsonSchemaExamples: ['7a582350acb835ed'] }),
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'doc-url-expires-in': Schema.optionalKey(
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
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [3600] }),
        ),
        'latex-compiler': Schema.optionalKey(Schema.Literals(['pdflatex', 'lualatex'])),
        'latex-runs ': Schema.optionalKey(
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(3)),
        ),
        'main-file-name': Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['inputFile.tex'] }),
        ),
        'doc-file-name': Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['brilliantDocument'] }),
        ),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ).annotate({ jsonSchemaExamples: ['application/json'] }),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
