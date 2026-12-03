import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const stemmingHandler = new Hono()
  .get('/stemming/dictionaries', (c) => { throw new Error('Not implemented') })
  .get(
    '/stemming/dictionaries/:dictionaryId',
    sValidator('param', z.object({ dictionaryId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stemming/dictionaries/import',
    sValidator('query', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .string()
        .meta({
          examples: [
            '{"word": "people", "root": "person"}\n{"word": "children", "root": "child"}\n',
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
