import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServiceExceptionSchema,
  UnauthorizedExceptionSchema,
  ListGameServerGroupsOutputSchema,
  ListGameServerGroupsInputSchema,
} from '../components'

export const xAmzTargetGameLiftListGameServerGroupsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ListGameServerGroups',
  describeRoute({
    operationId: 'ListGameServerGroups',
    description: 'Lists a game server groups.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListGameServerGroupsOutputSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'UnauthorizedException',
        content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ Limit: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GameLift.ListGameServerGroups'),
    }),
  ),
  validator('json', ListGameServerGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
