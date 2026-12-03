import { Elysia } from 'elysia'
import { MembershipSchema } from '../../components/schemas'
import { HistoricalmembershipsbycompetitionModel } from './model'

export const historicalmembershipsbycompetition = new Elysia()
  .model({ Membership: MembershipSchema })
  .get('/:format/HistoricalMembershipsByCompetition/:competition', ({ params }) => { throw new Error('Not implemented') }, {
    params: HistoricalmembershipsbycompetitionModel.MembershipsByCompetitionHistoricalParams,
    response: {
      200: HistoricalmembershipsbycompetitionModel.MembershipsByCompetitionHistoricalResponse200,
    },
    detail: {
      tags: [],
      summary: 'Memberships by Competition (Historical)',
      operationId: 'MembershipsByCompetitionHistorical',
    },
  })
