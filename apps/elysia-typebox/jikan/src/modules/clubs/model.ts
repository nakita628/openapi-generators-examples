import { t, type UnwrapSchema } from 'elysia'
import { ClubSchema, ClubMemberSchema, PaginationSchema } from '../../components/schemas'

export const ClubsModel = {
  getClubsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getClubsByIdResponse200: t.Object({ data: t.Optional(ClubSchema) }),
  getClubMembersParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getClubMembersQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getClubMembersResponse200: t.Intersect([PaginationSchema, ClubMemberSchema]),
  getClubStaffParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getClubRelationsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getClubsSearchQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    q: t.Optional(t.String()),
    type: t.Optional(
      t.UnionEnum(['public', 'private', 'secret'], {
        description: 'Club Search Query Type',
        default: undefined,
      }),
    ),
    category: t.Optional(
      t.UnionEnum(
        [
          'anime',
          'manga',
          'actors_and_artists',
          'characters',
          'cities_and_neighborhoods',
          'companies',
          'conventions',
          'games',
          'japan',
          'music',
          'other',
          'schools',
        ],
        { description: 'Club Search Query Category', default: undefined },
      ),
    ),
    order_by: t.Optional(
      t.UnionEnum(['mal_id', 'name', 'members_count', 'created'], {
        description: 'Club Search Query OrderBy',
        default: undefined,
      }),
    ),
    sort: t.Optional(
      t.UnionEnum(['desc', 'asc'], {
        description: 'Search query sort direction',
        default: undefined,
      }),
    ),
    letter: t.Optional(t.String()),
  }),
} as const

export type ClubsModel = { [k in keyof typeof ClubsModel]: UnwrapSchema<(typeof ClubsModel)[k]> }
