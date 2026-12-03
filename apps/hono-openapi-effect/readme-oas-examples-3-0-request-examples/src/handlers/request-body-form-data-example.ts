import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { TokenSchema } from '../components'

export const requestBodyFormDataExampleHandler = new Hono().post(
  '/requestBody-form-data-example',
  describeRoute({
    summary: 'Demo handling of formData',
    operationId: 'demoFormData',
    responses: {
      '200': {
        description: 'Valid Token',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TokenSchema)),
            examples: {
              auth_example: {
                value: { access_token: 123, token_type: 'type456', expires_in: 789 },
              },
            },
          },
        },
      },
      '401': { description: 'Unauthorized' },
    },
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        client_id: Schema.String,
        client_secret: Schema.String,
        scope: Schema.optionalKey(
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
