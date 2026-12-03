import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const curatedPodcastsHandler = new Hono()
  .get(
    '/curated_podcasts',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/curated_podcasts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['SDFKduyJ47r'] }) })),
    tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
