import { Elysia } from 'elysia'
import { MembershipSchema } from '../../components/schemas'
import { MembershipsbyteamModel } from './model'

export const membershipsbyteam = new Elysia()
  .model({ Membership: MembershipSchema })
  .get('/:format/MembershipsByTeam/:teamid', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembershipsbyteamModel.MembershipsByTeamActiveParams,
    response: { 200: MembershipsbyteamModel.MembershipsByTeamActiveResponse200 },
    detail: {
      tags: [],
      summary: 'Memberships by Team (Active)',
      description: 'Memberships by Team (Active)',
      operationId: 'MembershipsByTeamActive',
    },
  })
