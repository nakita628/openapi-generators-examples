import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(CollaborationAllowlistEntriesSchema) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Domain restrictions for collaborations'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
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
          content: { 'application/json': { schema: resolver(CollaborationAllowlistEntrySchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Domain restrictions for collaborations'],
    }),
    validator(
      'json',
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The domain to add to the list of allowed domains.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        direction: v.pipe(
          v.picklist(['inbound', 'outbound', 'both']),
          v.description('The direction in which to allow collaborations.'),
          v.metadata({ examples: ['inbound'] }),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(CollaborationAllowlistEntrySchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Domain restrictions for collaborations'],
    }),
    validator('param', v.object({ collaboration_whitelist_entry_id: v.string() })),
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
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Domain restrictions for collaborations'],
    }),
    validator('param', v.object({ collaboration_whitelist_entry_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
