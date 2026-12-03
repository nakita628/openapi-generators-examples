import { Elysia } from 'elysia'
import {
  ArnSchema,
  Boolean2Schema,
  EnablementTypeSchema,
  EnablementTypeFilterSchema,
  ListSkillsRequestSchema,
  ListSkillsResponseSchema,
  NextTokenSchema,
  SkillIdSchema,
  SkillListMaxResultsSchema,
  SkillNameSchema,
  SkillSummarySchema,
  SkillSummaryListSchema,
  SkillTypeSchema,
  SkillTypeFilterSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessListskillsModel } from './model'

export const xAmzTargetAlexaforbusinessListskills = new Elysia()
  .model({
    Arn: ArnSchema,
    Boolean2: Boolean2Schema,
    EnablementType: EnablementTypeSchema,
    EnablementTypeFilter: EnablementTypeFilterSchema,
    ListSkillsRequest: ListSkillsRequestSchema,
    ListSkillsResponse: ListSkillsResponseSchema,
    NextToken: NextTokenSchema,
    SkillId: SkillIdSchema,
    SkillListMaxResults: SkillListMaxResultsSchema,
    SkillName: SkillNameSchema,
    SkillSummary: SkillSummarySchema,
    SkillSummaryList: SkillSummaryListSchema,
    SkillType: SkillTypeSchema,
    SkillTypeFilter: SkillTypeFilterSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.ListSkills', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAlexaforbusinessListskillsModel.ListSkillsQuery,
    headers: XAmzTargetAlexaforbusinessListskillsModel.ListSkillsHeaders,
    body: 'ListSkillsRequest',
    response: { 200: 'ListSkillsResponse' },
    detail: {
      tags: [],
      description: 'Lists all enabled skills in a specific skill group.',
      operationId: 'ListSkills',
    },
  })
