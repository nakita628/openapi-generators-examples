import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { GetEpisodesInBatchFormSchema } from '../components'

export const episodesHandler = new Hono()
  .post(
    '/episodes',
    tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
    tbValidator('form', GetEpisodesInBatchFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['6b6d65930c5a4f71b254465871fed370'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        show_transcript: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:id/recommendations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        safe_mode: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [0], default: 0 }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
