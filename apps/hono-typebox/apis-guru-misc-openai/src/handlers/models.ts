import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const modelsHandler = new Hono()
  .get('/models', (c) => { throw new Error('Not implemented') })
  .get(
    '/models/:model',
    tbValidator('param', Type.Object({ model: Type.String({ examples: ['text-davinci-001'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model',
    tbValidator(
      'param',
      Type.Object({ model: Type.String({ examples: ['curie:ft-acmeco-2021-03-03-21-44-20'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
