import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const streamsHandler = new Hono().post(
  '/streams',
  describeRoute({
    description: 'subscribes a client to receive out-of-band data',
    responses: {
      '201': {
        description: 'subscription successfully created',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  subscriptionId: Schema.String.annotate({
                    description: 'this unique identifier allows management of the subscription',
                    jsonSchemaExamples: ['2531329f-fb09-4ef7-887e-84e648214436'],
                  }),
                }).annotate({ description: 'subscription information' }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        callbackUrl: Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
        ).annotate({ jsonSchemaExamples: ['https://tonys-server.com'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
