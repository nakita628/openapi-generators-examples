import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const requestApiKeyHandler = new Hono().post(
  '/requestApiKey',
  describeRoute({
    deprecated: false,
    operationId: 'requestApiKey',
    responses: { '200': { description: '', headers: {} } },
    servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
    summary: 'requestApiKey',
    tags: ['Request Api Key'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        apiKey_l1: Schema.String.annotate({
          description: 'Api Key for client',
          jsonSchemaExamples: ['qNahlSrEaduQ'],
        }),
        apiKey_l2: Schema.String.annotate({
          description: 'Integration Partner Api Key',
          jsonSchemaExamples: ['eCqMeAfaDBWG'],
        }),
        email: Schema.String.annotate({
          description: 'User email',
          jsonSchemaExamples: ['abcd@gmail.com'],
        }),
        password: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'User password', jsonSchemaExamples: [234] }),
        userFirstName: Schema.String.annotate({
          description: 'User first name',
          jsonSchemaExamples: ['usman'],
        }),
        userLastName: Schema.String.annotate({
          description: 'User last name',
          jsonSchemaExamples: ['ch'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
