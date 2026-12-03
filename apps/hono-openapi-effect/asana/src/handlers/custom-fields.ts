import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CustomFieldRequestSchema,
  CustomFieldCreateRequestSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  EnumOptionInsertRequestSchema,
  EnumOptionRequestSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const customFieldsHandler = new Hono()
  .post(
    '/custom_fields',
    describeRoute({
      summary: 'Create a custom field',
      description:
        '<b>Required scope: </b><code>custom_fields:write</code>\n\nCreates a new custom field in a workspace. Every custom field is required\nto be created in a specific workspace, and this workspace cannot be\nchanged once set.\n\nA custom field’s name must be unique within a workspace and not conflict\nwith names of existing task properties such as `Due Date` or `Assignee`.\nA custom field’s type must be one of `text`, `enum`, `multi_enum`, `number`,\n`date`, or `people`.\n\nReturns the full record of the newly created custom field.',
      tags: ['Custom fields'],
      operationId: 'createCustomField',
      responses: {
        '201': {
          description: 'Custom field successfully created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CustomFieldResponseSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_fields:write'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'asana_created_field',
                    'created_by',
                    'created_by.name',
                    'currency_code',
                    'custom_label',
                    'custom_label_position',
                    'date_value',
                    'date_value.date',
                    'date_value.date_time',
                    'default_access_level',
                    'description',
                    'display_value',
                    'enabled',
                    'enum_options',
                    'enum_options.color',
                    'enum_options.enabled',
                    'enum_options.name',
                    'enum_value',
                    'enum_value.color',
                    'enum_value.enabled',
                    'enum_value.name',
                    'format',
                    'has_notifications_enabled',
                    'html_text_value',
                    'id_prefix',
                    'input_restrictions',
                    'is_formula_field',
                    'is_global_to_workspace',
                    'is_lookup_field',
                    'is_value_read_only',
                    'multi_enum_values',
                    'multi_enum_values.color',
                    'multi_enum_values.enabled',
                    'multi_enum_values.name',
                    'name',
                    'number_value',
                    'people_value',
                    'people_value.name',
                    'precision',
                    'privacy_setting',
                    'reference_value',
                    'reference_value.name',
                    'representation_type',
                    'resource_subtype',
                    'text_value',
                    'type',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CustomFieldCreateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_fields/:custom_field_gid',
    describeRoute({
      summary: 'Get a custom field',
      description:
        '<b>Required scope: </b><code>custom_fields:read</code>\n\nGet the complete definition of a custom field’s metadata.\n\nSince custom fields can be defined for one of a number of types, and\nthese types have different data and behaviors, there are fields that are\nrelevant to a particular type. For instance, as noted above, enum_options\nis only relevant for the enum type and defines the set of choices that\nthe enum could represent. The examples below show some of these\ntype-specific custom field definitions.',
      tags: ['Custom fields'],
      operationId: 'getCustomField',
      responses: {
        '200': {
          description:
            'Successfully retrieved the complete definition of a custom field’s metadata.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CustomFieldResponseSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_fields:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'asana_created_field',
                    'created_by',
                    'created_by.name',
                    'currency_code',
                    'custom_label',
                    'custom_label_position',
                    'date_value',
                    'date_value.date',
                    'date_value.date_time',
                    'default_access_level',
                    'description',
                    'display_value',
                    'enabled',
                    'enum_options',
                    'enum_options.color',
                    'enum_options.enabled',
                    'enum_options.name',
                    'enum_value',
                    'enum_value.color',
                    'enum_value.enabled',
                    'enum_value.name',
                    'format',
                    'has_notifications_enabled',
                    'html_text_value',
                    'id_prefix',
                    'input_restrictions',
                    'is_formula_field',
                    'is_global_to_workspace',
                    'is_lookup_field',
                    'is_value_read_only',
                    'multi_enum_values',
                    'multi_enum_values.color',
                    'multi_enum_values.enabled',
                    'multi_enum_values.name',
                    'name',
                    'number_value',
                    'people_value',
                    'people_value.name',
                    'precision',
                    'privacy_setting',
                    'reference_value',
                    'reference_value.name',
                    'representation_type',
                    'resource_subtype',
                    'text_value',
                    'type',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_fields/:custom_field_gid',
    describeRoute({
      summary: 'Update a custom field',
      description:
        '<b>Required scope: </b><code>custom_fields:write</code>\n\nA specific, existing custom field can be updated by making a PUT request on the URL for that custom field. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged\nWhen using this method, it is best to specify only those fields you wish to change, or else you may overwrite changes made by another user since you last retrieved the custom field.\nA custom field’s `type` cannot be updated.\nAn enum custom field’s `enum_options` cannot be updated with this endpoint. Instead see “Work With Enum Options” for information on how to update `enum_options`.\nLocked custom fields can only be updated by the user who locked the field.\nReturns the complete updated custom field record.',
      tags: ['Custom fields'],
      operationId: 'updateCustomField',
      responses: {
        '200': {
          description: 'The custom field was successfully updated.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CustomFieldResponseSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_fields:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'asana_created_field',
                    'created_by',
                    'created_by.name',
                    'currency_code',
                    'custom_label',
                    'custom_label_position',
                    'date_value',
                    'date_value.date',
                    'date_value.date_time',
                    'default_access_level',
                    'description',
                    'display_value',
                    'enabled',
                    'enum_options',
                    'enum_options.color',
                    'enum_options.enabled',
                    'enum_options.name',
                    'enum_value',
                    'enum_value.color',
                    'enum_value.enabled',
                    'enum_value.name',
                    'format',
                    'has_notifications_enabled',
                    'html_text_value',
                    'id_prefix',
                    'input_restrictions',
                    'is_formula_field',
                    'is_global_to_workspace',
                    'is_lookup_field',
                    'is_value_read_only',
                    'multi_enum_values',
                    'multi_enum_values.color',
                    'multi_enum_values.enabled',
                    'multi_enum_values.name',
                    'name',
                    'number_value',
                    'people_value',
                    'people_value.name',
                    'precision',
                    'privacy_setting',
                    'reference_value',
                    'reference_value.name',
                    'representation_type',
                    'resource_subtype',
                    'text_value',
                    'type',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CustomFieldRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_fields/:custom_field_gid',
    describeRoute({
      summary: 'Delete a custom field',
      description:
        'A specific, existing custom field can be deleted by making a DELETE request on the URL for that custom field.\nLocked custom fields can only be deleted by the user who locked the field.\nReturns an empty data record.',
      tags: ['Custom fields'],
      operationId: 'deleteCustomField',
      responses: {
        '200': {
          description: 'The custom field was successfully deleted.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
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
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_fields/:custom_field_gid/enum_options',
    describeRoute({
      summary: 'Create an enum option',
      description:
        '<b>Required scope: </b><code>custom_fields:write</code>\n\nCreates an enum option and adds it to this custom field’s list of enum options. A custom field can have at most 500 enum options (including disabled options). By default new enum options are inserted at the end of a custom field’s list.\nLocked custom fields can only have enum options added by the user who locked the field.\nReturns the full record of the newly created enum option.',
      tags: ['Custom fields'],
      operationId: 'createEnumOptionForCustomField',
      responses: {
        '201': {
          description: 'Custom field enum option successfully created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(EnumOptionSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_fields:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['color', 'enabled', 'name']))),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(EnumOptionRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_fields/:custom_field_gid/enum_options/insert',
    describeRoute({
      summary: "Reorder a custom field's enum",
      description:
        '<b>Required scope: </b><code>custom_fields:write</code>\n\nMoves a particular enum option to be either before or after another specified enum option in the custom field.\nLocked custom fields can only be reordered by the user who locked the field.',
      tags: ['Custom fields'],
      operationId: 'insertEnumOptionForCustomField',
      responses: {
        '200': {
          description: 'Custom field enum option successfully reordered.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(EnumOptionSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_fields:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['color', 'enabled', 'name']))),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(EnumOptionInsertRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
