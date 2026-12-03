import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientErrorSchema,
  CollaborationAllowlistExemptTargetSchema,
  CollaborationAllowlistExemptTargetsSchema,
} from '../components'

export const collaborationWhitelistExemptTargetsHandler = new Hono()
  .get(
    '/collaboration_whitelist_exempt_targets',
    describeRoute({
      operationId: 'get_collaboration_whitelist_exempt_targets',
      summary: 'List users exempt from collaboration domain restrictions',
      description:
        'Returns a list of users who have been exempt from the collaboration\ndomain restrictions.',
      responses: {
        '200': {
          description: 'Returns a collection of user exemptions.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CollaborationAllowlistExemptTargetsSchema),
              ),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Domain restrictions (User exemptions)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collaboration_whitelist_exempt_targets',
    describeRoute({
      operationId: 'post_collaboration_whitelist_exempt_targets',
      summary: 'Create user exemption from collaboration domain restrictions',
      description:
        'Exempts a user from the restrictions set out by the allowed list of domains\nfor collaborations.',
      responses: {
        '200': {
          description: 'Returns a new exemption entry.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CollaborationAllowlistExemptTargetSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Domain restrictions (User exemptions)'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the user to exempt.',
              jsonSchemaExamples: ['23522323'],
            }),
          }).annotate({ description: 'The user to exempt.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collaboration_whitelist_exempt_targets/:collaboration_whitelist_exempt_target_id',
    describeRoute({
      operationId: 'get_collaboration_whitelist_exempt_targets_id',
      summary: 'Get user exempt from collaboration domain restrictions',
      description:
        'Returns a users who has been exempt from the collaboration\ndomain restrictions.',
      responses: {
        '200': {
          description: "Returns the user's exempted from the list of collaboration domains.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CollaborationAllowlistExemptTargetSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Domain restrictions (User exemptions)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collaboration_whitelist_exempt_target_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collaboration_whitelist_exempt_targets/:collaboration_whitelist_exempt_target_id',
    describeRoute({
      operationId: 'delete_collaboration_whitelist_exempt_targets_id',
      summary: 'Remove user from list of users exempt from domain restrictions',
      description:
        "Removes a user's exemption from the restrictions set out by the allowed list\nof domains for collaborations.",
      responses: {
        '204': {
          description: 'A blank response is returned if the exemption was\nsuccessfully deleted.',
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Domain restrictions (User exemptions)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collaboration_whitelist_exempt_target_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
