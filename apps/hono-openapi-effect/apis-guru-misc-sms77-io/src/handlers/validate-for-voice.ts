import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const validateForVoiceHandler = new Hono().post(
  '/validate_for_voice',
  describeRoute({
    operationId: 'ValidateForVoice',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  error: Schema.optionalKey(Schema.String),
                  success: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['validate_for_voice'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        number: Schema.String,
        callback: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
