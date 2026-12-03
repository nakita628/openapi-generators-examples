import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getSuggestedSpeakersHandler = new Hono().post(
  '/get_suggested_speakers',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              empty: {
                value: {
                  clubs: [],
                  count: 0,
                  next: null,
                  previous: null,
                  success: true,
                  users: [],
                },
              },
            },
          },
        },
        description: 'Returns a list of actionable notifications.',
      },
    },
    summary: 'gets suggested users when you start a private room',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
