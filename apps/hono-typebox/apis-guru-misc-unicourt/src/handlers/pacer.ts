import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pacerHandler = new Hono().get(
  '/pacer/importCaseByCourtUsingCaseNumber',
  tbValidator(
    'query',
    Type.Object({
      pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
      pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
      caseNumber: Type.String({ minLength: 3, maxLength: 50, examples: ['2:15-mc-12345'] }),
      courtId: Type.String({ minLength: 18, maxLength: 18 }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
