import { Elysia } from 'elysia'
import {
  AsanaResourceSchema,
  ErrorSchema,
  ErrorResponseSchema,
  GoalCompactSchema,
  GoalRelationshipBaseSchema,
  GoalRelationshipCompactSchema,
  GoalRelationshipRequestSchema,
  GoalRelationshipResponseSchema,
  ProjectCompactSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { GoalRelationshipsModel } from './model'

export const goalRelationships = new Elysia()
  .model({
    AsanaResource: AsanaResourceSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    GoalCompact: GoalCompactSchema,
    GoalRelationshipBase: GoalRelationshipBaseSchema,
    GoalRelationshipCompact: GoalRelationshipCompactSchema,
    GoalRelationshipRequest: GoalRelationshipRequestSchema,
    GoalRelationshipResponse: GoalRelationshipResponseSchema,
    ProjectCompact: ProjectCompactSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/goal_relationships', ({ query }) => { throw new Error('Not implemented') }, {
    query: GoalRelationshipsModel.getGoalRelationshipsQuery,
    response: {
      200: GoalRelationshipsModel.getGoalRelationshipsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goal relationships'],
      summary: 'Get goal relationships',
      description: 'Returns compact goal relationship records.',
      operationId: 'getGoalRelationships',
    },
  })
  .get('/goal_relationships/:goal_relationship_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GoalRelationshipsModel.getGoalRelationshipParams,
    query: GoalRelationshipsModel.getGoalRelationshipQuery,
    response: {
      200: GoalRelationshipsModel.getGoalRelationshipResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goal relationships'],
      summary: 'Get a goal relationship',
      description:
        'Returns the complete updated goal relationship record for a single goal relationship.',
      operationId: 'getGoalRelationship',
    },
  })
  .put('/goal_relationships/:goal_relationship_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GoalRelationshipsModel.updateGoalRelationshipParams,
    query: GoalRelationshipsModel.updateGoalRelationshipQuery,
    body: GoalRelationshipsModel.updateGoalRelationshipBody,
    response: {
      200: GoalRelationshipsModel.updateGoalRelationshipResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Goal relationships'],
      summary: 'Update a goal relationship',
      description:
        'An existing goal relationship can be updated by making a PUT request on the URL for\nthat goal relationship. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated goal relationship record.',
      operationId: 'updateGoalRelationship',
    },
  })
