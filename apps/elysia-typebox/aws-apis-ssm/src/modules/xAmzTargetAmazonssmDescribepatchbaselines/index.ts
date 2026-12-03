import { Elysia } from 'elysia'
import {
  BaselineDescriptionSchema,
  BaselineIdSchema,
  BaselineNameSchema,
  DefaultBaselineSchema,
  DescribePatchBaselinesRequestSchema,
  DescribePatchBaselinesResultSchema,
  InternalServerErrorSchema,
  NextTokenSchema,
  OperatingSystemSchema,
  PatchBaselineIdentitySchema,
  PatchBaselineIdentityListSchema,
  PatchBaselineMaxResultsSchema,
  PatchOrchestratorFilterSchema,
  PatchOrchestratorFilterKeySchema,
  PatchOrchestratorFilterListSchema,
  PatchOrchestratorFilterValueSchema,
  PatchOrchestratorFilterValuesSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDescribepatchbaselinesModel } from './model'

export const xAmzTargetAmazonssmDescribepatchbaselines = new Elysia()
  .model({
    BaselineDescription: BaselineDescriptionSchema,
    BaselineId: BaselineIdSchema,
    BaselineName: BaselineNameSchema,
    DefaultBaseline: DefaultBaselineSchema,
    DescribePatchBaselinesRequest: DescribePatchBaselinesRequestSchema,
    DescribePatchBaselinesResult: DescribePatchBaselinesResultSchema,
    InternalServerError: InternalServerErrorSchema,
    NextToken: NextTokenSchema,
    OperatingSystem: OperatingSystemSchema,
    PatchBaselineIdentity: PatchBaselineIdentitySchema,
    PatchBaselineIdentityList: PatchBaselineIdentityListSchema,
    PatchBaselineMaxResults: PatchBaselineMaxResultsSchema,
    PatchOrchestratorFilter: PatchOrchestratorFilterSchema,
    PatchOrchestratorFilterKey: PatchOrchestratorFilterKeySchema,
    PatchOrchestratorFilterList: PatchOrchestratorFilterListSchema,
    PatchOrchestratorFilterValue: PatchOrchestratorFilterValueSchema,
    PatchOrchestratorFilterValues: PatchOrchestratorFilterValuesSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DescribePatchBaselines', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonssmDescribepatchbaselinesModel.DescribePatchBaselinesQuery,
    headers: XAmzTargetAmazonssmDescribepatchbaselinesModel.DescribePatchBaselinesHeaders,
    body: 'DescribePatchBaselinesRequest',
    response: { 200: 'DescribePatchBaselinesResult', 480: 'InternalServerError' },
    detail: {
      tags: [],
      description: 'Lists the patch baselines in your Amazon Web Services account.',
      operationId: 'DescribePatchBaselines',
    },
  })
