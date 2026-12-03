import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({ 'id?': 'number.integer', 'firstname?': 'string', 'lastname?': 'string' }),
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
    validator('param', type({ username: 'string' })),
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
      type({
        userid: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
