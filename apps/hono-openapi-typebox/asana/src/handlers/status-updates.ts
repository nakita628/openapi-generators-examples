import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmptyResponseSchema,
  NextPageSchema,
  StatusUpdateCompactSchema,
  StatusUpdateRequestSchema,
  StatusUpdateResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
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

export const statusUpdatesHandler = new Hono()
  .get(
    '/status_updates/:status_update_gid',
    describeRoute({
      summary: 'Get a status update',
      description: 'Returns the complete record for a single status update.',
      tags: ['Status updates'],
      operationId: 'getStatus',
      responses: {
        '200': {
          description: "Successfully retrieved the specified object's status updates.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(StatusUpdateResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ status_update_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('author'),
                Type.Literal('author.name'),
                Type.Literal('created_at'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('hearted'),
                Type.Literal('hearts'),
                Type.Literal('hearts.user'),
                Type.Literal('hearts.user.name'),
                Type.Literal('html_text'),
                Type.Literal('liked'),
                Type.Literal('likes'),
                Type.Literal('likes.user'),
                Type.Literal('likes.user.name'),
                Type.Literal('modified_at'),
                Type.Literal('num_hearts'),
                Type.Literal('num_likes'),
                Type.Literal('parent'),
                Type.Literal('parent.name'),
                Type.Literal('parent.resource_subtype'),
                Type.Literal('reaction_summary'),
                Type.Literal('reaction_summary.count'),
                Type.Literal('reaction_summary.emoji_base'),
                Type.Literal('reaction_summary.reacted'),
                Type.Literal('reaction_summary.variant'),
                Type.Literal('resource_subtype'),
                Type.Literal('status_type'),
                Type.Literal('text'),
                Type.Literal('title'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_updates/:status_update_gid',
    describeRoute({
      summary: 'Delete a status update',
      description: 'Deletes a specific, existing status update.\n\nReturns an empty data record.',
      tags: ['Status updates'],
      operationId: 'deleteStatus',
      responses: {
        '200': {
          description: 'Successfully deleted the specified status.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(EmptyResponseSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ status_update_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_updates',
    describeRoute({
      summary: 'Get status updates from an object',
      description: 'Returns the compact status update records for all updates on the object.',
      tags: ['Status updates'],
      operationId: 'getStatusesForObject',
      responses: {
        '200': {
          description: "Successfully retrieved the specified object's status updates.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(StatusUpdateCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          parent: Type.String(),
          created_since: Type.Optional(Type.String({ format: 'date-time' })),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('author'),
                Type.Literal('author.name'),
                Type.Literal('created_at'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('hearted'),
                Type.Literal('hearts'),
                Type.Literal('hearts.user'),
                Type.Literal('hearts.user.name'),
                Type.Literal('html_text'),
                Type.Literal('liked'),
                Type.Literal('likes'),
                Type.Literal('likes.user'),
                Type.Literal('likes.user.name'),
                Type.Literal('modified_at'),
                Type.Literal('num_hearts'),
                Type.Literal('num_likes'),
                Type.Literal('offset'),
                Type.Literal('parent'),
                Type.Literal('parent.name'),
                Type.Literal('parent.resource_subtype'),
                Type.Literal('path'),
                Type.Literal('reaction_summary'),
                Type.Literal('reaction_summary.count'),
                Type.Literal('reaction_summary.emoji_base'),
                Type.Literal('reaction_summary.reacted'),
                Type.Literal('reaction_summary.variant'),
                Type.Literal('resource_subtype'),
                Type.Literal('status_type'),
                Type.Literal('text'),
                Type.Literal('title'),
                Type.Literal('uri'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_updates',
    describeRoute({
      summary: 'Create a status update',
      description:
        'Creates a new status update on an object.\nReturns the full record of the newly created status update.',
      tags: ['Status updates'],
      operationId: 'createStatusForObject',
      responses: {
        '201': {
          description: 'Successfully created a new status update.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(StatusUpdateResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('author'),
                Type.Literal('author.name'),
                Type.Literal('created_at'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('hearted'),
                Type.Literal('hearts'),
                Type.Literal('hearts.user'),
                Type.Literal('hearts.user.name'),
                Type.Literal('html_text'),
                Type.Literal('liked'),
                Type.Literal('likes'),
                Type.Literal('likes.user'),
                Type.Literal('likes.user.name'),
                Type.Literal('modified_at'),
                Type.Literal('num_hearts'),
                Type.Literal('num_likes'),
                Type.Literal('parent'),
                Type.Literal('parent.name'),
                Type.Literal('parent.resource_subtype'),
                Type.Literal('reaction_summary'),
                Type.Literal('reaction_summary.count'),
                Type.Literal('reaction_summary.emoji_base'),
                Type.Literal('reaction_summary.reacted'),
                Type.Literal('reaction_summary.variant'),
                Type.Literal('resource_subtype'),
                Type.Literal('status_type'),
                Type.Literal('text'),
                Type.Literal('title'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(StatusUpdateRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
