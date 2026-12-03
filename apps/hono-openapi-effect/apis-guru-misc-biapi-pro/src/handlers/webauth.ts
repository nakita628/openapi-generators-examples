import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const webauthHandler = new Hono().get(
  '/webauth',
  describeRoute({
    description:
      'The route encapsulate 2 functionalities: 1. Create or update a connection through oAuth2 session.<br><br>2. Execute a transfer through OAuth2 session.',
    responses: { '200': { description: 'standard HTTP response' } },
    summary: 'First step to establish an oAuth2 connection.',
    tags: ['Authentication', 'Transfer'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        client_id: Schema.optionalKey(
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
            .annotate({ description: 'Client Application ID' }),
        ),
        id_transfer: Schema.optionalKey(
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
            .annotate({ description: 'ID of the transfer' }),
        ),
        redirect_uri: Schema.optionalKey(Schema.String.annotate({ description: 'Redirect URI' })),
        state: Schema.optionalKey(Schema.String.annotate({ description: 'Optional state' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
