import { Elysia, t } from 'elysia'
import { StringSchema } from '../../components/schemas'
import { ActionReplaceiaminstanceprofileassociationModel } from './model'

export const actionReplaceiaminstanceprofileassociation = new Elysia()
  .model({ String: StringSchema })
  .get('/#Action=ReplaceIamInstanceProfileAssociation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionReplaceiaminstanceprofileassociationModel.GET_ReplaceIamInstanceProfileAssociationQuery,
    headers:
      ActionReplaceiaminstanceprofileassociationModel.GET_ReplaceIamInstanceProfileAssociationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Replaces an IAM instance profile for the specified running instance. You can use this action to change the IAM instance profile that's associated with an instance without having to disassociate the existing IAM instance profile first.</p> <p>Use <a>DescribeIamInstanceProfileAssociations</a> to get the association ID.</p>",
      operationId: 'GET_ReplaceIamInstanceProfileAssociation',
    },
  })
  .post('/#Action=ReplaceIamInstanceProfileAssociation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionReplaceiaminstanceprofileassociationModel.POST_ReplaceIamInstanceProfileAssociationQuery,
    headers:
      ActionReplaceiaminstanceprofileassociationModel.POST_ReplaceIamInstanceProfileAssociationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Replaces an IAM instance profile for the specified running instance. You can use this action to change the IAM instance profile that's associated with an instance without having to disassociate the existing IAM instance profile first.</p> <p>Use <a>DescribeIamInstanceProfileAssociations</a> to get the association ID.</p>",
      operationId: 'POST_ReplaceIamInstanceProfileAssociation',
    },
  })
