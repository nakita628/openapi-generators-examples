import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSchema, RoomSchema, RoomSessionSchema } from '../../components/schemas'

export const RoomsModel = {
  ListRoomsQuery: t.Object({
    'filter[date_created_at][eq]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_created_at][gte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_created_at][lte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_updated_at][eq]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_updated_at][gte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_updated_at][lte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[unique_name]': t.Optional(t.String({ example: 'my_video_room' })),
    include_sessions: t.Optional(t.Boolean({ example: true })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  ListRoomsResponse200: t.Object({
    data: t.Optional(t.Array(RoomSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  CreateRoomResponse201: t.Object({ data: t.Optional(RoomSchema) }),
  ViewRoomParams: t.Object({
    room_id: t.String({ format: 'uuid', example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0' }),
  }),
  ViewRoomQuery: t.Object({ include_sessions: t.Optional(t.Boolean({ example: true })) }),
  ViewRoomResponse200: t.Object({ data: t.Optional(RoomSchema) }),
  DeleteRoomParams: t.Object({
    room_id: t.String({ format: 'uuid', example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0' }),
  }),
  CreateRoomClientTokenParams: t.Object({
    room_id: t.String({ format: 'uuid', example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0' }),
  }),
  CreateRoomClientTokenResponse201: t.Object({
    data: t.Optional(
      t.Object(
        {
          refresh_token: t.Optional(
            t.String({
              example:
                'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
            }),
          ),
          refresh_token_expires_at: t.Optional(
            t.String({
              example: '2021-03-26T17:51:59Z',
              description: 'ISO 8601 timestamp when the refresh token expires.',
            }),
          ),
          token: t.Optional(
            t.String({
              example:
                'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
            }),
          ),
          token_expires_at: t.Optional(
            t.String({
              example: '2021-03-26T17:51:59Z',
              description: 'ISO 8601 timestamp when the token expires.',
            }),
          ),
        },
        {
          example: {
            refresh_token:
              'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDkzNzA1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6ImQ3OWJlMzhjLWFkNTQtNGQ5ZC1hODc4LWExNjVjNTk0MGQwNyIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6InJlZnJlc2gifQ.FHsp7KlVXn1E5tTUiKZzmQ4of39gi57AakeQeqI0oAa8hzjFMVb0RGj-mxWTvHVen4GpgsUW_epqqaxK16viCA',
            refresh_token_expires_at: '2021-04-22T12:15:05Z',
            token:
              'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDk0Mjk1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6IjllNjIyOTA2LTc1ZTctNDBiNi1iOTAwLTc1NGIxZjNlZDMyZiIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6ImFjY2VzcyJ9.1JGK9PyHkTtoP_iMu-8TzXH_fhmnsDtZZOAJLDzLW6DDtAb80wZ93l1VH5yNx5tFqwIFG0t48dRiBKWlW-nzDA',
            token_expires_at: '2021-04-22T12:24:55Z',
          },
        },
      ),
    ),
  }),
  RefreshRoomClientTokenParams: t.Object({
    room_id: t.String({ format: 'uuid', example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0' }),
  }),
  RefreshRoomClientTokenResponse201: t.Object({
    data: t.Optional(
      t.Object(
        {
          token: t.Optional(
            t.String({
              example:
                'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
            }),
          ),
          token_expires_at: t.Optional(
            t.String({
              example: '2021-03-26T17:51:59Z',
              description: 'ISO 8601 timestamp when the token expires.',
            }),
          ),
        },
        {
          example: {
            token:
              'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDk0Mjk1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6IjllNjIyOTA2LTc1ZTctNDBiNi1iOTAwLTc1NGIxZjNlZDMyZiIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6ImFjY2VzcyJ9.1JGK9PyHkTtoP_iMu-8TzXH_fhmnsDtZZOAJLDzLW6DDtAb80wZ93l1VH5yNx5tFqwIFG0t48dRiBKWlW-nzDA',
            token_expires_at: '2021-04-22T12:24:55Z',
          },
        },
      ),
    ),
  }),
  NestedListRoomSessionsParams: t.Object({
    room_id: t.String({ format: 'uuid', example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0' }),
  }),
  NestedListRoomSessionsQuery: t.Object({
    'filter[date_created_at][eq]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_created_at][gte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_created_at][lte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_updated_at][eq]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_updated_at][gte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_updated_at][lte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_ended_at][eq]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_ended_at][gte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[date_ended_at][lte]': t.Optional(t.Date({ example: '2021-04-25' })),
    'filter[active]': t.Optional(t.Boolean({ example: true })),
    include_participants: t.Optional(t.Boolean({ example: true })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  NestedListRoomSessionsResponse200: t.Object({
    data: t.Optional(t.Array(RoomSessionSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
} as const

export type RoomsModel = { [k in keyof typeof RoomsModel]: UnwrapSchema<(typeof RoomsModel)[k]> }
