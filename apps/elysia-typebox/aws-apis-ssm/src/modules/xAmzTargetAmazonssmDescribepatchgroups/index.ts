import { Elysia } from 'elysia'
import {
  BaselineDescriptionSchema,
  BaselineIdSchema,
  BaselineNameSchema,
  DefaultBaselineSchema,
  DescribePatchGroupsRequestSchema,
  DescribePatchGroupsResultSchema,
  InternalServerErrorSchema,
  NextTokenSchema,
  OperatingSystemSchema,
  PatchBaselineIdentitySchema,
  PatchBaselineMaxResultsSchema,
  PatchGroupSchema,
  PatchGroupPatchBaselineMappingSchema,
  PatchGroupPatchBaselineMappingListSchema,
  PatchOrchestratorFilterSchema,
  PatchOrchestratorFilterKeySchema,
  PatchOrchestratorFilterListSchema,
  PatchOrchestratorFilterValueSchema,
  PatchOrchestratorFilterValuesSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDescribepatchgroupsModel } from './model'

export const xAmzTargetAmazonssmDescribepatchgroups = new Elysia()
  .model({
    BaselineDescription: BaselineDescriptionSchema,
    BaselineId: BaselineIdSchema,
    BaselineName: BaselineNameSchema,
    DefaultBaseline: DefaultBaselineSchema,
    DescribePatchGroupsRequest: DescribePatchGroupsRequestSchema,
    DescribePatchGroupsResult: DescribePatchGroupsResultSchema,
    InternalServerError: InternalServerErrorSchema,
    NextToken: NextTokenSchema,
    OperatingSystem: OperatingSystemSchema,
    PatchBaselineIdentity: PatchBaselineIdentitySchema,
    PatchBaselineMaxResults: PatchBaselineMaxResultsSchema,
    PatchGroup: PatchGroupSchema,
    PatchGroupPatchBaselineMapping: PatchGroupPatchBaselineMappingSchema,
    PatchGroupPatchBaselineMappingList: PatchGroupPatchBaselineMappingListSchema,
    PatchOrchestratorFilter: PatchOrchestratorFilterSchema,
    PatchOrchestratorFilterKey: PatchOrchestratorFilterKeySchema,
    PatchOrchestratorFilterList: PatchOrchestratorFilterListSchema,
    PatchOrchestratorFilterValue: PatchOrchestratorFilterValueSchema,
    PatchOrchestratorFilterValues: PatchOrchestratorFilterValuesSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DescribePatchGroups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonssmDescribepatchgroupsModel.DescribePatchGroupsQuery,
    headers: XAmzTargetAmazonssmDescribepatchgroupsModel.DescribePatchGroupsHeaders,
    body: 'DescribePatchGroupsRequest',
    response: { 200: 'DescribePatchGroupsResult', 480: 'InternalServerError' },
    detail: {
      tags: [],
      description: 'Lists all patch groups that have been registered with patch baselines.',
      operationId: 'DescribePatchGroups',
    },
  })
