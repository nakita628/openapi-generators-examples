import { t, type UnwrapSchema } from 'elysia'
import { UserResponseDtoSchema } from '../../components/schemas'

export const UsersModel = {
  searchUsersResponse200: t.Array(UserResponseDtoSchema),
  getMyCalendarHeatmapQuery: t.Object({
    from: t.Optional(t.Date({ example: '2024-01-01' })),
    to: t.Optional(t.Date({ example: '2024-01-01' })),
    type: t.Optional(
      t.UnionEnum(['Upload', 'Taken'], {
        description: 'Type of calendar heatmap',
        default: 'Upload',
      }),
    ),
  }),
  createProfileImageBody: t.Form({ file: t.File({ description: 'Profile image file' }) }),
  getUserParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getProfileImageParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
