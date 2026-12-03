import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StartCommercialBodySchema, ModifyChannelInformationBodySchema } from '../components'

export const channelsHandler = new Hono()
  .post('/channels/commercial', tbValidator('json', StartCommercialBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/channels/ads',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/ads/schedule/snooze',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels',
    tbValidator('query', Type.Object({ broadcaster_id: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    tbValidator('json', ModifyChannelInformationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/editors',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/followed',
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.String(),
        broadcaster_id: Type.Optional(Type.String()),
        first: Type.Optional(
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
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/followers',
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.Optional(Type.String()),
        broadcaster_id: Type.String(),
        first: Type.Optional(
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
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/vips',
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.Optional(Type.Array(Type.String())),
        broadcaster_id: Type.String(),
        first: Type.Optional(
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
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/vips',
    tbValidator('query', Type.Object({ user_id: Type.String(), broadcaster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/vips',
    tbValidator('query', Type.Object({ user_id: Type.String(), broadcaster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
