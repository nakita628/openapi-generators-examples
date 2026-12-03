import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const riddleHandler = new Hono()
  .get(
    '/riddle',
    tbValidator('query', Type.Object({ id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/riddle',
    tbValidator(
      'query',
      Type.Object({ question: Type.String(), category: Type.String(), answer: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/riddle',
    tbValidator(
      'query',
      Type.Object({ question: Type.String(), category: Type.String(), answer: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/riddle', tbValidator('query', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/riddle/random',
    tbValidator('query', Type.Object({ category: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riddle/search',
    tbValidator(
      'query',
      Type.Object({ query: Type.Optional(Type.String()), category: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
