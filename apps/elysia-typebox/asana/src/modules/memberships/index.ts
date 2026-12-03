import { Elysia } from 'elysia'
import {
  CreateMembershipRequestSchema,
  CustomFieldCompactSchema,
  CustomFieldMembershipCompactSchema,
  CustomTypeCompactSchema,
  CustomTypeMembershipCompactSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  GoalCompactSchema,
  GoalMembershipBaseSchema,
  GoalMembershipCompactSchema,
  GoalMembershipResponseSchema,
  MemberCompactSchema,
  MembershipCompactSchema,
  MembershipRequestSchema,
  MembershipResponseSchema,
  NextPageSchema,
  PortfolioCompactSchema,
  PortfolioMembershipCompactSchema,
  PortfolioMembershipCompactResponseSchema,
  ProjectCompactSchema,
  ProjectMembershipCompactSchema,
  ProjectMembershipCompactResponseSchema,
  RecordItemCompactSchema,
  RecordMembershipCompactSchema,
  TableCompactSchema,
  TableMembershipCompactSchema,
  UserCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { MembershipsModel } from './model'

export const memberships = new Elysia()
  .model({
    CreateMembershipRequest: CreateMembershipRequestSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    CustomFieldMembershipCompact: CustomFieldMembershipCompactSchema,
    CustomTypeCompact: CustomTypeCompactSchema,
    CustomTypeMembershipCompact: CustomTypeMembershipCompactSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    GoalCompact: GoalCompactSchema,
    GoalMembershipBase: GoalMembershipBaseSchema,
    GoalMembershipCompact: GoalMembershipCompactSchema,
    GoalMembershipResponse: GoalMembershipResponseSchema,
    MemberCompact: MemberCompactSchema,
    MembershipCompact: MembershipCompactSchema,
    MembershipRequest: MembershipRequestSchema,
    MembershipResponse: MembershipResponseSchema,
    NextPage: NextPageSchema,
    PortfolioCompact: PortfolioCompactSchema,
    PortfolioMembershipCompact: PortfolioMembershipCompactSchema,
    PortfolioMembershipCompactResponse: PortfolioMembershipCompactResponseSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectMembershipCompact: ProjectMembershipCompactSchema,
    ProjectMembershipCompactResponse: ProjectMembershipCompactResponseSchema,
    RecordItemCompact: RecordItemCompactSchema,
    RecordMembershipCompact: RecordMembershipCompactSchema,
    TableCompact: TableCompactSchema,
    TableMembershipCompact: TableMembershipCompactSchema,
    UserCompact: UserCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .get('/memberships', ({ query }) => { throw new Error('Not implemented') }, {
    query: MembershipsModel.getMembershipsQuery,
    response: {
      200: MembershipsModel.getMembershipsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Memberships'],
      summary: 'Get multiple memberships',
      description:
        'Returns compact `goal_membership`, `project_membership`, `portfolio_membership`, `custom_type_membership`, `custom_field_membership`, `table_membership`, or `record_membership` records. The possible types for `parent` in this request are `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record`. An additional member (user GID or team GID) can be passed in to filter to a specific membership.\n\nAlternatively, when `parent` is absent, you can use the `member` and `resource_subtype` parameters together to fetch all memberships of a specific type for a given member. For example, passing `member` as a team GID and `resource_subtype` as `project_membership` will return all project memberships for that team.',
      operationId: 'getMemberships',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/memberships', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MembershipsModel.createMembershipQuery,
    body: MembershipsModel.createMembershipBody,
    response: {
      201: MembershipsModel.createMembershipResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Memberships'],
      summary: 'Create a membership',
      description:
        'Creates a new membership in a `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record`, where members can be Teams or Users.\n\nReturns the full record of the newly created membership.',
      operationId: 'createMembership',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/memberships/:membership_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembershipsModel.getMembershipParams,
    query: MembershipsModel.getMembershipQuery,
    response: {
      200: MembershipsModel.getMembershipResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Memberships'],
      summary: 'Get a membership',
      description:
        'Returns a `project_membership`, `goal_membership`, `portfolio_membership`, `custom_type_membership`, `custom_field_membership`, `table_membership`, or `record_membership` record for a membership id.',
      operationId: 'getMembership',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .put('/memberships/:membership_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembershipsModel.updateMembershipParams,
    query: MembershipsModel.updateMembershipQuery,
    body: MembershipsModel.updateMembershipBody,
    response: {
      200: MembershipsModel.updateMembershipResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Memberships'],
      summary: 'Update a membership',
      description:
        'An existing membership can be updated by making a `PUT` request on the membership. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged. Memberships on `goals`, `projects`, `portfolios`, `custom_types`, `custom_fields`, `tables`, and `records` can be updated.\nReturns the full record of the updated membership.',
      operationId: 'updateMembership',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .delete('/memberships/:membership_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembershipsModel.deleteMembershipParams,
    query: MembershipsModel.deleteMembershipQuery,
    response: {
      200: MembershipsModel.deleteMembershipResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Memberships'],
      summary: 'Delete a membership',
      description:
        'A specific, existing membership for a `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record` can be deleted by making a `DELETE` request\non the URL for that membership.\n\nReturns an empty data record.',
      operationId: 'deleteMembership',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
