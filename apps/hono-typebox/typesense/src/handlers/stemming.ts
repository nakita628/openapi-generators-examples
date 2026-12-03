import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const stemmingHandler = new Hono()
  .get('/stemming/dictionaries', (c) => { throw new Error('Not implemented') })
  .get(
    '/stemming/dictionaries/:dictionaryId',
    tbValidator('param', Type.Object({ dictionaryId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stemming/dictionaries/import',
    tbValidator('query', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.String({
        examples: ['{"word": "people", "root": "person"}\n{"word": "children", "root": "child"}\n'],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
