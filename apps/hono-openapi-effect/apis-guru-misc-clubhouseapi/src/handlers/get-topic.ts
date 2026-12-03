import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getTopicHandler = new Hono().post(
  '/get_topic',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              topic: {
                value: {
                  success: true,
                  topic: { abbreviated_title: 'The Future', id: 140, title: '⏳ The Future' },
                },
              },
            },
          },
        },
        description: 'returns topic info',
      },
    },
    summary: 'looks up topic by ID.',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
