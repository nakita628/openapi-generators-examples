import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const questionsHandler = new Hono()
  .get('/questions', (c) => { throw new Error('Not implemented') })
  .post(
    '/questions',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          choices: Schema.optionalKey(Schema.Array(Schema.String)),
          question: Schema.optionalKey(Schema.String),
        }).annotate({
          jsonSchemaExamples: [
            {
              choices: ['Swift', 'Python', 'Objective-C', 'Ruby'],
              question: 'Favourite programming language?',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
