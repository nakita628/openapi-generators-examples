import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userHandler = new Hono()
  .post(
    '/user',
    sValidator(
      'json',
      z.object({
        admin: z
          .boolean()
          .meta({
            description:
              'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
            examples: [true],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'The email address of the user record you want to create',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the user record you want to create',
            examples: ['Jane Doe'],
          })
          .exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description: 'Not used in this version of the API. For future use.',
            examples: [false],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId',
    sValidator(
      'param',
      z.object({
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userId',
    sValidator(
      'param',
      z.object({
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
