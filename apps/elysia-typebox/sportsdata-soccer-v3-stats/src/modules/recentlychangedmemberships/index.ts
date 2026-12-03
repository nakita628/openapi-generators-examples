import { Elysia } from 'elysia'
import { MembershipSchema } from '../../components/schemas'
import { RecentlychangedmembershipsModel } from './model'

export const recentlychangedmemberships = new Elysia()
  .model({ Membership: MembershipSchema })
  .get('/:format/RecentlyChangedMemberships/:days', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecentlychangedmembershipsModel.MembershipsRecentlyChangedParams,
    response: { 200: RecentlychangedmembershipsModel.MembershipsRecentlyChangedResponse200 },
    detail: {
      tags: [],
      summary: 'Memberships (Recently Changed)',
      operationId: 'MembershipsRecentlyChanged',
    },
  })
