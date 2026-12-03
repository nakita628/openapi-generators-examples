import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AddCustomFieldSettingRequestSchema,
  AddMembersRequestSchema,
  PortfolioAddItemRequestSchema,
  PortfolioRemoveItemRequestSchema,
  PortfolioRequestSchema,
  PortfolioUpdateRequestSchema,
  PortfolioDuplicateRequestSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveMembersRequestSchema,
} from '../components'

export const portfoliosHandler = new Hono()
  .get(
    '/portfolios/:portfolio_gid/custom_field_settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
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
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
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
                    'custom_field',
                    'custom_field.asana_created_field',
                    'custom_field.created_by',
                    'custom_field.created_by.name',
                    'custom_field.currency_code',
                    'custom_field.custom_label',
                    'custom_field.custom_label_position',
                    'custom_field.date_value',
                    'custom_field.date_value.date',
                    'custom_field.date_value.date_time',
                    'custom_field.default_access_level',
                    'custom_field.description',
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
                    'custom_field.format',
                    'custom_field.has_notifications_enabled',
                    'custom_field.html_text_value',
                    'custom_field.id_prefix',
                    'custom_field.input_restrictions',
                    'custom_field.is_formula_field',
                    'custom_field.is_global_to_workspace',
                    'custom_field.is_lookup_field',
                    'custom_field.is_value_read_only',
                    'custom_field.multi_enum_values',
                    'custom_field.multi_enum_values.color',
                    'custom_field.multi_enum_values.enabled',
                    'custom_field.multi_enum_values.name',
                    'custom_field.name',
                    'custom_field.number_value',
                    'custom_field.people_value',
                    'custom_field.people_value.name',
                    'custom_field.precision',
                    'custom_field.privacy_setting',
                    'custom_field.reference_value',
                    'custom_field.reference_value.name',
                    'custom_field.representation_type',
                    'custom_field.resource_subtype',
                    'custom_field.text_value',
                    'custom_field.type',
                    'is_important',
                    'offset',
                    'parent',
                    'parent.name',
                    'parent.resource_subtype',
                    'path',
                    'project',
                    'project.name',
                    'project.resource_subtype',
                    'uri',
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
  .get(
    '/portfolios/:portfolio_gid/portfolio_memberships',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.optionalKey(Schema.String),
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
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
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
                    'access_level',
                    'offset',
                    'path',
                    'portfolio',
                    'portfolio.name',
                    'portfolio.resource_subtype',
                    'uri',
                    'user',
                    'user.name',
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
  .get(
    '/portfolios',
    sValidator(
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
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          workspace: Schema.String,
          owner: Schema.optionalKey(Schema.String),
          custom_type: Schema.optionalKey(Schema.String),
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
                    'archived',
                    'color',
                    'created_at',
                    'created_by',
                    'created_by.name',
                    'current_status_update',
                    'current_status_update.resource_subtype',
                    'current_status_update.title',
                    'custom_field_settings',
                    'custom_field_settings.custom_field',
                    'custom_field_settings.custom_field.asana_created_field',
                    'custom_field_settings.custom_field.created_by',
                    'custom_field_settings.custom_field.created_by.name',
                    'custom_field_settings.custom_field.currency_code',
                    'custom_field_settings.custom_field.custom_label',
                    'custom_field_settings.custom_field.custom_label_position',
                    'custom_field_settings.custom_field.date_value',
                    'custom_field_settings.custom_field.date_value.date',
                    'custom_field_settings.custom_field.date_value.date_time',
                    'custom_field_settings.custom_field.default_access_level',
                    'custom_field_settings.custom_field.description',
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
                    'custom_field_settings.custom_field.format',
                    'custom_field_settings.custom_field.has_notifications_enabled',
                    'custom_field_settings.custom_field.html_text_value',
                    'custom_field_settings.custom_field.id_prefix',
                    'custom_field_settings.custom_field.input_restrictions',
                    'custom_field_settings.custom_field.is_formula_field',
                    'custom_field_settings.custom_field.is_global_to_workspace',
                    'custom_field_settings.custom_field.is_lookup_field',
                    'custom_field_settings.custom_field.is_value_read_only',
                    'custom_field_settings.custom_field.multi_enum_values',
                    'custom_field_settings.custom_field.multi_enum_values.color',
                    'custom_field_settings.custom_field.multi_enum_values.enabled',
                    'custom_field_settings.custom_field.multi_enum_values.name',
                    'custom_field_settings.custom_field.name',
                    'custom_field_settings.custom_field.number_value',
                    'custom_field_settings.custom_field.people_value',
                    'custom_field_settings.custom_field.people_value.name',
                    'custom_field_settings.custom_field.precision',
                    'custom_field_settings.custom_field.privacy_setting',
                    'custom_field_settings.custom_field.reference_value',
                    'custom_field_settings.custom_field.reference_value.name',
                    'custom_field_settings.custom_field.representation_type',
                    'custom_field_settings.custom_field.resource_subtype',
                    'custom_field_settings.custom_field.text_value',
                    'custom_field_settings.custom_field.type',
                    'custom_field_settings.is_important',
                    'custom_field_settings.parent',
                    'custom_field_settings.parent.name',
                    'custom_field_settings.parent.resource_subtype',
                    'custom_field_settings.project',
                    'custom_field_settings.project.name',
                    'custom_field_settings.project.resource_subtype',
                    'custom_fields',
                    'custom_fields.date_value',
                    'custom_fields.date_value.date',
                    'custom_fields.date_value.date_time',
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
                    'custom_fields.id_prefix',
                    'custom_fields.input_restrictions',
                    'custom_fields.is_formula_field',
                    'custom_fields.is_lookup_field',
                    'custom_fields.multi_enum_values',
                    'custom_fields.multi_enum_values.color',
                    'custom_fields.multi_enum_values.enabled',
                    'custom_fields.multi_enum_values.name',
                    'custom_fields.name',
                    'custom_fields.number_value',
                    'custom_fields.representation_type',
                    'custom_fields.text_value',
                    'custom_fields.type',
                    'custom_type',
                    'custom_type.asana_created_type_identifier',
                    'custom_type.name',
                    'default_access_level',
                    'due_on',
                    'members',
                    'members.name',
                    'name',
                    'offset',
                    'owner',
                    'owner.name',
                    'path',
                    'permalink_url',
                    'privacy_setting',
                    'project_templates',
                    'project_templates.name',
                    'public',
                    'resource_subtype',
                    'start_on',
                    'uri',
                    'workspace',
                    'workspace.name',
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
  .post(
    '/portfolios',
    sValidator(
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
                    'archived',
                    'color',
                    'created_at',
                    'created_by',
                    'created_by.name',
                    'current_status_update',
                    'current_status_update.resource_subtype',
                    'current_status_update.title',
                    'custom_field_settings',
                    'custom_field_settings.custom_field',
                    'custom_field_settings.custom_field.asana_created_field',
                    'custom_field_settings.custom_field.created_by',
                    'custom_field_settings.custom_field.created_by.name',
                    'custom_field_settings.custom_field.currency_code',
                    'custom_field_settings.custom_field.custom_label',
                    'custom_field_settings.custom_field.custom_label_position',
                    'custom_field_settings.custom_field.date_value',
                    'custom_field_settings.custom_field.date_value.date',
                    'custom_field_settings.custom_field.date_value.date_time',
                    'custom_field_settings.custom_field.default_access_level',
                    'custom_field_settings.custom_field.description',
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
                    'custom_field_settings.custom_field.format',
                    'custom_field_settings.custom_field.has_notifications_enabled',
                    'custom_field_settings.custom_field.html_text_value',
                    'custom_field_settings.custom_field.id_prefix',
                    'custom_field_settings.custom_field.input_restrictions',
                    'custom_field_settings.custom_field.is_formula_field',
                    'custom_field_settings.custom_field.is_global_to_workspace',
                    'custom_field_settings.custom_field.is_lookup_field',
                    'custom_field_settings.custom_field.is_value_read_only',
                    'custom_field_settings.custom_field.multi_enum_values',
                    'custom_field_settings.custom_field.multi_enum_values.color',
                    'custom_field_settings.custom_field.multi_enum_values.enabled',
                    'custom_field_settings.custom_field.multi_enum_values.name',
                    'custom_field_settings.custom_field.name',
                    'custom_field_settings.custom_field.number_value',
                    'custom_field_settings.custom_field.people_value',
                    'custom_field_settings.custom_field.people_value.name',
                    'custom_field_settings.custom_field.precision',
                    'custom_field_settings.custom_field.privacy_setting',
                    'custom_field_settings.custom_field.reference_value',
                    'custom_field_settings.custom_field.reference_value.name',
                    'custom_field_settings.custom_field.representation_type',
                    'custom_field_settings.custom_field.resource_subtype',
                    'custom_field_settings.custom_field.text_value',
                    'custom_field_settings.custom_field.type',
                    'custom_field_settings.is_important',
                    'custom_field_settings.parent',
                    'custom_field_settings.parent.name',
                    'custom_field_settings.parent.resource_subtype',
                    'custom_field_settings.project',
                    'custom_field_settings.project.name',
                    'custom_field_settings.project.resource_subtype',
                    'custom_fields',
                    'custom_fields.date_value',
                    'custom_fields.date_value.date',
                    'custom_fields.date_value.date_time',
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
                    'custom_fields.id_prefix',
                    'custom_fields.input_restrictions',
                    'custom_fields.is_formula_field',
                    'custom_fields.is_lookup_field',
                    'custom_fields.multi_enum_values',
                    'custom_fields.multi_enum_values.color',
                    'custom_fields.multi_enum_values.enabled',
                    'custom_fields.multi_enum_values.name',
                    'custom_fields.name',
                    'custom_fields.number_value',
                    'custom_fields.representation_type',
                    'custom_fields.text_value',
                    'custom_fields.type',
                    'custom_type',
                    'custom_type.asana_created_type_identifier',
                    'custom_type.name',
                    'default_access_level',
                    'due_on',
                    'members',
                    'members.name',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'privacy_setting',
                    'project_templates',
                    'project_templates.name',
                    'public',
                    'resource_subtype',
                    'start_on',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(PortfolioRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portfolios/:portfolio_gid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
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
                    'archived',
                    'color',
                    'created_at',
                    'created_by',
                    'created_by.name',
                    'current_status_update',
                    'current_status_update.resource_subtype',
                    'current_status_update.title',
                    'custom_field_settings',
                    'custom_field_settings.custom_field',
                    'custom_field_settings.custom_field.asana_created_field',
                    'custom_field_settings.custom_field.created_by',
                    'custom_field_settings.custom_field.created_by.name',
                    'custom_field_settings.custom_field.currency_code',
                    'custom_field_settings.custom_field.custom_label',
                    'custom_field_settings.custom_field.custom_label_position',
                    'custom_field_settings.custom_field.date_value',
                    'custom_field_settings.custom_field.date_value.date',
                    'custom_field_settings.custom_field.date_value.date_time',
                    'custom_field_settings.custom_field.default_access_level',
                    'custom_field_settings.custom_field.description',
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
                    'custom_field_settings.custom_field.format',
                    'custom_field_settings.custom_field.has_notifications_enabled',
                    'custom_field_settings.custom_field.html_text_value',
                    'custom_field_settings.custom_field.id_prefix',
                    'custom_field_settings.custom_field.input_restrictions',
                    'custom_field_settings.custom_field.is_formula_field',
                    'custom_field_settings.custom_field.is_global_to_workspace',
                    'custom_field_settings.custom_field.is_lookup_field',
                    'custom_field_settings.custom_field.is_value_read_only',
                    'custom_field_settings.custom_field.multi_enum_values',
                    'custom_field_settings.custom_field.multi_enum_values.color',
                    'custom_field_settings.custom_field.multi_enum_values.enabled',
                    'custom_field_settings.custom_field.multi_enum_values.name',
                    'custom_field_settings.custom_field.name',
                    'custom_field_settings.custom_field.number_value',
                    'custom_field_settings.custom_field.people_value',
                    'custom_field_settings.custom_field.people_value.name',
                    'custom_field_settings.custom_field.precision',
                    'custom_field_settings.custom_field.privacy_setting',
                    'custom_field_settings.custom_field.reference_value',
                    'custom_field_settings.custom_field.reference_value.name',
                    'custom_field_settings.custom_field.representation_type',
                    'custom_field_settings.custom_field.resource_subtype',
                    'custom_field_settings.custom_field.text_value',
                    'custom_field_settings.custom_field.type',
                    'custom_field_settings.is_important',
                    'custom_field_settings.parent',
                    'custom_field_settings.parent.name',
                    'custom_field_settings.parent.resource_subtype',
                    'custom_field_settings.project',
                    'custom_field_settings.project.name',
                    'custom_field_settings.project.resource_subtype',
                    'custom_fields',
                    'custom_fields.date_value',
                    'custom_fields.date_value.date',
                    'custom_fields.date_value.date_time',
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
                    'custom_fields.id_prefix',
                    'custom_fields.input_restrictions',
                    'custom_fields.is_formula_field',
                    'custom_fields.is_lookup_field',
                    'custom_fields.multi_enum_values',
                    'custom_fields.multi_enum_values.color',
                    'custom_fields.multi_enum_values.enabled',
                    'custom_fields.multi_enum_values.name',
                    'custom_fields.name',
                    'custom_fields.number_value',
                    'custom_fields.representation_type',
                    'custom_fields.text_value',
                    'custom_fields.type',
                    'custom_type',
                    'custom_type.asana_created_type_identifier',
                    'custom_type.name',
                    'default_access_level',
                    'due_on',
                    'members',
                    'members.name',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'privacy_setting',
                    'project_templates',
                    'project_templates.name',
                    'public',
                    'resource_subtype',
                    'start_on',
                    'workspace',
                    'workspace.name',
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
    '/portfolios/:portfolio_gid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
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
                    'archived',
                    'color',
                    'created_at',
                    'created_by',
                    'created_by.name',
                    'current_status_update',
                    'current_status_update.resource_subtype',
                    'current_status_update.title',
                    'custom_field_settings',
                    'custom_field_settings.custom_field',
                    'custom_field_settings.custom_field.asana_created_field',
                    'custom_field_settings.custom_field.created_by',
                    'custom_field_settings.custom_field.created_by.name',
                    'custom_field_settings.custom_field.currency_code',
                    'custom_field_settings.custom_field.custom_label',
                    'custom_field_settings.custom_field.custom_label_position',
                    'custom_field_settings.custom_field.date_value',
                    'custom_field_settings.custom_field.date_value.date',
                    'custom_field_settings.custom_field.date_value.date_time',
                    'custom_field_settings.custom_field.default_access_level',
                    'custom_field_settings.custom_field.description',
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
                    'custom_field_settings.custom_field.format',
                    'custom_field_settings.custom_field.has_notifications_enabled',
                    'custom_field_settings.custom_field.html_text_value',
                    'custom_field_settings.custom_field.id_prefix',
                    'custom_field_settings.custom_field.input_restrictions',
                    'custom_field_settings.custom_field.is_formula_field',
                    'custom_field_settings.custom_field.is_global_to_workspace',
                    'custom_field_settings.custom_field.is_lookup_field',
                    'custom_field_settings.custom_field.is_value_read_only',
                    'custom_field_settings.custom_field.multi_enum_values',
                    'custom_field_settings.custom_field.multi_enum_values.color',
                    'custom_field_settings.custom_field.multi_enum_values.enabled',
                    'custom_field_settings.custom_field.multi_enum_values.name',
                    'custom_field_settings.custom_field.name',
                    'custom_field_settings.custom_field.number_value',
                    'custom_field_settings.custom_field.people_value',
                    'custom_field_settings.custom_field.people_value.name',
                    'custom_field_settings.custom_field.precision',
                    'custom_field_settings.custom_field.privacy_setting',
                    'custom_field_settings.custom_field.reference_value',
                    'custom_field_settings.custom_field.reference_value.name',
                    'custom_field_settings.custom_field.representation_type',
                    'custom_field_settings.custom_field.resource_subtype',
                    'custom_field_settings.custom_field.text_value',
                    'custom_field_settings.custom_field.type',
                    'custom_field_settings.is_important',
                    'custom_field_settings.parent',
                    'custom_field_settings.parent.name',
                    'custom_field_settings.parent.resource_subtype',
                    'custom_field_settings.project',
                    'custom_field_settings.project.name',
                    'custom_field_settings.project.resource_subtype',
                    'custom_fields',
                    'custom_fields.date_value',
                    'custom_fields.date_value.date',
                    'custom_fields.date_value.date_time',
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
                    'custom_fields.id_prefix',
                    'custom_fields.input_restrictions',
                    'custom_fields.is_formula_field',
                    'custom_fields.is_lookup_field',
                    'custom_fields.multi_enum_values',
                    'custom_fields.multi_enum_values.color',
                    'custom_fields.multi_enum_values.enabled',
                    'custom_fields.multi_enum_values.name',
                    'custom_fields.name',
                    'custom_fields.number_value',
                    'custom_fields.representation_type',
                    'custom_fields.text_value',
                    'custom_fields.type',
                    'custom_type',
                    'custom_type.asana_created_type_identifier',
                    'custom_type.name',
                    'default_access_level',
                    'due_on',
                    'members',
                    'members.name',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'privacy_setting',
                    'project_templates',
                    'project_templates.name',
                    'public',
                    'resource_subtype',
                    'start_on',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(PortfolioUpdateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/portfolios/:portfolio_gid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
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
  .get(
    '/portfolios/:portfolio_gid/items',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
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
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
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
              Schema.decodeTo(Schema.Array(Schema.Literals(['offset', 'path', 'uri']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/addItem',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(PortfolioAddItemRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/removeItem',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(PortfolioRemoveItemRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/addCustomFieldSetting',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AddCustomFieldSettingRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/removeCustomFieldSetting',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RemoveCustomFieldSettingRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/addMembers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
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
                    'archived',
                    'color',
                    'created_at',
                    'created_by',
                    'created_by.name',
                    'current_status_update',
                    'current_status_update.resource_subtype',
                    'current_status_update.title',
                    'custom_field_settings',
                    'custom_field_settings.custom_field',
                    'custom_field_settings.custom_field.asana_created_field',
                    'custom_field_settings.custom_field.created_by',
                    'custom_field_settings.custom_field.created_by.name',
                    'custom_field_settings.custom_field.currency_code',
                    'custom_field_settings.custom_field.custom_label',
                    'custom_field_settings.custom_field.custom_label_position',
                    'custom_field_settings.custom_field.date_value',
                    'custom_field_settings.custom_field.date_value.date',
                    'custom_field_settings.custom_field.date_value.date_time',
                    'custom_field_settings.custom_field.default_access_level',
                    'custom_field_settings.custom_field.description',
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
                    'custom_field_settings.custom_field.format',
                    'custom_field_settings.custom_field.has_notifications_enabled',
                    'custom_field_settings.custom_field.html_text_value',
                    'custom_field_settings.custom_field.id_prefix',
                    'custom_field_settings.custom_field.input_restrictions',
                    'custom_field_settings.custom_field.is_formula_field',
                    'custom_field_settings.custom_field.is_global_to_workspace',
                    'custom_field_settings.custom_field.is_lookup_field',
                    'custom_field_settings.custom_field.is_value_read_only',
                    'custom_field_settings.custom_field.multi_enum_values',
                    'custom_field_settings.custom_field.multi_enum_values.color',
                    'custom_field_settings.custom_field.multi_enum_values.enabled',
                    'custom_field_settings.custom_field.multi_enum_values.name',
                    'custom_field_settings.custom_field.name',
                    'custom_field_settings.custom_field.number_value',
                    'custom_field_settings.custom_field.people_value',
                    'custom_field_settings.custom_field.people_value.name',
                    'custom_field_settings.custom_field.precision',
                    'custom_field_settings.custom_field.privacy_setting',
                    'custom_field_settings.custom_field.reference_value',
                    'custom_field_settings.custom_field.reference_value.name',
                    'custom_field_settings.custom_field.representation_type',
                    'custom_field_settings.custom_field.resource_subtype',
                    'custom_field_settings.custom_field.text_value',
                    'custom_field_settings.custom_field.type',
                    'custom_field_settings.is_important',
                    'custom_field_settings.parent',
                    'custom_field_settings.parent.name',
                    'custom_field_settings.parent.resource_subtype',
                    'custom_field_settings.project',
                    'custom_field_settings.project.name',
                    'custom_field_settings.project.resource_subtype',
                    'custom_fields',
                    'custom_fields.date_value',
                    'custom_fields.date_value.date',
                    'custom_fields.date_value.date_time',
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
                    'custom_fields.id_prefix',
                    'custom_fields.input_restrictions',
                    'custom_fields.is_formula_field',
                    'custom_fields.is_lookup_field',
                    'custom_fields.multi_enum_values',
                    'custom_fields.multi_enum_values.color',
                    'custom_fields.multi_enum_values.enabled',
                    'custom_fields.multi_enum_values.name',
                    'custom_fields.name',
                    'custom_fields.number_value',
                    'custom_fields.representation_type',
                    'custom_fields.text_value',
                    'custom_fields.type',
                    'custom_type',
                    'custom_type.asana_created_type_identifier',
                    'custom_type.name',
                    'default_access_level',
                    'due_on',
                    'members',
                    'members.name',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'privacy_setting',
                    'project_templates',
                    'project_templates.name',
                    'public',
                    'resource_subtype',
                    'start_on',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AddMembersRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/removeMembers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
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
                    'archived',
                    'color',
                    'created_at',
                    'created_by',
                    'created_by.name',
                    'current_status_update',
                    'current_status_update.resource_subtype',
                    'current_status_update.title',
                    'custom_field_settings',
                    'custom_field_settings.custom_field',
                    'custom_field_settings.custom_field.asana_created_field',
                    'custom_field_settings.custom_field.created_by',
                    'custom_field_settings.custom_field.created_by.name',
                    'custom_field_settings.custom_field.currency_code',
                    'custom_field_settings.custom_field.custom_label',
                    'custom_field_settings.custom_field.custom_label_position',
                    'custom_field_settings.custom_field.date_value',
                    'custom_field_settings.custom_field.date_value.date',
                    'custom_field_settings.custom_field.date_value.date_time',
                    'custom_field_settings.custom_field.default_access_level',
                    'custom_field_settings.custom_field.description',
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
                    'custom_field_settings.custom_field.format',
                    'custom_field_settings.custom_field.has_notifications_enabled',
                    'custom_field_settings.custom_field.html_text_value',
                    'custom_field_settings.custom_field.id_prefix',
                    'custom_field_settings.custom_field.input_restrictions',
                    'custom_field_settings.custom_field.is_formula_field',
                    'custom_field_settings.custom_field.is_global_to_workspace',
                    'custom_field_settings.custom_field.is_lookup_field',
                    'custom_field_settings.custom_field.is_value_read_only',
                    'custom_field_settings.custom_field.multi_enum_values',
                    'custom_field_settings.custom_field.multi_enum_values.color',
                    'custom_field_settings.custom_field.multi_enum_values.enabled',
                    'custom_field_settings.custom_field.multi_enum_values.name',
                    'custom_field_settings.custom_field.name',
                    'custom_field_settings.custom_field.number_value',
                    'custom_field_settings.custom_field.people_value',
                    'custom_field_settings.custom_field.people_value.name',
                    'custom_field_settings.custom_field.precision',
                    'custom_field_settings.custom_field.privacy_setting',
                    'custom_field_settings.custom_field.reference_value',
                    'custom_field_settings.custom_field.reference_value.name',
                    'custom_field_settings.custom_field.representation_type',
                    'custom_field_settings.custom_field.resource_subtype',
                    'custom_field_settings.custom_field.text_value',
                    'custom_field_settings.custom_field.type',
                    'custom_field_settings.is_important',
                    'custom_field_settings.parent',
                    'custom_field_settings.parent.name',
                    'custom_field_settings.parent.resource_subtype',
                    'custom_field_settings.project',
                    'custom_field_settings.project.name',
                    'custom_field_settings.project.resource_subtype',
                    'custom_fields',
                    'custom_fields.date_value',
                    'custom_fields.date_value.date',
                    'custom_fields.date_value.date_time',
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
                    'custom_fields.id_prefix',
                    'custom_fields.input_restrictions',
                    'custom_fields.is_formula_field',
                    'custom_fields.is_lookup_field',
                    'custom_fields.multi_enum_values',
                    'custom_fields.multi_enum_values.color',
                    'custom_fields.multi_enum_values.enabled',
                    'custom_fields.multi_enum_values.name',
                    'custom_fields.name',
                    'custom_fields.number_value',
                    'custom_fields.representation_type',
                    'custom_fields.text_value',
                    'custom_fields.type',
                    'custom_type',
                    'custom_type.asana_created_type_identifier',
                    'custom_type.name',
                    'default_access_level',
                    'due_on',
                    'members',
                    'members.name',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'privacy_setting',
                    'project_templates',
                    'project_templates.name',
                    'public',
                    'resource_subtype',
                    'start_on',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RemoveMembersRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/duplicate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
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
                    'dates_rollup_progress',
                    'dates_rollup_progress.total_tasks',
                    'dates_rollup_progress.updated_tasks',
                    'new_graph_export',
                    'new_graph_export.completed_at',
                    'new_graph_export.created_at',
                    'new_graph_export.download_url',
                    'new_portfolio',
                    'new_portfolio.name',
                    'new_portfolio.resource_subtype',
                    'new_project',
                    'new_project.name',
                    'new_project.resource_subtype',
                    'new_project_template',
                    'new_project_template.name',
                    'new_resource_export',
                    'new_resource_export.completed_at',
                    'new_resource_export.created_at',
                    'new_resource_export.download_url',
                    'new_task',
                    'new_task.created_by',
                    'new_task.name',
                    'new_task.resource_subtype',
                    'resource_subtype',
                    'status',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(PortfolioDuplicateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portfolios/:portfolio_gid/project_portfolio_settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String }))),
    sValidator(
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
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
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
                    'created_at',
                    'is_access_control_inherited',
                    'offset',
                    'path',
                    'portfolio',
                    'project',
                    'uri',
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
