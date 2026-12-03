import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PasswordSchema,
  BadRequestErrorResponse,
  SuccessMessageResponse,
  UnauthorizedErrorResponse,
  UserResponse,
} from '../components'

export const profileHandler = new Hono()
  .get(
    '/profile/',
    describeRoute({ responses: { '200': UserResponse }, summary: 'User data', tags: ['Users'] }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/profile/change_password/',
    describeRoute({
      description:
        'Our password policy requires a minimum password length of 10 chars with\nat least one symbol or number.\n',
      responses: {
        '200': SuccessMessageResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
      },
      summary: 'Change user password',
      tags: ['Users'],
    }),
    validator(
      'json',
      z.object({
        confpassword: z.intersection(
          z.any().meta({ description: 'New user password (confirmation)' }),
          PasswordSchema,
        ),
        current_password: z.intersection(
          z.any().meta({ description: 'Current user password' }),
          PasswordSchema,
        ),
        password: z.intersection(
          z.any().meta({ description: 'New user password' }),
          PasswordSchema,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
