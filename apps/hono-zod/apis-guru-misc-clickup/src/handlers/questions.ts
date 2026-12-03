import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const questionsHandler = new Hono()
  .get('/questions', (c) => { throw new Error('Not implemented') })
  .post(
    '/questions',
    sValidator(
      'json',
      z
        .object({
          choices: z.array(z.string()).exactOptional(),
          question: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              choices: ['Swift', 'Python', 'Objective-C', 'Ruby'],
              question: 'Favourite programming language?',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
