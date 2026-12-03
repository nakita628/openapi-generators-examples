import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  data: z.array(RecordItemCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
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
    validator('param', z.object({ table_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        modified_since: z.iso.datetime({ offset: true }).exactOptional(),
        sort_by: z.literal('created_at').exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'comment_count',
                'created_at',
                'created_by',
                'created_by.name',
                'custom_fields',
                'custom_fields.asana_created_field',
                'custom_fields.created_by',
                'custom_fields.created_by.name',
                'custom_fields.currency_code',
                'custom_fields.custom_label',
                'custom_fields.custom_label_position',
                'custom_fields.date_value',
                'custom_fields.date_value.date',
                'custom_fields.date_value.date_time',
                'custom_fields.default_access_level',
                'custom_fields.description',
                'custom_fields.display_value',
                'custom_fields.enabled',
                'custom_fields.enum_options',
                'custom_fields.enum_options.color',
                'custom_fields.enum_options.enabled',
                'custom_fields.enum_options.name',
                'custom_fields.enum_value',
                'custom_fields.enum_value.color',
                'custom_fields.enum_value.enabled',
                'custom_fields.enum_value.name',
                'custom_fields.format',
                'custom_fields.has_notifications_enabled',
                'custom_fields.html_text_value',
                'custom_fields.id_prefix',
                'custom_fields.input_restrictions',
                'custom_fields.is_formula_field',
                'custom_fields.is_global_to_workspace',
                'custom_fields.is_lookup_field',
                'custom_fields.is_value_read_only',
                'custom_fields.multi_enum_values',
                'custom_fields.multi_enum_values.color',
                'custom_fields.multi_enum_values.enabled',
                'custom_fields.multi_enum_values.name',
                'custom_fields.name',
                'custom_fields.number_value',
                'custom_fields.people_value',
                'custom_fields.people_value.name',
                'custom_fields.precision',
                'custom_fields.privacy_setting',
                'custom_fields.reference_value',
                'custom_fields.reference_value.name',
                'custom_fields.representation_type',
                'custom_fields.resource_subtype',
                'custom_fields.text_value',
                'custom_fields.type',
                'default_access_level',
                'deleted_at',
                'is_in_archived_table',
                'modified_at',
                'name',
                'offset',
                'path',
                'permalink_url',
                'table',
                'table.name',
                'uri',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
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
              schema: resolver(z.object({ data: TableResponseSchema.exactOptional() })),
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
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_at',
                'custom_field_settings',
                'custom_field_settings.custom_field',
                'custom_field_settings.custom_field.date_value',
                'custom_field_settings.custom_field.date_value.date',
                'custom_field_settings.custom_field.date_value.date_time',
                'custom_field_settings.custom_field.display_value',
                'custom_field_settings.custom_field.enabled',
                'custom_field_settings.custom_field.enum_options',
                'custom_field_settings.custom_field.enum_options.color',
                'custom_field_settings.custom_field.enum_options.enabled',
                'custom_field_settings.custom_field.enum_options.name',
                'custom_field_settings.custom_field.enum_value',
                'custom_field_settings.custom_field.enum_value.color',
                'custom_field_settings.custom_field.enum_value.enabled',
                'custom_field_settings.custom_field.enum_value.name',
                'custom_field_settings.custom_field.id_prefix',
                'custom_field_settings.custom_field.input_restrictions',
                'custom_field_settings.custom_field.is_formula_field',
                'custom_field_settings.custom_field.is_lookup_field',
                'custom_field_settings.custom_field.multi_enum_values',
                'custom_field_settings.custom_field.multi_enum_values.color',
                'custom_field_settings.custom_field.multi_enum_values.enabled',
                'custom_field_settings.custom_field.multi_enum_values.name',
                'custom_field_settings.custom_field.name',
                'custom_field_settings.custom_field.number_value',
                'custom_field_settings.custom_field.representation_type',
                'custom_field_settings.custom_field.text_value',
                'custom_field_settings.custom_field.type',
                'custom_field_settings.is_important',
                'default_access_level',
                'modified_at',
                'name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: TableRequestSchema.exactOptional() })),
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
              schema: resolver(z.object({ data: TableResponseSchema.exactOptional() })),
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
    validator('param', z.object({ table_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_at',
                'custom_field_settings',
                'custom_field_settings.custom_field',
                'custom_field_settings.custom_field.date_value',
                'custom_field_settings.custom_field.date_value.date',
                'custom_field_settings.custom_field.date_value.date_time',
                'custom_field_settings.custom_field.display_value',
                'custom_field_settings.custom_field.enabled',
                'custom_field_settings.custom_field.enum_options',
                'custom_field_settings.custom_field.enum_options.color',
                'custom_field_settings.custom_field.enum_options.enabled',
                'custom_field_settings.custom_field.enum_options.name',
                'custom_field_settings.custom_field.enum_value',
                'custom_field_settings.custom_field.enum_value.color',
                'custom_field_settings.custom_field.enum_value.enabled',
                'custom_field_settings.custom_field.enum_value.name',
                'custom_field_settings.custom_field.id_prefix',
                'custom_field_settings.custom_field.input_restrictions',
                'custom_field_settings.custom_field.is_formula_field',
                'custom_field_settings.custom_field.is_lookup_field',
                'custom_field_settings.custom_field.multi_enum_values',
                'custom_field_settings.custom_field.multi_enum_values.color',
                'custom_field_settings.custom_field.multi_enum_values.enabled',
                'custom_field_settings.custom_field.multi_enum_values.name',
                'custom_field_settings.custom_field.name',
                'custom_field_settings.custom_field.number_value',
                'custom_field_settings.custom_field.representation_type',
                'custom_field_settings.custom_field.text_value',
                'custom_field_settings.custom_field.type',
                'custom_field_settings.is_important',
                'default_access_level',
                'modified_at',
                'name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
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
              schema: resolver(z.object({ data: TableResponseSchema.exactOptional() })),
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
    validator('param', z.object({ table_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_at',
                'custom_field_settings',
                'custom_field_settings.custom_field',
                'custom_field_settings.custom_field.date_value',
                'custom_field_settings.custom_field.date_value.date',
                'custom_field_settings.custom_field.date_value.date_time',
                'custom_field_settings.custom_field.display_value',
                'custom_field_settings.custom_field.enabled',
                'custom_field_settings.custom_field.enum_options',
                'custom_field_settings.custom_field.enum_options.color',
                'custom_field_settings.custom_field.enum_options.enabled',
                'custom_field_settings.custom_field.enum_options.name',
                'custom_field_settings.custom_field.enum_value',
                'custom_field_settings.custom_field.enum_value.color',
                'custom_field_settings.custom_field.enum_value.enabled',
                'custom_field_settings.custom_field.enum_value.name',
                'custom_field_settings.custom_field.id_prefix',
                'custom_field_settings.custom_field.input_restrictions',
                'custom_field_settings.custom_field.is_formula_field',
                'custom_field_settings.custom_field.is_lookup_field',
                'custom_field_settings.custom_field.multi_enum_values',
                'custom_field_settings.custom_field.multi_enum_values.color',
                'custom_field_settings.custom_field.multi_enum_values.enabled',
                'custom_field_settings.custom_field.multi_enum_values.name',
                'custom_field_settings.custom_field.name',
                'custom_field_settings.custom_field.number_value',
                'custom_field_settings.custom_field.representation_type',
                'custom_field_settings.custom_field.text_value',
                'custom_field_settings.custom_field.type',
                'custom_field_settings.is_important',
                'default_access_level',
                'modified_at',
                'name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: TableUpdateRequestSchema.exactOptional() })),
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
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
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
    validator('param', z.object({ table_gid: z.string() })),
    validator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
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
                z.object({ data: CustomFieldTableSettingResponseSchema.exactOptional() }),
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
    validator('param', z.object({ table_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'custom_field',
                'custom_field.date_value',
                'custom_field.date_value.date',
                'custom_field.date_value.date_time',
                'custom_field.display_value',
                'custom_field.enabled',
                'custom_field.enum_options',
                'custom_field.enum_options.color',
                'custom_field.enum_options.enabled',
                'custom_field.enum_options.name',
                'custom_field.enum_value',
                'custom_field.enum_value.color',
                'custom_field.enum_value.enabled',
                'custom_field.enum_value.name',
                'custom_field.id_prefix',
                'custom_field.input_restrictions',
                'custom_field.is_formula_field',
                'custom_field.is_lookup_field',
                'custom_field.multi_enum_values',
                'custom_field.multi_enum_values.color',
                'custom_field.multi_enum_values.enabled',
                'custom_field.multi_enum_values.name',
                'custom_field.name',
                'custom_field.number_value',
                'custom_field.representation_type',
                'custom_field.text_value',
                'custom_field.type',
                'is_important',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: AddCustomFieldSettingRequestSchema.exactOptional() })),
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
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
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
    validator('param', z.object({ table_gid: z.string() })),
    validator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    validator('json', z.object({ data: RemoveCustomFieldSettingRequestSchema.exactOptional() })),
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
                z.object({
                  data: z.array(CustomFieldTableSettingResponseSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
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
    validator('param', z.object({ table_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'custom_field',
                'custom_field.date_value',
                'custom_field.date_value.date',
                'custom_field.date_value.date_time',
                'custom_field.display_value',
                'custom_field.enabled',
                'custom_field.enum_options',
                'custom_field.enum_options.color',
                'custom_field.enum_options.enabled',
                'custom_field.enum_options.name',
                'custom_field.enum_value',
                'custom_field.enum_value.color',
                'custom_field.enum_value.enabled',
                'custom_field.enum_value.name',
                'custom_field.id_prefix',
                'custom_field.input_restrictions',
                'custom_field.is_formula_field',
                'custom_field.is_lookup_field',
                'custom_field.multi_enum_values',
                'custom_field.multi_enum_values.color',
                'custom_field.multi_enum_values.enabled',
                'custom_field.multi_enum_values.name',
                'custom_field.name',
                'custom_field.number_value',
                'custom_field.representation_type',
                'custom_field.text_value',
                'custom_field.type',
                'is_important',
                'offset',
                'path',
                'uri',
              ]),
            ),
          )
          .exactOptional(),
      }),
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
                z.object({
                  data: z.array(CustomFieldTableSettingResponseSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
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
    validator('param', z.object({ table_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'custom_field',
                'custom_field.date_value',
                'custom_field.date_value.date',
                'custom_field.date_value.date_time',
                'custom_field.display_value',
                'custom_field.enabled',
                'custom_field.enum_options',
                'custom_field.enum_options.color',
                'custom_field.enum_options.enabled',
                'custom_field.enum_options.name',
                'custom_field.enum_value',
                'custom_field.enum_value.color',
                'custom_field.enum_value.enabled',
                'custom_field.enum_value.name',
                'custom_field.id_prefix',
                'custom_field.input_restrictions',
                'custom_field.is_formula_field',
                'custom_field.is_lookup_field',
                'custom_field.multi_enum_values',
                'custom_field.multi_enum_values.color',
                'custom_field.multi_enum_values.enabled',
                'custom_field.multi_enum_values.name',
                'custom_field.name',
                'custom_field.number_value',
                'custom_field.representation_type',
                'custom_field.text_value',
                'custom_field.type',
                'is_important',
                'offset',
                'path',
                'uri',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
