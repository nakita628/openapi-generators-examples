import { Elysia, t } from 'elysia'
import {
  ClubSchema,
  ClubMemberSchema,
  ClubRelationsSchema,
  ClubStaffSchema,
  ClubsSearchSchema,
  CommonImagesSchema,
  MalUrlSchema,
  PaginationSchema,
  UserImagesSchema,
} from '../../components/schemas'
import { ClubsModel } from './model'

export const clubs = new Elysia()
  .model({
    Club: ClubSchema,
    ClubMember: ClubMemberSchema,
    ClubRelations: ClubRelationsSchema,
    ClubStaff: ClubStaffSchema,
    ClubsSearch: ClubsSearchSchema,
    CommonImages: CommonImagesSchema,
    MalUrl: MalUrlSchema,
    Pagination: PaginationSchema,
    UserImages: UserImagesSchema,
  })
  .get('/clubs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClubsModel.getClubsByIdParams,
    response: { 200: ClubsModel.getClubsByIdResponse200, 400: t.Void() },
    detail: { tags: ['clubs'], operationId: 'getClubsById' },
  })
  .get('/clubs/:id/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClubsModel.getClubMembersParams,
    query: ClubsModel.getClubMembersQuery,
    response: { 200: ClubsModel.getClubMembersResponse200, 400: t.Void() },
    detail: { tags: ['clubs'], operationId: 'getClubMembers' },
  })
  .get('/clubs/:id/staff', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClubsModel.getClubStaffParams,
    response: { 200: 'ClubStaff', 400: t.Void() },
    detail: { tags: ['clubs'], operationId: 'getClubStaff' },
  })
  .get('/clubs/:id/relations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClubsModel.getClubRelationsParams,
    response: { 200: 'ClubRelations', 400: t.Void() },
    detail: { tags: ['clubs'], operationId: 'getClubRelations' },
  })
  .get('/clubs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClubsModel.getClubsSearchQuery,
    response: { 200: 'ClubsSearch', 400: t.Void() },
    detail: { tags: ['clubs'], operationId: 'getClubsSearch' },
  })
