import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateRoomClientTokenRequestSchema,
  CreateRoomRequestSchema,
  RefreshRoomClientTokenRequestSchema,
  CreateRoomClientTokenResponseResponse,
  CreateRoomResponseResponse,
  ForbiddenResponse,
  GetRoomResponseResponse,
  ListRoomSessionsResponseResponse,
  ListRoomsResponseResponse,
  RefreshRoomClientTokenResponseResponse,
  ResourceNotFoundResponse,
  UnprocessableEntityResponse,
} from '../components'

export const roomsHandler = new Hono()
  .get(
    '/rooms',
    describeRoute({
      description: '',
      operationId: 'ListRooms',
      responses: { '200': ListRoomsResponseResponse },
      summary: 'View a list of rooms.',
      tags: ['Rooms'],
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
  .post(
    '/rooms',
    describeRoute({
      description: 'Synchronously create a Room.',
      operationId: 'CreateRoom',
      responses: { '201': CreateRoomResponseResponse, '422': UnprocessableEntityResponse },
      summary: 'Create a room.',
      tags: ['Rooms'],
    }),
    validator('json', CreateRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/:room_id',
    describeRoute({
      operationId: 'ViewRoom',
      responses: { '200': GetRoomResponseResponse, '404': ResourceNotFoundResponse },
      summary: 'View a room.',
      tags: ['Rooms'],
    }),
    validator(
      'param',
      z.object({ room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }) }),
    ),
    validator(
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
    describeRoute({
      description:
        "Synchronously delete a Room. Participants from that room will be kicked out, they won't be able to join that room anymore, and you won't be charged anymore for that room.",
      operationId: 'DeleteRoom',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': ResourceNotFoundResponse,
      },
      summary: 'Delete a room.',
      tags: ['Rooms'],
    }),
    validator(
      'param',
      z.object({ room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms/:room_id/actions/generate_join_client_token',
    describeRoute({
      description:
        'Synchronously create an Client Token to join a Room. Client Token is necessary to join a Telnyx Room. Client Token will expire after `token_ttl_secs`, a Refresh Token is also provided to refresh a Client Token, the Refresh Token expires after `refresh_token_ttl_secs`.',
      operationId: 'CreateRoomClientToken',
      responses: { '201': CreateRoomClientTokenResponseResponse, '403': ForbiddenResponse },
      summary: 'Create Client Token to join a room.',
      tags: ['Rooms Client Tokens'],
    }),
    validator(
      'param',
      z.object({ room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }) }),
    ),
    validator('json', CreateRoomClientTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms/:room_id/actions/refresh_client_token',
    describeRoute({
      description:
        'Synchronously refresh an Client Token to join a Room. Client Token is necessary to join a Telnyx Room. Client Token will expire after `token_ttl_secs`.',
      operationId: 'RefreshRoomClientToken',
      responses: { '201': RefreshRoomClientTokenResponseResponse, '403': ForbiddenResponse },
      security: [],
      summary: 'Refresh Client Token to join a room.',
      tags: ['Rooms Client Tokens'],
    }),
    validator(
      'param',
      z.object({ room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }) }),
    ),
    validator('json', RefreshRoomClientTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/:room_id/sessions',
    describeRoute({
      description: '',
      operationId: 'NestedListRoomSessions',
      responses: { '200': ListRoomSessionsResponseResponse },
      summary: 'View a list of room sessions.',
      tags: ['Rooms'],
    }),
    validator(
      'param',
      z.object({ room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }) }),
    ),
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
