import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribereservedinstancesmodificationsModel } from './model'

export const actionDescribereservedinstancesmodifications = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeReservedInstancesModifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribereservedinstancesmodificationsModel.GET_DescribeReservedInstancesModificationsQuery,
    headers:
      ActionDescribereservedinstancesmodificationsModel.GET_DescribeReservedInstancesModificationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the modifications made to your Reserved Instances. If no parameter is specified, information about all your Reserved Instances modification requests is returned. If a modification ID is specified, only information about the specific modification is returned.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-modifying.html">Modifying Reserved Instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_DescribeReservedInstancesModifications',
    },
  })
  .post('/#Action=DescribeReservedInstancesModifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribereservedinstancesmodificationsModel.POST_DescribeReservedInstancesModificationsQuery,
    headers:
      ActionDescribereservedinstancesmodificationsModel.POST_DescribeReservedInstancesModificationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the modifications made to your Reserved Instances. If no parameter is specified, information about all your Reserved Instances modification requests is returned. If a modification ID is specified, only information about the specific modification is returned.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-modifying.html">Modifying Reserved Instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_DescribeReservedInstancesModifications',
    },
  })
