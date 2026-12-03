import { Elysia } from 'elysia'
import {
  ArnSchema,
  FilterSchema,
  FilterKeySchema,
  FilterListSchema,
  FilterValueSchema,
  FilterValueListSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SearchSkillGroupsRequestSchema,
  SearchSkillGroupsResponseSchema,
  SkillGroupDataSchema,
  SkillGroupDataListSchema,
  SkillGroupDescriptionSchema,
  SkillGroupNameSchema,
  SortSchema,
  SortKeySchema,
  SortListSchema,
  SortValueSchema,
  TotalCountSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessSearchskillgroupsModel } from './model'

export const xAmzTargetAlexaforbusinessSearchskillgroups = new Elysia()
  .model({
    Arn: ArnSchema,
    Filter: FilterSchema,
    FilterKey: FilterKeySchema,
    FilterList: FilterListSchema,
    FilterValue: FilterValueSchema,
    FilterValueList: FilterValueListSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SearchSkillGroupsRequest: SearchSkillGroupsRequestSchema,
    SearchSkillGroupsResponse: SearchSkillGroupsResponseSchema,
    SkillGroupData: SkillGroupDataSchema,
    SkillGroupDataList: SkillGroupDataListSchema,
    SkillGroupDescription: SkillGroupDescriptionSchema,
    SkillGroupName: SkillGroupNameSchema,
    Sort: SortSchema,
    SortKey: SortKeySchema,
    SortList: SortListSchema,
    SortValue: SortValueSchema,
    TotalCount: TotalCountSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.SearchSkillGroups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAlexaforbusinessSearchskillgroupsModel.SearchSkillGroupsQuery,
    headers: XAmzTargetAlexaforbusinessSearchskillgroupsModel.SearchSkillGroupsHeaders,
    body: 'SearchSkillGroupsRequest',
    response: { 200: 'SearchSkillGroupsResponse' },
    detail: {
      tags: [],
      description:
        'Searches skill groups and lists the ones that meet a set of filter and sort criteria.',
      operationId: 'SearchSkillGroups',
    },
  })
