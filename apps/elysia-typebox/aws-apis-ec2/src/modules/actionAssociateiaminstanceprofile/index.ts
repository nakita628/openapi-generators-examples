import { Elysia, t } from 'elysia'
import { StringSchema } from '../../components/schemas'
import { ActionAssociateiaminstanceprofileModel } from './model'

export const actionAssociateiaminstanceprofile = new Elysia()
  .model({ String: StringSchema })
  .get('/#Action=AssociateIamInstanceProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociateiaminstanceprofileModel.GET_AssociateIamInstanceProfileQuery,
    headers: ActionAssociateiaminstanceprofileModel.GET_AssociateIamInstanceProfileHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Associates an IAM instance profile with a running or stopped instance. You cannot associate more than one IAM instance profile with an instance.',
      operationId: 'GET_AssociateIamInstanceProfile',
    },
  })
  .post('/#Action=AssociateIamInstanceProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociateiaminstanceprofileModel.POST_AssociateIamInstanceProfileQuery,
    headers: ActionAssociateiaminstanceprofileModel.POST_AssociateIamInstanceProfileHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Associates an IAM instance profile with a running or stopped instance. You cannot associate more than one IAM instance profile with an instance.',
      operationId: 'POST_AssociateIamInstanceProfile',
    },
  })
