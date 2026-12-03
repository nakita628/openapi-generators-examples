import { Elysia } from 'elysia'
import {
  CheckGroupMembershipParametersSchema,
  CheckGroupMembershipResultSchema,
  ErrorMessageSchema,
  GraphErrorSchema,
  OdataErrorSchema,
} from '../../components/schemas'
import { IsmemberofModel } from './model'

export const ismemberof = new Elysia()
  .model({
    CheckGroupMembershipParameters: CheckGroupMembershipParametersSchema,
    CheckGroupMembershipResult: CheckGroupMembershipResultSchema,
    ErrorMessage: ErrorMessageSchema,
    GraphError: GraphErrorSchema,
    OdataError: OdataErrorSchema,
  })
  .post('/:tenantID/isMemberOf', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: IsmemberofModel.Groups_IsMemberOfParams,
    query: IsmemberofModel.Groups_IsMemberOfQuery,
    body: 'CheckGroupMembershipParameters',
    response: { 200: 'CheckGroupMembershipResult', default: 'GraphError' },
    detail: {
      tags: ['Group'],
      description:
        'Checks whether the specified user, group, contact, or service principal is a direct or transitive member of the specified group.',
      operationId: 'Groups_IsMemberOf',
    },
  })
