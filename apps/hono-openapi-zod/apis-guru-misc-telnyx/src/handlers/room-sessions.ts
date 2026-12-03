import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GetRoomSessionResponseResponse,
  ListRoomParticipantsResponseResponse,
  ListRoomSessionsResponseResponse,
  ResourceNotFoundResponse,
} from '../components'

export const roomSessionsHandler = new Hono()
  .get(
    '/room_sessions',
    describeRoute({
      description: '',
      operationId: 'ListRoomSessions',
      responses: { '200': ListRoomSessionsResponseResponse },
      summary: 'View a list of room sessions.',
      tags: ['Room Sessions'],
    }),
    validator(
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
        'filter[room_id]': z
          .string()
          .meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] })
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
  .get(
    '/room_sessions/:room_session_id',
    describeRoute({
      operationId: 'ViewRoomSession',
      responses: { '200': GetRoomSessionResponseResponse, '404': ResourceNotFoundResponse },
      summary: 'View a room session.',
      tags: ['Room Sessions'],
    }),
    validator(
      'param',
      z.object({
        room_session_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        include_participants: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/room_sessions/:room_session_id/participants',
    describeRoute({
      description: '',
      operationId: 'NestedListRoomParticipants',
      responses: { '200': ListRoomParticipantsResponseResponse },
      summary: 'View a list of room participants.',
      tags: ['Room Sessions'],
    }),
    validator(
      'param',
      z.object({
        room_session_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        'filter[date_joined_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_joined_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_joined_at][lte]': z.iso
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
        'filter[date_left_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_left_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_left_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[context]': z
          .string()
          .meta({ examples: ['Alice'] })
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
