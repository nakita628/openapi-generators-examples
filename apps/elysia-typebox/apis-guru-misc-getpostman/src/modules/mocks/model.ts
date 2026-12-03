import { t, type UnwrapSchema } from 'elysia'

export const MocksModel = {
  allMocksResponse200: t.Object({
    mocks: t.Optional(
      t.Array(
        t.Object({
          collection: t.Optional(
            t.String({ example: '1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc' }),
          ),
          environment: t.Optional(
            t.String({ example: '1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524' }),
          ),
          id: t.Optional(t.String({ example: '0fca2246-c108-41f5-8454-cc032def329f' })),
          mockUrl: t.Optional(
            t.String({ example: 'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io' }),
          ),
          owner: t.Optional(t.String({ example: '1679925' })),
          uid: t.Optional(t.String({ example: '1679925-0fca2246-c108-41f5-8454-cc032def329f' })),
        }),
      ),
    ),
  }),
  createMockBody: t.Object({
    mock: t.Optional(
      t.Object({
        collection: t.Optional(
          t.String({ example: '1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc' }),
        ),
        environment: t.Optional(
          t.String({ example: '1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524' }),
        ),
      }),
    ),
  }),
  createMockResponse200: t.Object({
    mock: t.Optional(
      t.Object({
        collection: t.Optional(
          t.String({ example: '1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc' }),
        ),
        environment: t.Optional(
          t.String({ example: '1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524' }),
        ),
        id: t.Optional(t.String({ example: '0fca2246-c108-41f5-8454-cc032def329f' })),
        mockUrl: t.Optional(
          t.String({ example: 'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io' }),
        ),
        owner: t.Optional(t.String({ example: '1679925' })),
        uid: t.Optional(t.String({ example: '1679925-0fca2246-c108-41f5-8454-cc032def329f' })),
      }),
    ),
  }),
  singleMockParams: t.Object({ mock_uid: t.String() }),
  singleMockResponse200: t.Object({
    mock: t.Optional(
      t.Object({
        collection: t.Optional(
          t.String({ example: '1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc' }),
        ),
        environment: t.Optional(
          t.String({ example: '1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524' }),
        ),
        id: t.Optional(t.String({ example: '0fca2246-c108-41f5-8454-cc032def329f' })),
        mockUrl: t.Optional(
          t.String({ example: 'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io' }),
        ),
        owner: t.Optional(t.String({ example: '1679925' })),
        uid: t.Optional(t.String({ example: '1679925-0fca2246-c108-41f5-8454-cc032def329f' })),
      }),
    ),
  }),
  updateMockParams: t.Object({ mock_uid: t.String() }),
  updateMockBody: t.Object({
    mock: t.Optional(
      t.Object({
        description: t.Optional(
          t.String({ example: 'example describing update mock description' }),
        ),
        environment: t.Optional(
          t.String({ example: '11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19' }),
        ),
        name: t.Optional(t.String({ example: 'My Mock Server' })),
        private: t.Optional(t.Boolean({ example: false })),
        versionTag: t.Optional(t.String({ example: 'abf07d3d-f8ec-47d4-8015-9fe83078b4ec' })),
      }),
    ),
  }),
  updateMockResponse200: t.Object({
    mock: t.Optional(
      t.Object({
        collection: t.Optional(
          t.String({ example: '11582779-fd6797e2-de6b-4699-975c-85290e4c2499' }),
        ),
        config: t.Optional(
          t.Object({
            headers: t.Optional(t.Array(t.Unknown())),
            matchBody: t.Optional(t.Boolean({ example: false })),
            matchQueryParams: t.Optional(t.Boolean({ example: true })),
            matchWildcards: t.Optional(t.Boolean({ example: true })),
          }),
        ),
        environment: t.Optional(
          t.String({ example: '11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19' }),
        ),
        id: t.Optional(t.String({ example: '06040138-dd6b-4cce-9a02-7e1c1ab59723' })),
        mockUrl: t.Optional(
          t.String({ example: 'https://06040138-dd6b-4cce-9a02-7e1c1ab59723.mock.pstmn.io' }),
        ),
        name: t.Optional(t.String({ example: 'My Mock Server' })),
        owner: t.Optional(t.String({ example: '11582779' })),
        uid: t.Optional(t.String({ example: '11582779-06040138-dd6b-4cce-9a02-7e1c1ab59723' })),
      }),
    ),
  }),
  deleteMockParams: t.Object({ mock_uid: t.String() }),
  deleteMockResponse200: t.Object({
    mock: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: '0fca2246-c108-41f5-8454-cc032def329f' })),
        uid: t.Optional(t.String({ example: '1679925-0fca2246-c108-41f5-8454-cc032def329f' })),
      }),
    ),
  }),
  publishMockParams: t.Object({ mock_uid: t.String() }),
  publishMockResponse200: t.Object({
    mock: t.Optional(
      t.Object({ id: t.Optional(t.String({ example: '06040138-dd6b-4cce-9a02-7e1c1ab59723' })) }),
    ),
  }),
  unpublishMockParams: t.Object({ mock_uid: t.String() }),
  unpublishMockResponse200: t.Object({
    mock: t.Optional(
      t.Object({ id: t.Optional(t.String({ example: '06040138-dd6b-4cce-9a02-7e1c1ab59723' })) }),
    ),
  }),
} as const

export type MocksModel = { [k in keyof typeof MocksModel]: UnwrapSchema<(typeof MocksModel)[k]> }
