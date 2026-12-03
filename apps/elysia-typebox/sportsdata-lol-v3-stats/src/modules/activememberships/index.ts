import { Elysia } from 'elysia'
import { MembershipSchema } from '../../components/schemas'
import { ActivemembershipsModel } from './model'

export const activememberships = new Elysia()
  .model({ Membership: MembershipSchema })
  .get('/:format/ActiveMemberships', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActivemembershipsModel.MembershipsActiveParams,
    response: { 200: ActivemembershipsModel.MembershipsActiveResponse200 },
    detail: {
      tags: [],
      summary: 'Memberships (Active)',
      description: 'Memberships (Active)',
      operationId: 'MembershipsActive',
    },
  })
