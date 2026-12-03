import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientErrorSchema,
  CollaborationAllowlistEntriesSchema,
  CollaborationAllowlistEntrySchema,
} from '../components'

export const collaborationWhitelistEntriesHandler = new Hono()
  .get(
    '/collaboration_whitelist_entries',
    describeRoute({
      operationId: 'get_collaboration_whitelist_entries',
      summary: 'List allowed collaboration domains',
      description:
        'Returns the list domains that have been deemed safe to create collaborations\nfor within the current enterprise.',
      responses: {
        '200': {
          description: 'Returns a collection of domains that are allowed for collaboration.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CollaborationAllowlistEntriesSchema)),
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
      tags: ['Domain restrictions for collaborations'],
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
    '/collaboration_whitelist_entries',
    describeRoute({
      operationId: 'post_collaboration_whitelist_entries',
      summary: 'Add domain to list of allowed collaboration domains',
      description:
        'Creates a new entry in the list of allowed domains to allow\ncollaboration for.',
      responses: {
        '200': {
          description: 'Returns a new entry on the list of allowed domains.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CollaborationAllowlistEntrySchema)),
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
      tags: ['Domain restrictions for collaborations'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.annotate({
            description: 'The domain to add to the list of allowed domains.',
            jsonSchemaExamples: ['example.com'],
          }),
          direction: Schema.Literals(['inbound', 'outbound', 'both']).annotate({
            description: 'The direction in which to allow collaborations.',
            jsonSchemaExamples: ['inbound'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    describeRoute({
      operationId: 'get_collaboration_whitelist_entries_id',
      summary: 'Get allowed collaboration domain',
      description:
        'Returns a domain that has been deemed safe to create collaborations\nfor within the current enterprise.',
      responses: {
        '200': {
          description: 'Returns an entry on the list of allowed domains.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CollaborationAllowlistEntrySchema)),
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
      tags: ['Domain restrictions for collaborations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collaboration_whitelist_entry_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    describeRoute({
      operationId: 'delete_collaboration_whitelist_entries_id',
      summary: 'Remove domain from list of allowed collaboration domains',
      description:
        'Removes a domain from the list of domains that have been deemed safe to create\ncollaborations for within the current enterprise.',
      responses: {
        '204': {
          description: 'A blank response is returned if the entry was\nsuccessfully deleted.',
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Domain restrictions for collaborations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collaboration_whitelist_entry_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
