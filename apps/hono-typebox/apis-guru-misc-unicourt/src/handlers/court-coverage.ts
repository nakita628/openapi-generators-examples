import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const courtCoverageHandler = new Hono().get(
  '/courtCoverage/:courtId',
  tbValidator(
    'param',
    Type.Object({
      courtId: Type.String({ minLength: 18, maxLength: 18, examples: ['CORTV4vCEaKrhystBz'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
