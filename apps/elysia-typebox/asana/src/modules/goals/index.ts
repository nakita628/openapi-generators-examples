import { Elysia } from 'elysia'
import {
  AddCustomFieldSettingRequestSchema,
  AsanaNamedResourceSchema,
  CustomFieldBaseSchema,
  CustomFieldCompactSchema,
  CustomFieldCreateRequestSchema,
  CustomFieldRequestSchema,
  CustomFieldResponseSchema,
  CustomFieldSettingCompactSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  GoalAddSupportingRelationshipRequestSchema,
  GoalBaseSchema,
  GoalCompactSchema,
  GoalMetricBaseSchema,
  GoalMetricCurrentValueRequestSchema,
  GoalRelationshipBaseSchema,
  GoalRelationshipCompactSchema,
  GoalRelationshipResponseSchema,
  GoalRemoveSupportingRelationshipRequestSchema,
  GoalRequestSchema,
  GoalRequestBaseSchema,
  GoalResponseSchema,
  GoalUpdateRequestSchema,
  LikeSchema,
  NextPageSchema,
  PreviewSchema,
  ProjectCompactSchema,
  ReactionSummaryItemCompactSchema,
  RemoveCustomFieldSettingRequestSchema,
  SectionCompactSchema,
  StatusUpdateCompactSchema,
  StoryBaseSchema,
  StoryCompactSchema,
  StoryResponseSchema,
  StoryResponseDatesSchema,
  TagCompactSchema,
  TaskAddFollowersRequestSchema,
  TaskCompactSchema,
  TeamCompactSchema,
  TimePeriodCompactSchema,
  UserCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { GoalsModel } from './model'

export const goals = new Elysia()
  .model({
    AddCustomFieldSettingRequest: AddCustomFieldSettingRequestSchema,
    AsanaNamedResource: AsanaNamedResourceSchema,
    CustomFieldBase: CustomFieldBaseSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    CustomFieldCreateRequest: CustomFieldCreateRequestSchema,
    CustomFieldRequest: CustomFieldRequestSchema,
    CustomFieldResponse: CustomFieldResponseSchema,
    CustomFieldSettingCompact: CustomFieldSettingCompactSchema,
    CustomFieldSettingResponse: CustomFieldSettingResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    GoalAddSupportingRelationshipRequest: GoalAddSupportingRelationshipRequestSchema,
    GoalBase: GoalBaseSchema,
    GoalCompact: GoalCompactSchema,
    GoalMetricBase: GoalMetricBaseSchema,
    GoalMetricCurrentValueRequest: GoalMetricCurrentValueRequestSchema,
    GoalRelationshipBase: GoalRelationshipBaseSchema,
    GoalRelationshipCompact: GoalRelationshipCompactSchema,
    GoalRelationshipResponse: GoalRelationshipResponseSchema,
    GoalRemoveSupportingRelationshipRequest: GoalRemoveSupportingRelationshipRequestSchema,
    GoalRequest: GoalRequestSchema,
    GoalRequestBase: GoalRequestBaseSchema,
    GoalResponse: GoalResponseSchema,
    GoalUpdateRequest: GoalUpdateRequestSchema,
    Like: LikeSchema,
    NextPage: NextPageSchema,
    Preview: PreviewSchema,
    ProjectCompact: ProjectCompactSchema,
    ReactionSummaryItemCompact: ReactionSummaryItemCompactSchema,
    RemoveCustomFieldSettingRequest: RemoveCustomFieldSettingRequestSchema,
    SectionCompact: SectionCompactSchema,
    StatusUpdateCompact: StatusUpdateCompactSchema,
    StoryBase: StoryBaseSchema,
    StoryCompact: StoryCompactSchema,
    StoryResponse: StoryResponseSchema,
    StoryResponseDates: StoryResponseDatesSchema,
    TagCompact: TagCompactSchema,
    TaskAddFollowersRequest: TaskAddFollowersRequestSchema,
    TaskCompact: TaskCompactSchema,
    TeamCompact: TeamCompactSchema,
    TimePeriodCompact: TimePeriodCompactSchema,
    UserCompact: UserCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .get('/goals/:goal_gid/custom_field_settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.getCustomFieldSettingsForGoalParams,
    query: GoalsModel.getCustomFieldSettingsForGoalQuery,
    response: {
      200: GoalsModel.getCustomFieldSettingsForGoalResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Custom field settings'],
      summary: "Get a goal's custom fields",
      description:
        '<b>Required scope: </b><code>goals:read</code>\n\nReturns a list of all of the custom fields settings on a goal, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.',
      operationId: 'getCustomFieldSettingsForGoal',
      security: [{ personalAccessToken: [] }, { oauth2: ['goals:read'] }],
    },
  })
  .post('/goals/:goal_gid/addSupportingRelationship', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.addSupportingRelationshipParams,
    query: GoalsModel.addSupportingRelationshipQuery,
    body: GoalsModel.addSupportingRelationshipBody,
    response: {
      200: GoalsModel.addSupportingRelationshipResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goal relationships'],
      summary: 'Add a supporting goal relationship',
      description:
        'Creates a goal relationship by adding a supporting resource to a given goal.\n\nReturns the newly created goal relationship record.',
      operationId: 'addSupportingRelationship',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/goals/:goal_gid/removeSupportingRelationship', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.removeSupportingRelationshipParams,
    query: GoalsModel.removeSupportingRelationshipQuery,
    body: GoalsModel.removeSupportingRelationshipBody,
    response: {
      200: GoalsModel.removeSupportingRelationshipResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goal relationships'],
      summary: 'Removes a supporting goal relationship',
      description: 'Removes a goal relationship for a given parent goal.',
      operationId: 'removeSupportingRelationship',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/goals/:goal_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.getGoalParams,
    query: GoalsModel.getGoalQuery,
    response: {
      200: GoalsModel.getGoalResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goals'],
      summary: 'Get a goal',
      description:
        '<b>Required scope: </b><code>goals:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>time_period</code></td>\n    <td><code>time_periods:read</code></td>\n  </tr>\n</table>\n\nReturns the complete goal record for a single goal.',
      operationId: 'getGoal',
      security: [{ personalAccessToken: [] }, { oauth2: ['goals:read'] }],
    },
  })
  .put('/goals/:goal_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.updateGoalParams,
    query: GoalsModel.updateGoalQuery,
    body: GoalsModel.updateGoalBody,
    response: {
      200: GoalsModel.updateGoalResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goals'],
      summary: 'Update a goal',
      description:
        'An existing goal can be updated by making a PUT request on the URL for\nthat goal. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated goal record.',
      operationId: 'updateGoal',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .delete('/goals/:goal_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.deleteGoalParams,
    query: GoalsModel.deleteGoalQuery,
    response: {
      200: GoalsModel.deleteGoalResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goals'],
      summary: 'Delete a goal',
      description:
        'A specific, existing goal can be deleted by making a DELETE request on the URL for that goal.\n\nReturns an empty data record.',
      operationId: 'deleteGoal',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/goals', ({ query }) => { throw new Error('Not implemented') }, {
    query: GoalsModel.getGoalsQuery,
    response: {
      200: GoalsModel.getGoalsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goals'],
      summary: 'Get goals',
      description:
        '<b>Required scope: </b><code>goals:read</code>\n\nReturns compact goal records.',
      operationId: 'getGoals',
      security: [{ personalAccessToken: [] }, { oauth2: ['goals:read'] }],
    },
  })
  .post('/goals', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: GoalsModel.createGoalQuery,
    body: GoalsModel.createGoalBody,
    response: {
      201: GoalsModel.createGoalResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goals'],
      summary: 'Create a goal',
      description:
        'Creates a new goal in a workspace or team.\n\nReturns the full record of the newly created goal.',
      operationId: 'createGoal',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/goals/:goal_gid/setMetric', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.createGoalMetricParams,
    query: GoalsModel.createGoalMetricQuery,
    body: GoalsModel.createGoalMetricBody,
    response: {
      200: GoalsModel.createGoalMetricResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goals'],
      summary: 'Create a goal metric',
      description:
        'Creates and adds a goal metric to a specified goal. Note that this replaces an existing goal metric if one already exists.',
      operationId: 'createGoalMetric',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/goals/:goal_gid/setMetricCurrentValue', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.updateGoalMetricParams,
    query: GoalsModel.updateGoalMetricQuery,
    body: GoalsModel.updateGoalMetricBody,
    response: {
      200: GoalsModel.updateGoalMetricResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goals'],
      summary: 'Update a goal metric',
      description:
        "Updates a goal's existing metric's `current_number_value` if one exists,\notherwise responds with a 400 status code.\n\nReturns the complete updated goal metric record.",
      operationId: 'updateGoalMetric',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/goals/:goal_gid/addFollowers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.addFollowersParams,
    query: GoalsModel.addFollowersQuery,
    body: GoalsModel.addFollowersBody,
    response: {
      200: GoalsModel.addFollowersResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goals'],
      summary: 'Add a collaborator to a goal',
      description:
        'Adds followers to a goal. Returns the goal the followers were added to.\nEach goal can be associated with zero or more followers in the system.\nRequests to add/remove followers, if successful, will return the complete updated goal record, described above.',
      operationId: 'addFollowers',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/goals/:goal_gid/removeFollowers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.removeFollowersParams,
    query: GoalsModel.removeFollowersQuery,
    body: GoalsModel.removeFollowersBody,
    response: {
      200: GoalsModel.removeFollowersResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goals'],
      summary: 'Remove a collaborator from a goal',
      description:
        'Removes followers from a goal. Returns the goal the followers were removed from.\nEach goal can be associated with zero or more followers in the system.\nRequests to add/remove followers, if successful, will return the complete updated goal record, described above.',
      operationId: 'removeFollowers',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/goals/:goal_gid/parentGoals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.getParentGoalsForGoalParams,
    query: GoalsModel.getParentGoalsForGoalQuery,
    response: {
      200: GoalsModel.getParentGoalsForGoalResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goals'],
      summary: 'Get parent goals from a goal',
      description:
        '<b>Required scope: </b><code>goals:read</code>\n\nReturns a compact representation of all of the parent goals of a goal.',
      operationId: 'getParentGoalsForGoal',
      security: [{ personalAccessToken: [] }, { oauth2: ['goals:read'] }],
    },
  })
  .post('/goals/:goal_gid/addCustomFieldSetting', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.addCustomFieldSettingForGoalParams,
    query: GoalsModel.addCustomFieldSettingForGoalQuery,
    body: GoalsModel.addCustomFieldSettingForGoalBody,
    response: {
      200: GoalsModel.addCustomFieldSettingForGoalResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goals'],
      summary: 'Add a custom field to a goal',
      description:
        '<b>Required scope: </b><code>goals:write</code>\n\nCustom fields are associated with goals by way of custom field settings.  This method creates a setting for the goal.',
      operationId: 'addCustomFieldSettingForGoal',
      security: [{ personalAccessToken: [] }, { oauth2: ['goals:write'] }],
    },
  })
  .post('/goals/:goal_gid/removeCustomFieldSetting', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.removeCustomFieldSettingForGoalParams,
    query: GoalsModel.removeCustomFieldSettingForGoalQuery,
    body: GoalsModel.removeCustomFieldSettingForGoalBody,
    response: {
      200: GoalsModel.removeCustomFieldSettingForGoalResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goals'],
      summary: 'Remove a custom field from a goal',
      description:
        '<b>Required scope: </b><code>goals:write</code>\n\nRemoves a custom field setting from a goal.',
      operationId: 'removeCustomFieldSettingForGoal',
      security: [{ personalAccessToken: [] }, { oauth2: ['goals:write'] }],
    },
  })
  .get('/goals/:goal_gid/stories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.getStoriesForGoalParams,
    query: GoalsModel.getStoriesForGoalQuery,
    response: {
      200: GoalsModel.getStoriesForGoalResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Stories'],
      summary: 'Get stories from a goal',
      description:
        '<b>Required scope: </b><code>stories:read</code>\n\nReturns the compact records for all stories on the goal.',
      operationId: 'getStoriesForGoal',
      security: [{ personalAccessToken: [] }, { oauth2: ['stories:read'] }],
    },
  })
  .post('/goals/:goal_gid/stories', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GoalsModel.createStoryForGoalParams,
    query: GoalsModel.createStoryForGoalQuery,
    body: GoalsModel.createStoryForGoalBody,
    response: {
      201: GoalsModel.createStoryForGoalResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Stories'],
      summary: 'Create a story on a goal',
      description:
        '<b>Required scope: </b><code>stories:write</code>\n\nAdds a story to a goal. This endpoint currently only allows for comment\nstories to be created. The comment will be authored by the currently\nauthenticated user, and timestamped when the server receives the request.\n\nReturns the full record for the new story added to the goal.',
      operationId: 'createStoryForGoal',
      security: [{ personalAccessToken: [] }, { oauth2: ['stories:write'] }],
    },
  })
