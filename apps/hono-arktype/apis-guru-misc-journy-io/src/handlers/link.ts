import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const linkHandler = new Hono().post(
  '/link',
  sValidator(
    'json',
    type({
      deviceId: 'string',
      identification: type({
        'email?': type('string.email').describe('Email address of the user'),
        'userId?': type('string').describe('Unique identifier for the user in your database'),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('User identification requires a userId, email or both'),
    }).describe('Link web activity to user'),
  ),
  (c) => { throw new Error('Not implemented') },
)
