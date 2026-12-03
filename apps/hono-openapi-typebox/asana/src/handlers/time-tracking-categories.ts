import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmptyResponseSchema,
  NextPageSchema,
  TimeTrackingEntryCompactSchema,
  TimeTrackingCategoryCompactSchema,
  TimeTrackingCategoryResponseSchema,
  TimeTrackingCategoryCreateRequestSchema,
  TimeTrackingCategoryUpdateRequestSchema,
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

export const timeTrackingCategoriesHandler = new Hono()
  .get(
    '/time_tracking_categories/:time_tracking_category_gid',
    describeRoute({
      summary: 'Get a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns the complete time tracking category record for a single time tracking category.',
      tags: ['Time tracking categories'],
      operationId: 'getTimeTrackingCategory',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested time tracking category.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(TimeTrackingCategoryResponseSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ time_tracking_category_gid: Type.String() })),
    ),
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
                Type.Literal('color'),
                Type.Literal('is_archived'),
                Type.Literal('name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/time_tracking_categories/:time_tracking_category_gid',
    describeRoute({
      summary: 'Update a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:write</code>\n\nUpdates the properties of a time tracking category. Only the fields provided in the\n`data` block will be updated; any unspecified fields will remain unchanged.\n\nReturns the complete updated time tracking category record.',
      tags: ['Time tracking categories'],
      operationId: 'updateTimeTrackingCategory',
      responses: {
        '200': {
          description: 'Successfully updated the time tracking category.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(TimeTrackingCategoryResponseSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ time_tracking_category_gid: Type.String() })),
    ),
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
                Type.Literal('color'),
                Type.Literal('is_archived'),
                Type.Literal('name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ data: Type.Optional(TimeTrackingCategoryUpdateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/time_tracking_categories/:time_tracking_category_gid',
    describeRoute({
      summary: 'Delete a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:delete</code>\n\nDeletes a specific, existing time tracking category.\n\nReturns an empty data record.',
      tags: ['Time tracking categories'],
      operationId: 'deleteTimeTrackingCategory',
      responses: {
        '200': {
          description: 'Successfully deleted the specified time tracking category.',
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
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:delete'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ time_tracking_category_gid: Type.String() })),
    ),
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
    '/time_tracking_categories/:time_tracking_category_gid/time_tracking_entries',
    describeRoute({
      summary: 'Get time tracking entries for a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns a paginated list of time tracking entries filtered by a given time tracking category.',
      tags: ['Time tracking categories'],
      operationId: 'getTimeTrackingEntriesForTimeTrackingCategory',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested time tracking entries.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(TimeTrackingEntryCompactSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ time_tracking_category_gid: Type.String() })),
    ),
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
          start_date: Type.Optional(Type.String({ format: 'date' })),
          end_date: Type.Optional(Type.String({ format: 'date' })),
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
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('assignee'),
                Type.Literal('assignee.name'),
                Type.Literal('attributable_to'),
                Type.Literal('attributable_to.name'),
                Type.Literal('attributable_to.resource_subtype'),
                Type.Literal('categories'),
                Type.Literal('categories.color'),
                Type.Literal('categories.name'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('duration_minutes'),
                Type.Literal('entered_on'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('uri'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_tracking_categories',
    describeRoute({
      summary: 'Get time tracking categories for a workspace',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns a paginated list of time tracking categories for a given workspace.',
      tags: ['Time tracking categories'],
      operationId: 'getTimeTrackingCategories',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested time tracking categories.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(TimeTrackingCategoryCompactSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:read'] }],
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
          workspace: Type.String(),
          is_archived: Type.Optional(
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
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('color'),
                Type.Literal('is_archived'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('path'),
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
    '/time_tracking_categories',
    describeRoute({
      summary: 'Create a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:write</code>\n\nCreates a new time tracking category in a given workspace.\n\nReturns the record of the newly created time tracking category.',
      tags: ['Time tracking categories'],
      operationId: 'createTimeTrackingCategory',
      responses: {
        '201': {
          description: 'Successfully created a time tracking category.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(TimeTrackingCategoryResponseSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:write'] }],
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
                Type.Literal('color'),
                Type.Literal('is_archived'),
                Type.Literal('name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ data: Type.Optional(TimeTrackingCategoryCreateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
