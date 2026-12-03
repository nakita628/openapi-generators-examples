import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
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
      z.object({
        user: z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of the user to exempt.', examples: ['23522323'] }),
          })
          .meta({ description: 'The user to exempt.' }),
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
    validator('param', z.object({ collaboration_whitelist_exempt_target_id: z.string() })),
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
    validator('param', z.object({ collaboration_whitelist_exempt_target_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
