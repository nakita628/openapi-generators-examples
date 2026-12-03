import { t, type UnwrapSchema } from 'elysia'

export const ChangesModel = {
  getChangesQuery: t.Object({ limit: t.Optional(t.Number()), since: t.Optional(t.Number()) }),
  getChangesResponse200: t.Object(
    {
      Changes: t.Optional(t.Array(t.Object({}), { description: 'The individual changes' })),
      Done: t.Optional(
        t.Boolean({
          description: 'Whether the last reported change is the last of the full history',
        }),
      ),
      Last: t.Optional(
        t.Number({
          description:
            'The index of the last reported change, can be used for the `since` argument in subsequent calls to this route',
        }),
      ),
    },
    {
      example: {
        Changes: [
          {
            ChangeType: 'NewInstance',
            Date: '20180414T091510',
            ID: '055bfbaf-2aae936c-82ed5a9a-9267f8b7-416a4000',
            Path: '/instances/055bfbaf-2aae936c-82ed5a9a-9267f8b7-416a4000',
            ResourceType: 'Instance',
            Seq: 1,
          },
          {
            ChangeType: 'NewSeries',
            Date: '20180414T091510',
            ID: '318603c5-03e8cffc-a82b6ee1-3ccd3c1e-18d7e3bb',
            Path: '/series/318603c5-03e8cffc-a82b6ee1-3ccd3c1e-18d7e3bb',
            ResourceType: 'Series',
            Seq: 2,
          },
        ],
        Done: false,
        Last: 2,
      },
      description: 'The list of changes',
    },
  ),
} as const

export type ChangesModel = {
  [k in keyof typeof ChangesModel]: UnwrapSchema<(typeof ChangesModel)[k]>
}
