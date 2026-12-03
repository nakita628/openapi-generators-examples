import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const usersHandler = new Hono()
  .get(
    '/users/:username',
    describeRoute({
      responses: {
        '200': {
          description: 'A representation of a user',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    firstname: v.string(),
                    lastname: v.string(),
                  }),
                ),
              ),
              example: { id: 243, firstname: 'Reginald', lastname: 'McDougall' },
            },
          },
          links: {
            userPhotoLink: {
              operationId: 'getPhoto',
              parameters: { userid: '$response.body#/id' },
            },
          },
        },
      },
    }),
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userid/photo',
    describeRoute({
      operationId: 'getPhoto',
      responses: { '200': { description: 'A photo image', content: { 'image/jpeg': {} } } },
    }),
    validator(
      'param',
      v.object({
        userid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
