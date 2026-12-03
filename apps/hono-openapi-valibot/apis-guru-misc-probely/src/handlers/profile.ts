import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
        search: v.optional(v.string()),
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
      v.object({
        confpassword: v.intersect([
          v.pipe(v.any(), v.description('New user password (confirmation)')),
          PasswordSchema,
        ]),
        current_password: v.intersect([
          v.pipe(v.any(), v.description('Current user password')),
          PasswordSchema,
        ]),
        password: v.intersect([
          v.pipe(v.any(), v.description('New user password')),
          PasswordSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
