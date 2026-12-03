import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientErrorSchema,
  CollaborationAllowlistExemptTargetSchema,
  CollaborationAllowlistExemptTargetsSchema,
} from '../components'

export const collaborationWhitelistExemptTargetsHandler = new Hono()
  .get(
    '/collaboration_whitelist_exempt_targets',
    describeRoute({
      description:
        'Returns a list of users who have been exempt from the collaboration\ndomain restrictions.',
      operationId: 'get_collaboration_whitelist_exempt_targets',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CollaborationAllowlistExemptTargetsSchema) },
          },
          description: 'Returns a collection of user exemptions.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List users exempt from collaboration domain restrictions',
      tags: ['Domain restrictions (User exemptions)'],
    }),
    validator(
      'query',
      type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collaboration_whitelist_exempt_targets',
    describeRoute({
      description:
        'Exempts a user from the restrictions set out by the allowed list of domains\nfor collaborations.',
      operationId: 'post_collaboration_whitelist_exempt_targets',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CollaborationAllowlistExemptTargetSchema) },
          },
          description: 'Returns a new exemption entry.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create user exemption from collaboration domain restrictions',
      tags: ['Domain restrictions (User exemptions)'],
    }),
    validator(
      'json',
      type({
        user: type({ id: type('string').describe('The ID of the user to exempt.') }).describe(
          'The user to exempt.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collaboration_whitelist_exempt_targets/:collaboration_whitelist_exempt_target_id',
    describeRoute({
      description:
        'Returns a users who has been exempt from the collaboration\ndomain restrictions.',
      operationId: 'get_collaboration_whitelist_exempt_targets_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CollaborationAllowlistExemptTargetSchema) },
          },
          description: "Returns the user's exempted from the list of collaboration domains.",
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get user exempt from collaboration domain restrictions',
      tags: ['Domain restrictions (User exemptions)'],
    }),
    validator('param', type({ collaboration_whitelist_exempt_target_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collaboration_whitelist_exempt_targets/:collaboration_whitelist_exempt_target_id',
    describeRoute({
      description:
        "Removes a user's exemption from the restrictions set out by the allowed list\nof domains for collaborations.",
      operationId: 'delete_collaboration_whitelist_exempt_targets_id',
      responses: {
        '204': {
          description: 'A blank response is returned if the exemption was\nsuccessfully deleted.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove user from list of users exempt from domain restrictions',
      tags: ['Domain restrictions (User exemptions)'],
    }),
    validator('param', type({ collaboration_whitelist_exempt_target_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
