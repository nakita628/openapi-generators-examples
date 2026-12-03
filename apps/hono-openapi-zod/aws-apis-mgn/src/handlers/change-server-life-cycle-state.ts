import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      lifeCycle: z
        .object({
          state: z
            .intersection(
              ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
              z
                .any()
                .meta({
                  description: 'The request to change the source server migration lifecycle state.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'The request to change the source server migration lifecycle state.',
        }),
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({
          description:
            'The request to change the source server migration lifecycle state by source server ID.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
