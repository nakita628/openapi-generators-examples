import { Elysia, t } from 'elysia'
import { ActionDisassociateiaminstanceprofileModel } from './model'

export const actionDisassociateiaminstanceprofile = new Elysia()
  .get('/#Action=DisassociateIamInstanceProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociateiaminstanceprofileModel.GET_DisassociateIamInstanceProfileQuery,
    headers: ActionDisassociateiaminstanceprofileModel.GET_DisassociateIamInstanceProfileHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disassociates an IAM instance profile from a running or stopped instance.</p> <p>Use <a>DescribeIamInstanceProfileAssociations</a> to get the association ID.</p>',
      operationId: 'GET_DisassociateIamInstanceProfile',
    },
  })
  .post('/#Action=DisassociateIamInstanceProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociateiaminstanceprofileModel.POST_DisassociateIamInstanceProfileQuery,
    headers: ActionDisassociateiaminstanceprofileModel.POST_DisassociateIamInstanceProfileHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disassociates an IAM instance profile from a running or stopped instance.</p> <p>Use <a>DescribeIamInstanceProfileAssociations</a> to get the association ID.</p>',
      operationId: 'POST_DisassociateIamInstanceProfile',
    },
  })
