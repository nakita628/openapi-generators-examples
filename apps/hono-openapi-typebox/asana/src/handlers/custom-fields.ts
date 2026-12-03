import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CustomFieldResponseSchema) })),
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
                Type.Literal('asana_created_field'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('currency_code'),
                Type.Literal('custom_label'),
                Type.Literal('custom_label_position'),
                Type.Literal('date_value'),
                Type.Literal('date_value.date'),
                Type.Literal('date_value.date_time'),
                Type.Literal('default_access_level'),
                Type.Literal('description'),
                Type.Literal('display_value'),
                Type.Literal('enabled'),
                Type.Literal('enum_options'),
                Type.Literal('enum_options.color'),
                Type.Literal('enum_options.enabled'),
                Type.Literal('enum_options.name'),
                Type.Literal('enum_value'),
                Type.Literal('enum_value.color'),
                Type.Literal('enum_value.enabled'),
                Type.Literal('enum_value.name'),
                Type.Literal('format'),
                Type.Literal('has_notifications_enabled'),
                Type.Literal('html_text_value'),
                Type.Literal('id_prefix'),
                Type.Literal('input_restrictions'),
                Type.Literal('is_formula_field'),
                Type.Literal('is_global_to_workspace'),
                Type.Literal('is_lookup_field'),
                Type.Literal('is_value_read_only'),
                Type.Literal('multi_enum_values'),
                Type.Literal('multi_enum_values.color'),
                Type.Literal('multi_enum_values.enabled'),
                Type.Literal('multi_enum_values.name'),
                Type.Literal('name'),
                Type.Literal('number_value'),
                Type.Literal('people_value'),
                Type.Literal('people_value.name'),
                Type.Literal('precision'),
                Type.Literal('privacy_setting'),
                Type.Literal('reference_value'),
                Type.Literal('reference_value.name'),
                Type.Literal('representation_type'),
                Type.Literal('resource_subtype'),
                Type.Literal('text_value'),
                Type.Literal('type'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CustomFieldCreateRequestSchema) })),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CustomFieldResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ custom_field_gid: Type.String() }))),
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
                Type.Literal('asana_created_field'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('currency_code'),
                Type.Literal('custom_label'),
                Type.Literal('custom_label_position'),
                Type.Literal('date_value'),
                Type.Literal('date_value.date'),
                Type.Literal('date_value.date_time'),
                Type.Literal('default_access_level'),
                Type.Literal('description'),
                Type.Literal('display_value'),
                Type.Literal('enabled'),
                Type.Literal('enum_options'),
                Type.Literal('enum_options.color'),
                Type.Literal('enum_options.enabled'),
                Type.Literal('enum_options.name'),
                Type.Literal('enum_value'),
                Type.Literal('enum_value.color'),
                Type.Literal('enum_value.enabled'),
                Type.Literal('enum_value.name'),
                Type.Literal('format'),
                Type.Literal('has_notifications_enabled'),
                Type.Literal('html_text_value'),
                Type.Literal('id_prefix'),
                Type.Literal('input_restrictions'),
                Type.Literal('is_formula_field'),
                Type.Literal('is_global_to_workspace'),
                Type.Literal('is_lookup_field'),
                Type.Literal('is_value_read_only'),
                Type.Literal('multi_enum_values'),
                Type.Literal('multi_enum_values.color'),
                Type.Literal('multi_enum_values.enabled'),
                Type.Literal('multi_enum_values.name'),
                Type.Literal('name'),
                Type.Literal('number_value'),
                Type.Literal('people_value'),
                Type.Literal('people_value.name'),
                Type.Literal('precision'),
                Type.Literal('privacy_setting'),
                Type.Literal('reference_value'),
                Type.Literal('reference_value.name'),
                Type.Literal('representation_type'),
                Type.Literal('resource_subtype'),
                Type.Literal('text_value'),
                Type.Literal('type'),
              ]),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CustomFieldResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ custom_field_gid: Type.String() }))),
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
                Type.Literal('asana_created_field'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('currency_code'),
                Type.Literal('custom_label'),
                Type.Literal('custom_label_position'),
                Type.Literal('date_value'),
                Type.Literal('date_value.date'),
                Type.Literal('date_value.date_time'),
                Type.Literal('default_access_level'),
                Type.Literal('description'),
                Type.Literal('display_value'),
                Type.Literal('enabled'),
                Type.Literal('enum_options'),
                Type.Literal('enum_options.color'),
                Type.Literal('enum_options.enabled'),
                Type.Literal('enum_options.name'),
                Type.Literal('enum_value'),
                Type.Literal('enum_value.color'),
                Type.Literal('enum_value.enabled'),
                Type.Literal('enum_value.name'),
                Type.Literal('format'),
                Type.Literal('has_notifications_enabled'),
                Type.Literal('html_text_value'),
                Type.Literal('id_prefix'),
                Type.Literal('input_restrictions'),
                Type.Literal('is_formula_field'),
                Type.Literal('is_global_to_workspace'),
                Type.Literal('is_lookup_field'),
                Type.Literal('is_value_read_only'),
                Type.Literal('multi_enum_values'),
                Type.Literal('multi_enum_values.color'),
                Type.Literal('multi_enum_values.enabled'),
                Type.Literal('multi_enum_values.name'),
                Type.Literal('name'),
                Type.Literal('number_value'),
                Type.Literal('people_value'),
                Type.Literal('people_value.name'),
                Type.Literal('precision'),
                Type.Literal('privacy_setting'),
                Type.Literal('reference_value'),
                Type.Literal('reference_value.name'),
                Type.Literal('representation_type'),
                Type.Literal('resource_subtype'),
                Type.Literal('text_value'),
                Type.Literal('type'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CustomFieldRequestSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ custom_field_gid: Type.String() }))),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(EnumOptionSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ custom_field_gid: Type.String() }))),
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
              Type.Union([Type.Literal('color'), Type.Literal('enabled'), Type.Literal('name')]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(EnumOptionRequestSchema) })),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(EnumOptionSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ custom_field_gid: Type.String() }))),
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
              Type.Union([Type.Literal('color'), Type.Literal('enabled'), Type.Literal('name')]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(EnumOptionInsertRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
