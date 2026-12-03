import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PlayerCreationPayloadSchema,
  PlayerUpdatePayloadSchema,
  PlayersUploadLogoPayloadSchema,
} from '../components'

export const playersHandler = new Hono()
  .get(
    '/players',
    tbValidator(
      'query',
      Type.Object({
        sortBy: Type.Optional(Type.Union([Type.Literal('createdAt'), Type.Literal('updatedAt')])),
        sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        currentPage: Type.Optional(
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
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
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
  .post('/players', tbValidator('json', PlayerCreationPayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/players/:playerId',
    tbValidator('param', Type.Object({ playerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/players/:playerId',
    tbValidator('param', Type.Object({ playerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/players/:playerId',
    tbValidator('param', Type.Object({ playerId: Type.String() })),
    tbValidator('json', PlayerUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/players/:playerId/logo',
    tbValidator('param', Type.Object({ playerId: Type.String() })),
    tbValidator('form', PlayersUploadLogoPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/players/:playerId/logo',
    tbValidator('param', Type.Object({ playerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
