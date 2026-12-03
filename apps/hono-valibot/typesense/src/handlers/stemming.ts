import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const stemmingHandler = new Hono()
  .get('/stemming/dictionaries', (c) => { throw new Error('Not implemented') })
  .get(
    '/stemming/dictionaries/:dictionaryId',
    sValidator('param', v.object({ dictionaryId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stemming/dictionaries/import',
    sValidator('query', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            '{"word": "people", "root": "person"}\n{"word": "children", "root": "child"}\n',
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
