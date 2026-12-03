import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  CollaborationAllowlistEntriesSchema,
  CollaborationAllowlistEntrySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(CollaborationAllowlistEntriesSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Domain restrictions for collaborations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          marker: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(CollaborationAllowlistEntrySchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Domain restrictions for collaborations'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String({
            description: 'The domain to add to the list of allowed domains.',
            examples: ['example.com'],
          }),
          direction: Type.Union(
            [Type.Literal('inbound'), Type.Literal('outbound'), Type.Literal('both')],
            {
              description: 'The direction in which to allow collaborations.',
              examples: ['inbound'],
            },
          ),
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
              schema: resolver(toStandardSchemaV1(CollaborationAllowlistEntrySchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Domain restrictions for collaborations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ collaboration_whitelist_entry_id: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Domain restrictions for collaborations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ collaboration_whitelist_entry_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
