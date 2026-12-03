import { Elysia } from 'elysia'
import { MembershipSchema } from '../../components/schemas'
import { HistoricalmembershipsModel } from './model'

export const historicalmemberships = new Elysia()
  .model({ Membership: MembershipSchema })
  .get('/:format/HistoricalMemberships', ({ params }) => { throw new Error('Not implemented') }, {
    params: HistoricalmembershipsModel.MembershipsHistoricalParams,
    response: { 200: HistoricalmembershipsModel.MembershipsHistoricalResponse200 },
    detail: {
      tags: [],
      summary: 'Memberships (Historical)',
      description: 'Memberships (Historical)',
      operationId: 'MembershipsHistorical',
    },
  })
