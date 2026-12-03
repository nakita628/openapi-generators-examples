import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AdvSecurityTokenSecurityScheme = {
  description:
    'The Adv-Security-Token header parameter is generated via the Dashboard on advicement.io website.',
  in: 'header',
  name: 'ADVICEment API Key',
  type: 'apiKey',
}
export const XRapidAPIKeySecurityScheme = {
  description:
    'The X-RapidAPI-Key header parameter can be found in the security section of your account on rapidapi.com',
  in: 'header',
  name: 'RapidAPI.com API Key',
  type: 'apiKey',
}

export const postTemplatesTemplateTokenCompileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'template-token': Schema.String.annotate({ jsonSchemaExamples: ['7a582350acb835ed'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ).annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})
