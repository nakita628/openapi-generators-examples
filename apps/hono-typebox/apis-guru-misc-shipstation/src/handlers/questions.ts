import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const questionsHandler = new Hono()
  .get('/questions', (c) => { throw new Error('Not implemented') })
  .post(
    '/questions',
    tbValidator(
      'json',
      Type.Object(
        {
          choices: Type.Optional(Type.Array(Type.String())),
          question: Type.Optional(Type.String()),
        },
        {
          examples: [
            {
              choices: ['Swift', 'Python', 'Objective-C', 'Ruby'],
              question: 'Favourite programming language?',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
