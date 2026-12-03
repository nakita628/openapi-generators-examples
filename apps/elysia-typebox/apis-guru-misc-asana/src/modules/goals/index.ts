import { Elysia } from 'elysia'
import {
  AsanaResourceSchema,
  EmptyResponseSchema,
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
  GoalResponseSchema,
  LikeSchema,
  ProjectCompactSchema,
  StatusUpdateCompactSchema,
  TaskAddFollowersRequestSchema,
  TeamCompactSchema,
  TimePeriodCompactSchema,
  UserCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { GoalsModel } from './model'

export const goals = new Elysia()
  .model({
    AsanaResource: AsanaResourceSchema,
    EmptyResponse: EmptyResponseSchema,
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
    GoalResponse: GoalResponseSchema,
    Like: LikeSchema,
    ProjectCompact: ProjectCompactSchema,
    StatusUpdateCompact: StatusUpdateCompactSchema,
    TaskAddFollowersRequest: TaskAddFollowersRequestSchema,
    TeamCompact: TeamCompactSchema,
    TimePeriodCompact: TimePeriodCompactSchema,
    UserCompact: UserCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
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
      description: 'Returns compact goal records.',
      operationId: 'getGoals',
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
      description: 'Returns the complete goal record for a single goal.',
      operationId: 'getGoal',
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
      description: 'Returns a compact representation of all of the parent goals of a goal.',
      operationId: 'getParentGoalsForGoal',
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
    },
  })
