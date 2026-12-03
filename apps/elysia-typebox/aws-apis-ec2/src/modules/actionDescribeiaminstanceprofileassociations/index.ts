import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeiaminstanceprofileassociationsModel } from './model'

export const actionDescribeiaminstanceprofileassociations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeIamInstanceProfileAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeiaminstanceprofileassociationsModel.GET_DescribeIamInstanceProfileAssociationsQuery,
    headers:
      ActionDescribeiaminstanceprofileassociationsModel.GET_DescribeIamInstanceProfileAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes your IAM instance profile associations.',
      operationId: 'GET_DescribeIamInstanceProfileAssociations',
    },
  })
  .post('/#Action=DescribeIamInstanceProfileAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeiaminstanceprofileassociationsModel.POST_DescribeIamInstanceProfileAssociationsQuery,
    headers:
      ActionDescribeiaminstanceprofileassociationsModel.POST_DescribeIamInstanceProfileAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes your IAM instance profile associations.',
      operationId: 'POST_DescribeIamInstanceProfileAssociations',
    },
  })
