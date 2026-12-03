import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const journalInstructionHandler = new Hono()
  .get(
    '/JournalInstruction/:JournalInstructionId',
    tbValidator('param', Type.Object({ JournalInstructionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/JournalInstruction/:JournalInstructionId',
    tbValidator('param', Type.Object({ JournalInstructionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/JournalInstruction/:JournalInstructionId',
    tbValidator('param', Type.Object({ JournalInstructionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
