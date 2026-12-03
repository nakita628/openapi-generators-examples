import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const configHandler = new Hono().post(
  '/config',
  tbValidator(
    'json',
    Type.Object(
      { 'log-slow-requests-time-ms': Type.Integer() },
      { examples: ['{"log-slow-requests-time-ms": 2000}\n'] },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
