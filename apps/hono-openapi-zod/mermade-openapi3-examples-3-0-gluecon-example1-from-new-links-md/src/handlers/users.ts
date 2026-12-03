import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  id: z.int().exactOptional(),
                  firstname: z.string().exactOptional(),
                  lastname: z.string().exactOptional(),
                }),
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
    validator('param', z.object({ username: z.string() })),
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
      z.object({
        userid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
