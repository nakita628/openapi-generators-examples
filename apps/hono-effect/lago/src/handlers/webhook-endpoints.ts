import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { WebhookEndpointCreateInputSchema, WebhookEndpointUpdateInputSchema } from '../components'

export const webhookEndpointsHandler = new Hono()
  .get(
    '/webhook_endpoints',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_endpoints',
    sValidator('json', Schema.toStandardSchemaV1(WebhookEndpointCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook_endpoints/:lago_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhook_endpoints/:lago_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebhookEndpointUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook_endpoints/:lago_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
