import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const questionsHandler = new Hono()
  .get('/questions', (c) => { throw new Error('Not implemented') })
  .post(
    '/questions',
    sValidator(
      'json',
      v.pipe(
        v.partial(v.object({ choices: v.array(v.string()), question: v.string() })),
        v.metadata({
          examples: [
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
