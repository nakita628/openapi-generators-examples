import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddCustomFieldSettingRequestSchema,
  EmptyResponseSchema,
  NextPageSchema,
  RemoveCustomFieldSettingRequestSchema,
  RecordItemCompactSchema,
  TableRequestSchema,
  TableUpdateRequestSchema,
  CustomFieldTableSettingResponseSchema,
  TableResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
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

export const tablesHandler = new Hono()
  .get(
    '/tables/:table_gid/records',
    describeRoute({
      summary: 'Get records in a table',
      description:
        '<b>Required scope: </b><code>records:read</code>\n\nReturns the compact records for all records in the given table.',
      tags: ['Records'],
      operationId: 'getRecordsForTable',
      responses: {
        '200': {
          description: "Successfully retrieved the requested table's records.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(RecordItemCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['records:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ table_gid: Type.String() }))),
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
          modified_since: Type.Optional(Type.String({ format: 'date-time' })),
          sort_by: Type.Optional(Type.Literal('created_at')),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('comment_count'),
                Type.Literal('created_at'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('custom_fields'),
                Type.Literal('custom_fields.asana_created_field'),
                Type.Literal('custom_fields.created_by'),
                Type.Literal('custom_fields.created_by.name'),
                Type.Literal('custom_fields.currency_code'),
                Type.Literal('custom_fields.custom_label'),
                Type.Literal('custom_fields.custom_label_position'),
                Type.Literal('custom_fields.date_value'),
                Type.Literal('custom_fields.date_value.date'),
                Type.Literal('custom_fields.date_value.date_time'),
                Type.Literal('custom_fields.default_access_level'),
                Type.Literal('custom_fields.description'),
                Type.Literal('custom_fields.display_value'),
                Type.Literal('custom_fields.enabled'),
                Type.Literal('custom_fields.enum_options'),
                Type.Literal('custom_fields.enum_options.color'),
                Type.Literal('custom_fields.enum_options.enabled'),
                Type.Literal('custom_fields.enum_options.name'),
                Type.Literal('custom_fields.enum_value'),
                Type.Literal('custom_fields.enum_value.color'),
                Type.Literal('custom_fields.enum_value.enabled'),
                Type.Literal('custom_fields.enum_value.name'),
                Type.Literal('custom_fields.format'),
                Type.Literal('custom_fields.has_notifications_enabled'),
                Type.Literal('custom_fields.html_text_value'),
                Type.Literal('custom_fields.id_prefix'),
                Type.Literal('custom_fields.input_restrictions'),
                Type.Literal('custom_fields.is_formula_field'),
                Type.Literal('custom_fields.is_global_to_workspace'),
                Type.Literal('custom_fields.is_lookup_field'),
                Type.Literal('custom_fields.is_value_read_only'),
                Type.Literal('custom_fields.multi_enum_values'),
                Type.Literal('custom_fields.multi_enum_values.color'),
                Type.Literal('custom_fields.multi_enum_values.enabled'),
                Type.Literal('custom_fields.multi_enum_values.name'),
                Type.Literal('custom_fields.name'),
                Type.Literal('custom_fields.number_value'),
                Type.Literal('custom_fields.people_value'),
                Type.Literal('custom_fields.people_value.name'),
                Type.Literal('custom_fields.precision'),
                Type.Literal('custom_fields.privacy_setting'),
                Type.Literal('custom_fields.reference_value'),
                Type.Literal('custom_fields.reference_value.name'),
                Type.Literal('custom_fields.representation_type'),
                Type.Literal('custom_fields.resource_subtype'),
                Type.Literal('custom_fields.text_value'),
                Type.Literal('custom_fields.type'),
                Type.Literal('default_access_level'),
                Type.Literal('deleted_at'),
                Type.Literal('is_in_archived_table'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('permalink_url'),
                Type.Literal('table'),
                Type.Literal('table.name'),
                Type.Literal('uri'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables',
    describeRoute({
      summary: 'Create a table',
      description:
        '<b>Required scope: </b><code>tables:write</code>\n\nCreates a new table in a workspace.\n\nReturns the full record of the newly created table.',
      tags: ['Tables'],
      operationId: 'createTable',
      responses: {
        '201': {
          description: 'Successfully created the table.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(TableResponseSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:write'] }],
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
                Type.Literal('created_at'),
                Type.Literal('custom_field_settings'),
                Type.Literal('custom_field_settings.custom_field'),
                Type.Literal('custom_field_settings.custom_field.date_value'),
                Type.Literal('custom_field_settings.custom_field.date_value.date'),
                Type.Literal('custom_field_settings.custom_field.date_value.date_time'),
                Type.Literal('custom_field_settings.custom_field.display_value'),
                Type.Literal('custom_field_settings.custom_field.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options'),
                Type.Literal('custom_field_settings.custom_field.enum_options.color'),
                Type.Literal('custom_field_settings.custom_field.enum_options.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options.name'),
                Type.Literal('custom_field_settings.custom_field.enum_value'),
                Type.Literal('custom_field_settings.custom_field.enum_value.color'),
                Type.Literal('custom_field_settings.custom_field.enum_value.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_value.name'),
                Type.Literal('custom_field_settings.custom_field.id_prefix'),
                Type.Literal('custom_field_settings.custom_field.input_restrictions'),
                Type.Literal('custom_field_settings.custom_field.is_formula_field'),
                Type.Literal('custom_field_settings.custom_field.is_lookup_field'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.color'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.name'),
                Type.Literal('custom_field_settings.custom_field.name'),
                Type.Literal('custom_field_settings.custom_field.number_value'),
                Type.Literal('custom_field_settings.custom_field.representation_type'),
                Type.Literal('custom_field_settings.custom_field.text_value'),
                Type.Literal('custom_field_settings.custom_field.type'),
                Type.Literal('custom_field_settings.is_important'),
                Type.Literal('default_access_level'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ data: Type.Optional(TableRequestSchema) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:table_gid',
    describeRoute({
      summary: 'Get a table',
      description:
        '<b>Required scope: </b><code>tables:read</code>\n\nReturns the complete table record for a single table.',
      tags: ['Tables'],
      operationId: 'getTable',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested table.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(TableResponseSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ table_gid: Type.String() }))),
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
                Type.Literal('created_at'),
                Type.Literal('custom_field_settings'),
                Type.Literal('custom_field_settings.custom_field'),
                Type.Literal('custom_field_settings.custom_field.date_value'),
                Type.Literal('custom_field_settings.custom_field.date_value.date'),
                Type.Literal('custom_field_settings.custom_field.date_value.date_time'),
                Type.Literal('custom_field_settings.custom_field.display_value'),
                Type.Literal('custom_field_settings.custom_field.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options'),
                Type.Literal('custom_field_settings.custom_field.enum_options.color'),
                Type.Literal('custom_field_settings.custom_field.enum_options.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options.name'),
                Type.Literal('custom_field_settings.custom_field.enum_value'),
                Type.Literal('custom_field_settings.custom_field.enum_value.color'),
                Type.Literal('custom_field_settings.custom_field.enum_value.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_value.name'),
                Type.Literal('custom_field_settings.custom_field.id_prefix'),
                Type.Literal('custom_field_settings.custom_field.input_restrictions'),
                Type.Literal('custom_field_settings.custom_field.is_formula_field'),
                Type.Literal('custom_field_settings.custom_field.is_lookup_field'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.color'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.name'),
                Type.Literal('custom_field_settings.custom_field.name'),
                Type.Literal('custom_field_settings.custom_field.number_value'),
                Type.Literal('custom_field_settings.custom_field.representation_type'),
                Type.Literal('custom_field_settings.custom_field.text_value'),
                Type.Literal('custom_field_settings.custom_field.type'),
                Type.Literal('custom_field_settings.is_important'),
                Type.Literal('default_access_level'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tables/:table_gid',
    describeRoute({
      summary: 'Update a table',
      description:
        '<b>Required scope: </b><code>tables:write</code>\n\nA specific, existing table can be updated by making a PUT request on\nthe URL for that table. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nReturns the complete updated table record.',
      tags: ['Tables'],
      operationId: 'updateTable',
      responses: {
        '200': {
          description: 'Successfully updated the table.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(TableResponseSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ table_gid: Type.String() }))),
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
                Type.Literal('created_at'),
                Type.Literal('custom_field_settings'),
                Type.Literal('custom_field_settings.custom_field'),
                Type.Literal('custom_field_settings.custom_field.date_value'),
                Type.Literal('custom_field_settings.custom_field.date_value.date'),
                Type.Literal('custom_field_settings.custom_field.date_value.date_time'),
                Type.Literal('custom_field_settings.custom_field.display_value'),
                Type.Literal('custom_field_settings.custom_field.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options'),
                Type.Literal('custom_field_settings.custom_field.enum_options.color'),
                Type.Literal('custom_field_settings.custom_field.enum_options.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options.name'),
                Type.Literal('custom_field_settings.custom_field.enum_value'),
                Type.Literal('custom_field_settings.custom_field.enum_value.color'),
                Type.Literal('custom_field_settings.custom_field.enum_value.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_value.name'),
                Type.Literal('custom_field_settings.custom_field.id_prefix'),
                Type.Literal('custom_field_settings.custom_field.input_restrictions'),
                Type.Literal('custom_field_settings.custom_field.is_formula_field'),
                Type.Literal('custom_field_settings.custom_field.is_lookup_field'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.color'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.name'),
                Type.Literal('custom_field_settings.custom_field.name'),
                Type.Literal('custom_field_settings.custom_field.number_value'),
                Type.Literal('custom_field_settings.custom_field.representation_type'),
                Type.Literal('custom_field_settings.custom_field.text_value'),
                Type.Literal('custom_field_settings.custom_field.type'),
                Type.Literal('custom_field_settings.is_important'),
                Type.Literal('default_access_level'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(TableUpdateRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:table_gid',
    describeRoute({
      summary: 'Delete a table',
      description:
        '<b>Required scope: </b><code>tables:delete</code>\n\nA specific, existing table can be deleted by making a DELETE request\non the URL for that table.\n\nReturns an empty data record.',
      tags: ['Tables'],
      operationId: 'deleteTable',
      responses: {
        '200': {
          description: 'Successfully deleted the specified table.',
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
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:delete'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ table_gid: Type.String() }))),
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
  .post(
    '/tables/:table_gid/addCustomFieldSetting',
    describeRoute({
      summary: 'Add a custom field to a table',
      description:
        "<b>Required scope: </b><code>tables:write</code>\n\nCustom fields are associated with tables by way of custom field settings. This method creates a setting for the table.\nUnlike projects and portfolios, tables only support custom fields that are global (published) to the workspace. Reusing a non-global custom field, or creating a new field inline that isn't global, will fail with a `403 Forbidden` error.",
      tags: ['Tables'],
      operationId: 'addCustomFieldSettingForTable',
      responses: {
        '200': {
          description: 'Successfully added the custom field to the table.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CustomFieldTableSettingResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ table_gid: Type.String() }))),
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
                Type.Literal('custom_field'),
                Type.Literal('custom_field.date_value'),
                Type.Literal('custom_field.date_value.date'),
                Type.Literal('custom_field.date_value.date_time'),
                Type.Literal('custom_field.display_value'),
                Type.Literal('custom_field.enabled'),
                Type.Literal('custom_field.enum_options'),
                Type.Literal('custom_field.enum_options.color'),
                Type.Literal('custom_field.enum_options.enabled'),
                Type.Literal('custom_field.enum_options.name'),
                Type.Literal('custom_field.enum_value'),
                Type.Literal('custom_field.enum_value.color'),
                Type.Literal('custom_field.enum_value.enabled'),
                Type.Literal('custom_field.enum_value.name'),
                Type.Literal('custom_field.id_prefix'),
                Type.Literal('custom_field.input_restrictions'),
                Type.Literal('custom_field.is_formula_field'),
                Type.Literal('custom_field.is_lookup_field'),
                Type.Literal('custom_field.multi_enum_values'),
                Type.Literal('custom_field.multi_enum_values.color'),
                Type.Literal('custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field.multi_enum_values.name'),
                Type.Literal('custom_field.name'),
                Type.Literal('custom_field.number_value'),
                Type.Literal('custom_field.representation_type'),
                Type.Literal('custom_field.text_value'),
                Type.Literal('custom_field.type'),
                Type.Literal('is_important'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(AddCustomFieldSettingRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables/:table_gid/removeCustomFieldSetting',
    describeRoute({
      summary: 'Remove a custom field from a table',
      description:
        '<b>Required scope: </b><code>tables:write</code>\n\nRemoves a custom field setting from a table.',
      tags: ['Tables'],
      operationId: 'removeCustomFieldSettingForTable',
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:write'] }],
      responses: {
        '200': {
          description: 'Successfully removed the custom field from the table.',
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
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ table_gid: Type.String() }))),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ data: Type.Optional(RemoveCustomFieldSettingRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:table_gid/getCustomFieldSettings',
    describeRoute({
      summary: "Get a table's custom field settings",
      description:
        "<b>Required scope: </b><code>tables:read</code>\n\nReturns a paginated list of the custom field settings for the given table.\n\nDeprecated in favor of [Get a table's custom field settings](/reference/getcustomfieldsettingsfortable), which is otherwise identical. Kept for existing callers; new integrations should use the other endpoint instead.",
      tags: ['Tables'],
      operationId: 'getCustomFieldSettingsForTableLegacy',
      responses: {
        '200': {
          description: "Successfully retrieved the table's custom field settings.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(CustomFieldTableSettingResponseSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      deprecated: true,
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ table_gid: Type.String() }))),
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
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('custom_field'),
                Type.Literal('custom_field.date_value'),
                Type.Literal('custom_field.date_value.date'),
                Type.Literal('custom_field.date_value.date_time'),
                Type.Literal('custom_field.display_value'),
                Type.Literal('custom_field.enabled'),
                Type.Literal('custom_field.enum_options'),
                Type.Literal('custom_field.enum_options.color'),
                Type.Literal('custom_field.enum_options.enabled'),
                Type.Literal('custom_field.enum_options.name'),
                Type.Literal('custom_field.enum_value'),
                Type.Literal('custom_field.enum_value.color'),
                Type.Literal('custom_field.enum_value.enabled'),
                Type.Literal('custom_field.enum_value.name'),
                Type.Literal('custom_field.id_prefix'),
                Type.Literal('custom_field.input_restrictions'),
                Type.Literal('custom_field.is_formula_field'),
                Type.Literal('custom_field.is_lookup_field'),
                Type.Literal('custom_field.multi_enum_values'),
                Type.Literal('custom_field.multi_enum_values.color'),
                Type.Literal('custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field.multi_enum_values.name'),
                Type.Literal('custom_field.name'),
                Type.Literal('custom_field.number_value'),
                Type.Literal('custom_field.representation_type'),
                Type.Literal('custom_field.text_value'),
                Type.Literal('custom_field.type'),
                Type.Literal('is_important'),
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
    '/tables/:table_gid/custom_field_settings',
    describeRoute({
      summary: "Get a table's custom field settings",
      description:
        '<b>Required scope: </b><code>tables:read</code>\n\nReturns a paginated list of the custom field settings for the given table.',
      tags: ['Tables'],
      operationId: 'getCustomFieldSettingsForTable',
      responses: {
        '200': {
          description: "Successfully retrieved the table's custom field settings.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(CustomFieldTableSettingResponseSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ table_gid: Type.String() }))),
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
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('custom_field'),
                Type.Literal('custom_field.date_value'),
                Type.Literal('custom_field.date_value.date'),
                Type.Literal('custom_field.date_value.date_time'),
                Type.Literal('custom_field.display_value'),
                Type.Literal('custom_field.enabled'),
                Type.Literal('custom_field.enum_options'),
                Type.Literal('custom_field.enum_options.color'),
                Type.Literal('custom_field.enum_options.enabled'),
                Type.Literal('custom_field.enum_options.name'),
                Type.Literal('custom_field.enum_value'),
                Type.Literal('custom_field.enum_value.color'),
                Type.Literal('custom_field.enum_value.enabled'),
                Type.Literal('custom_field.enum_value.name'),
                Type.Literal('custom_field.id_prefix'),
                Type.Literal('custom_field.input_restrictions'),
                Type.Literal('custom_field.is_formula_field'),
                Type.Literal('custom_field.is_lookup_field'),
                Type.Literal('custom_field.multi_enum_values'),
                Type.Literal('custom_field.multi_enum_values.color'),
                Type.Literal('custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field.multi_enum_values.name'),
                Type.Literal('custom_field.name'),
                Type.Literal('custom_field.number_value'),
                Type.Literal('custom_field.representation_type'),
                Type.Literal('custom_field.text_value'),
                Type.Literal('custom_field.type'),
                Type.Literal('is_important'),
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
