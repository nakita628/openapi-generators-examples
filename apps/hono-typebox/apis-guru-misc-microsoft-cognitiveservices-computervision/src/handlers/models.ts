import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ImageUrlSchema } from '../components'

export const modelsHandler = new Hono()
  .get('/models', (c) => { throw new Error('Not implemented') })
  .post(
    '/models/:model/analyze',
    tbValidator('param', Type.Object({ model: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        language: Type.Optional(
          Type.Union(
            [
              Type.Literal('en'),
              Type.Literal('es'),
              Type.Literal('ja'),
              Type.Literal('pt'),
              Type.Literal('zh'),
            ],
            { default: 'en' },
          ),
        ),
      }),
    ),
    tbValidator('json', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
