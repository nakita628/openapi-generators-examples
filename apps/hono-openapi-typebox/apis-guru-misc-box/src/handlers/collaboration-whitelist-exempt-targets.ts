import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  CollaborationAllowlistExemptTargetSchema,
  CollaborationAllowlistExemptTargetsSchema,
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollaborationAllowlistExemptTargetsSchema)),
            },
          },
          description: 'Returns a collection of user exemptions.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List users exempt from collaboration domain restrictions',
      tags: ['Domain restrictions (User exemptions)'],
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
    '/collaboration_whitelist_exempt_targets',
    describeRoute({
      description:
        'Exempts a user from the restrictions set out by the allowed list of domains\nfor collaborations.',
      operationId: 'post_collaboration_whitelist_exempt_targets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollaborationAllowlistExemptTargetSchema)),
            },
          },
          description: 'Returns a new exemption entry.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create user exemption from collaboration domain restrictions',
      tags: ['Domain restrictions (User exemptions)'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user: Type.Object(
            {
              id: Type.String({
                description: 'The ID of the user to exempt.',
                examples: ['23522323'],
              }),
            },
            { description: 'The user to exempt.' },
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollaborationAllowlistExemptTargetSchema)),
            },
          },
          description: "Returns the user's exempted from the list of collaboration domains.",
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get user exempt from collaboration domain restrictions',
      tags: ['Domain restrictions (User exemptions)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ collaboration_whitelist_exempt_target_id: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove user from list of users exempt from domain restrictions',
      tags: ['Domain restrictions (User exemptions)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ collaboration_whitelist_exempt_target_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
