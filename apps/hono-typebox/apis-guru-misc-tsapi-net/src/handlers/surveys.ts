import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const surveysHandler = new Hono()
  .get('/Surveys', (c) => { throw new Error('Not implemented') })
  .get(
    '/Surveys/:surveyId/Interviews',
    tbValidator('param', Type.Object({ surveyId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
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
        maxLength: Type.Optional(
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
  .get(
    '/Surveys/:surveyId/Metadata',
    tbValidator('param', Type.Object({ surveyId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
