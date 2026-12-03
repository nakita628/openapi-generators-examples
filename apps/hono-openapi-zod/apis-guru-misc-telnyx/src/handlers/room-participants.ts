import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GetRoomParticipantResponseResponse,
  ListRoomParticipantsResponseResponse,
  ResourceNotFoundResponse,
} from '../components'

export const roomParticipantsHandler = new Hono()
  .get(
    '/room_participants',
    describeRoute({
      description: '',
      operationId: 'ListRoomParticipants',
      responses: { '200': ListRoomParticipantsResponseResponse },
      summary: 'View a list of room participants.',
      tags: ['Room Participants'],
    }),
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
        'filter[session_id]': z
          .string()
          .meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] })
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
    '/room_participants/:room_participant_id',
    describeRoute({
      operationId: 'ViewRoomParticipant',
      responses: { '200': GetRoomParticipantResponseResponse, '404': ResourceNotFoundResponse },
      summary: 'View a room participant.',
      tags: ['Room Participants'],
    }),
    validator(
      'param',
      z.object({
        room_participant_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
