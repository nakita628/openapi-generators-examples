import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const journalInstructionsHandler = new Hono()
  .get(
    '/JournalInstructions',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/JournalInstructions',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
