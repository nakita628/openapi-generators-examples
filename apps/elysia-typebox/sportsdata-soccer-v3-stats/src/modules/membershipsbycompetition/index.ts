import { Elysia } from 'elysia'
import { MembershipSchema } from '../../components/schemas'
import { MembershipsbycompetitionModel } from './model'

export const membershipsbycompetition = new Elysia()
  .model({ Membership: MembershipSchema })
  .get('/:format/MembershipsByCompetition/:competition', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembershipsbycompetitionModel.MembershipsByCompetitionActiveParams,
    response: { 200: MembershipsbycompetitionModel.MembershipsByCompetitionActiveResponse200 },
    detail: {
      tags: [],
      summary: 'Memberships by Competition (Active)',
      operationId: 'MembershipsByCompetitionActive',
    },
  })
