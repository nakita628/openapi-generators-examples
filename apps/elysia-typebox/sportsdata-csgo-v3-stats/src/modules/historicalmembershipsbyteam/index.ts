import { Elysia } from 'elysia'
import { MembershipSchema } from '../../components/schemas'
import { HistoricalmembershipsbyteamModel } from './model'

export const historicalmembershipsbyteam = new Elysia()
  .model({ Membership: MembershipSchema })
  .get('/:format/HistoricalMembershipsByTeam/:teamid', ({ params }) => { throw new Error('Not implemented') }, {
    params: HistoricalmembershipsbyteamModel.MembershipsByTeamHistoricalParams,
    response: { 200: HistoricalmembershipsbyteamModel.MembershipsByTeamHistoricalResponse200 },
    detail: {
      tags: [],
      summary: 'Memberships by Team (Historical)',
      description: 'Memberships by Team (Historical)',
      operationId: 'MembershipsByTeamHistorical',
    },
  })
