import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeplacementgroupsModel } from './model'

export const actionDescribeplacementgroups = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribePlacementGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeplacementgroupsModel.GET_DescribePlacementGroupsQuery,
    headers: ActionDescribeplacementgroupsModel.GET_DescribePlacementGroupsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified placement groups or all of your placement groups. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'GET_DescribePlacementGroups',
    },
  })
  .post('/#Action=DescribePlacementGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeplacementgroupsModel.POST_DescribePlacementGroupsQuery,
    headers: ActionDescribeplacementgroupsModel.POST_DescribePlacementGroupsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified placement groups or all of your placement groups. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'POST_DescribePlacementGroups',
    },
  })
