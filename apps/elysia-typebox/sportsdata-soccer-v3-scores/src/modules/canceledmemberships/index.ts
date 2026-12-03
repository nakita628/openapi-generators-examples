import { Elysia } from 'elysia'
import { CanceledMembershipSchema } from '../../components/schemas'
import { CanceledmembershipsModel } from './model'

export const canceledmemberships = new Elysia()
  .model({ CanceledMembership: CanceledMembershipSchema })
  .get('/:format/CanceledMemberships', ({ params }) => { throw new Error('Not implemented') }, {
    params: CanceledmembershipsModel.CanceledMembershipsParams,
    response: { 200: 'CanceledMembership' },
    detail: { tags: [], summary: 'Canceled Memberships', operationId: 'CanceledMemberships' },
  })
