import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
  SourceServerSchema,
  ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
  ValidationExceptionSchema,
} from '../components'

export const changeServerLifeCycleStateHandler = new Hono().post(
  '/ChangeServerLifeCycleState',
  describeRoute({
    operationId: 'ChangeServerLifeCycleState',
    description:
      'Allows the user to set the SourceServer.LifeCycle.state property for specific Source Server IDs to one of the following: READY_FOR_TEST or READY_FOR_CUTOVER. This command only works if the Source Server is already launchable (dataReplicationInfo.lagDuration is not null.)',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SourceServerSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      lifeCycle: type({
        'state?': type(ChangeServerLifeCycleStateSourceServerLifecycleStateSchema).and(
          type('unknown').describe(
            'The request to change the source server migration lifecycle state.',
          ),
        ),
      }).describe('The request to change the source server migration lifecycle state.'),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe(
          'The request to change the source server migration lifecycle state by source server ID.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
