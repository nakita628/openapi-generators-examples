import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SurveyAnswersSchema } from '../components'

export const surveysHandler = new Hono()
  .get(
    '/surveys/:scope/:type',
    tbValidator('param', Type.Object({ scope: Type.String(), type: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        attach_answers_for_project: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/surveys/:scope/:type',
    tbValidator('param', Type.Object({ scope: Type.String(), type: Type.String() })),
    tbValidator('json', SurveyAnswersSchema),
    (c) => { throw new Error('Not implemented') },
  )
