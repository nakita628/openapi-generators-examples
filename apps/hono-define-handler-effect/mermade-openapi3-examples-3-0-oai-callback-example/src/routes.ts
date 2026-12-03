import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const postStreamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      callbackUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        jsonSchemaExamples: ['https://tonys-server.com'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.annotate({
        description: 'this unique identifier allows management of the subscription',
        jsonSchemaExamples: ['2531329f-fb09-4ef7-887e-84e648214436'],
      }),
    }).annotate({ description: 'subscription information' }),
  ),
})
