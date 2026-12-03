import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateRoomClientTokenRequestSchema,
  CreateRoomRequestSchema,
  RefreshRoomClientTokenRequestSchema,
} from '../components'

export const roomsHandler = new Hono()
  .get(
    '/rooms',
    sValidator(
      'query',
      z.object({
        'filter[date_created_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_created_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_created_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[unique_name]': z
          .string()
          .meta({ examples: ['my_video_room'] })
          .exactOptional(),
        include_sessions: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rooms', sValidator('json', CreateRoomRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rooms/:room_id',
    sValidator(
      'param',
      z.object({ room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        include_sessions: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rooms/:room_id',
    sValidator(
      'param',
      z.object({ room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms/:room_id/actions/generate_join_client_token',
    sValidator(
      'param',
      z.object({ room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }) }),
    ),
    sValidator('json', CreateRoomClientTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms/:room_id/actions/refresh_client_token',
    sValidator(
      'param',
      z.object({ room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }) }),
    ),
    sValidator('json', RefreshRoomClientTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/:room_id/sessions',
    sValidator(
      'param',
      z.object({ room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        'filter[date_created_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_created_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_created_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_ended_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_ended_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_ended_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[active]': z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        include_participants: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
