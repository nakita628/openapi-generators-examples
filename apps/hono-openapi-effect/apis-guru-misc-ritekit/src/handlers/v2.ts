import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const v2Handler = new Hono().get(
  '/v2/instagram/hashtags-cleaner',
  describeRoute({
    description: 'Remove banned hashtags before posting to Instagram',
    operationId: 'Hashtags cleaner',
    responses: {
      '200': {
        content: {
          'application/json; charset=utf-8': {
            examples: {
              response: {
                value: {
                  bannedHashtags: ['#instagirl', '#woman', '#women'],
                  message: 'OK',
                  post: '#instaphotography #instabeauty #instagirls #instanature #photography #beauty #girls #nature #girl #sky #water #lady #ladies #photograph #photographs #beauties #sunlight #sitting #waters #skies #sit #photographies',
                  result: true,
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Hashtags cleaner',
    tags: [],
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ post: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
