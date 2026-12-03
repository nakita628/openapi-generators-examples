import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const stemmingHandler = new Hono()
  .get('/stemming/dictionaries', (c) => { throw new Error('Not implemented') })
  .get(
    '/stemming/dictionaries/:dictionaryId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dictionaryId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stemming/dictionaries/import',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: [
            '{"word": "people", "root": "person"}\n{"word": "children", "root": "child"}\n',
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
