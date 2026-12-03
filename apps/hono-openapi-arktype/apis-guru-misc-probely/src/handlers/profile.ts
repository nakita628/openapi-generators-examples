import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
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
      type({
        confpassword: type(type('unknown').describe('New user password (confirmation)')).and(
          PasswordSchema,
        ),
        current_password: type(type('unknown').describe('Current user password')).and(
          PasswordSchema,
        ),
        password: type(type('unknown').describe('New user password')).and(PasswordSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
