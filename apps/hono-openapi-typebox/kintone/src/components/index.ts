import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const AppAclGetRightSchema = Type.Object(
  {
    recordImportable: Type.Optional(Type.Boolean()),
    appEditable: Type.Optional(Type.Boolean()),
    recordExportable: Type.Optional(Type.Boolean()),
    recordAddable: Type.Optional(Type.Boolean()),
    recordViewable: Type.Optional(Type.Boolean()),
    recordEditable: Type.Optional(Type.Boolean()),
    includeSubs: Type.Optional(Type.Boolean()),
    recordDeletable: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('GROUP'),
            Type.Literal('CREATOR'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'AppAclGetRight' },
)

export type AppAclGetRight = Static<typeof AppAclGetRightSchema>

export const AppAclPutRightSchema = Type.Object(
  {
    recordImportable: Type.Optional(
      Type.Boolean({
        description:
          'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
      }),
    ),
    appEditable: Type.Optional(
      Type.Boolean({
        description:
          "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
      }),
    ),
    recordExportable: Type.Optional(
      Type.Boolean({
        description:
          'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
      }),
    ),
    recordAddable: Type.Optional(
      Type.Boolean({
        description:
          'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
      }),
    ),
    recordViewable: Type.Optional(
      Type.Boolean({
        description:
          'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
      }),
    ),
    recordEditable: Type.Optional(
      Type.Boolean({
        description:
          'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
      }),
    ),
    recordDeletable: Type.Optional(
      Type.Boolean({
        description:
          'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
      }),
    ),
    includeSubs: Type.Optional(
      Type.Boolean({
        description:
          'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
      }),
    ),
    entity: Type.Object(
      {
        code: Type.Optional(
          Type.String({
            description:
              'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
          }),
        ),
        type: Type.Union(
          [
            Type.Literal('USER'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('GROUP'),
            Type.Literal('CREATOR'),
          ],
          {
            description:
              'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
          },
        ),
      },
      { description: 'An object containing data of the entity the permission is granted to.' },
    ),
  },
  { ref: 'AppAclPutRight' },
)

export type AppAclPutRight = Static<typeof AppAclPutRightSchema>

export const AppActionsGetUrlMappingSchema = Type.Object(
  { destField: Type.Optional(Type.String()), srcType: Type.Optional(Type.Literal('RECORD_URL')) },
  { ref: 'AppActionsGetUrlMapping' },
)

export type AppActionsGetUrlMapping = Static<typeof AppActionsGetUrlMappingSchema>

export const AppActionsGetFieldMappingSchema = Type.Object(
  {
    destField: Type.Optional(Type.String()),
    srcType: Type.Optional(Type.Literal('FIELD')),
    srcField: Type.Optional(Type.String()),
  },
  { ref: 'AppActionsGetFieldMapping' },
)

export type AppActionsGetFieldMapping = Static<typeof AppActionsGetFieldMappingSchema>

export const AppActionsGetEntitySchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('USER'), Type.Literal('GROUP'), Type.Literal('ORGANIZATION')]),
    ),
  },
  { ref: 'AppActionsGetEntity' },
)

export type AppActionsGetEntity = Static<typeof AppActionsGetEntitySchema>

export const AppActionsGetActionSchema = Type.Object(
  {
    mappings: Type.Optional(
      Type.Array(Type.Union([AppActionsGetUrlMappingSchema, AppActionsGetFieldMappingSchema])),
    ),
    entities: Type.Optional(Type.Array(AppActionsGetEntitySchema)),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    filterCond: Type.Optional(Type.String()),
    destApp: Type.Optional(
      Type.Object({ app: Type.Optional(Type.Integer()), code: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'AppActionsGetAction' },
)

export type AppActionsGetAction = Static<typeof AppActionsGetActionSchema>

export const AppCustomizeGetFileContentFormSchema = Type.Object(
  {
    file: Type.Object({
      size: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      fileKey: Type.String(),
      contentType: Type.Optional(Type.String()),
    }),
    type: Type.Union([Type.Literal('URL'), Type.Literal('FILE')]),
  },
  { ref: 'AppCustomizeGetFileContentForm' },
)

export type AppCustomizeGetFileContentForm = Static<typeof AppCustomizeGetFileContentFormSchema>

export const AppCustomizeGetUrlContentFormSchema = Type.Object(
  { type: Type.Union([Type.Literal('URL'), Type.Literal('FILE')]), url: Type.String() },
  { ref: 'AppCustomizeGetUrlContentForm' },
)

export type AppCustomizeGetUrlContentForm = Static<typeof AppCustomizeGetUrlContentFormSchema>

export const AppFormFieldsGetCalcFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    unit: Type.Optional(Type.String({ maxLength: 128 })),
    expression: Type.Optional(Type.String()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    format: Type.Optional(
      Type.Union([
        Type.Literal('NUMBER'),
        Type.Literal('NUMBER_DIGIT'),
        Type.Literal('DATETIME'),
        Type.Literal('DATE'),
        Type.Literal('TIME'),
        Type.Literal('HOUR_MINUTE'),
        Type.Literal('DAY_HOUR_MINUTE'),
      ]),
    ),
    unitPosition: Type.Optional(Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')])),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    displayScale: Type.Optional(Type.Integer()),
    hideExpression: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetCalcFieldForm' },
)

export type AppFormFieldsGetCalcFieldForm = Static<typeof AppFormFieldsGetCalcFieldFormSchema>

export const AppFormFieldsGetCategoryFieldFormSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetCategoryFieldForm' },
)

export type AppFormFieldsGetCategoryFieldForm = Static<
  typeof AppFormFieldsGetCategoryFieldFormSchema
>

export const AppFormFieldsGetDateFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    unique: Type.Optional(Type.Boolean()),
    defaultNowValue: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetDateFieldForm' },
)

export type AppFormFieldsGetDateFieldForm = Static<typeof AppFormFieldsGetDateFieldFormSchema>

export const AppFormFieldsGetDatetimeFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    unique: Type.Optional(Type.Boolean()),
    defaultNowValue: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetDatetimeFieldForm' },
)

export type AppFormFieldsGetDatetimeFieldForm = Static<
  typeof AppFormFieldsGetDatetimeFieldFormSchema
>

export const AppFormFieldsGetDecimalFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    maxValue: Type.Optional(Type.Integer()),
    defaultValue: Type.Optional(Type.String({ maxLength: 1000 })),
    unitPosition: Type.Optional(Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')])),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
    minValue: Type.Optional(Type.Integer()),
    unit: Type.Optional(Type.String({ maxLength: 128 })),
    unique: Type.Optional(Type.Boolean()),
    displayScale: Type.Optional(Type.Integer()),
    digit: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetDecimalFieldForm' },
)

export type AppFormFieldsGetDecimalFieldForm = Static<typeof AppFormFieldsGetDecimalFieldFormSchema>

export const AppFormFieldsGetEditorFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetEditorFieldForm' },
)

export type AppFormFieldsGetEditorFieldForm = Static<typeof AppFormFieldsGetEditorFieldFormSchema>

export const AppFormFieldsGetEntityFormSchema = Type.Object(
  {
    code: Type.String(),
    type: Type.Union([
      Type.Literal('USER'),
      Type.Literal('ORGANIZATION'),
      Type.Literal('GROUP'),
      Type.Literal('FUNCTION'),
    ]),
  },
  { ref: 'AppFormFieldsGetEntityForm' },
)

export type AppFormFieldsGetEntityForm = Static<typeof AppFormFieldsGetEntityFormSchema>

export const AppFormFieldsGetFieldMappingFormSchema = Type.Object(
  { relatedField: Type.Optional(Type.String()), field: Type.Optional(Type.String()) },
  { ref: 'AppFormFieldsGetFieldMappingForm' },
)

export type AppFormFieldsGetFieldMappingForm = Static<typeof AppFormFieldsGetFieldMappingFormSchema>

export const AppFormFieldsGetFileFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    thumbnailSize: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetFileFieldForm' },
)

export type AppFormFieldsGetFileFieldForm = Static<typeof AppFormFieldsGetFileFieldFormSchema>

export const AppFormFieldsGetGroupFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    openGroup: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetGroupFieldForm' },
)

export type AppFormFieldsGetGroupFieldForm = Static<typeof AppFormFieldsGetGroupFieldFormSchema>

export const AppFormFieldsGetGroupSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    entities: Type.Optional(Type.Array(AppFormFieldsGetEntityFormSchema)),
    defaultValue: Type.Optional(Type.Array(AppFormFieldsGetEntityFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetGroupSelectFieldForm' },
)

export type AppFormFieldsGetGroupSelectFieldForm = Static<
  typeof AppFormFieldsGetGroupSelectFieldFormSchema
>

export const AppFormFieldsGetLinkFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    protocol: Type.Optional(
      Type.Union([Type.Literal('WEB'), Type.Literal('CALL'), Type.Literal('MAIL')]),
    ),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    minLength: Type.Optional(Type.Integer()),
    unique: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    maxLength: Type.Optional(Type.Integer()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetLinkFieldForm' },
)

export type AppFormFieldsGetLinkFieldForm = Static<typeof AppFormFieldsGetLinkFieldFormSchema>

export const AppFormFieldsGetLookupFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    lookup: Type.Optional(
      Type.Union([
        Type.Object({
          lookupPickerFields: Type.Optional(Type.Array(Type.String())),
          relatedKeyField: Type.Optional(Type.String()),
          relatedApp: Type.Optional(
            Type.Object({ app: Type.Optional(Type.Integer()), code: Type.Optional(Type.String()) }),
          ),
          fieldMappings: Type.Optional(Type.Array(AppFormFieldsGetFieldMappingFormSchema)),
          sort: Type.Optional(Type.String()),
          filterCond: Type.Optional(Type.String()),
        }),
        Type.Null(),
      ]),
    ),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetLookupFieldForm' },
)

export type AppFormFieldsGetLookupFieldForm = Static<typeof AppFormFieldsGetLookupFieldFormSchema>

export const AppFormFieldsGetModifiedAtFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
  },
  { ref: 'AppFormFieldsGetModifiedAtFieldForm' },
)

export type AppFormFieldsGetModifiedAtFieldForm = Static<
  typeof AppFormFieldsGetModifiedAtFieldFormSchema
>

export const AppFormFieldsGetModifierFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
  },
  { ref: 'AppFormFieldsGetModifierFieldForm' },
)

export type AppFormFieldsGetModifierFieldForm = Static<
  typeof AppFormFieldsGetModifierFieldFormSchema
>

export const AppFormFieldsGetOptionFormSchema = Type.Object(
  { index: Type.Integer(), label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })) },
  { ref: 'AppFormFieldsGetOptionForm' },
)

export type AppFormFieldsGetOptionForm = Static<typeof AppFormFieldsGetOptionFormSchema>

export const AppFormFieldsGetMultipleCheckFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.Array(Type.String())),
    options: Type.Optional(Type.Record(Type.String(), AppFormFieldsGetOptionFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    align: Type.Optional(Type.Union([Type.Literal('HORIZONTAL'), Type.Literal('VERTICAL')])),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetMultipleCheckFieldForm' },
)

export type AppFormFieldsGetMultipleCheckFieldForm = Static<
  typeof AppFormFieldsGetMultipleCheckFieldFormSchema
>

export const AppFormFieldsGetMultipleLineTextFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetMultipleLineTextFieldForm' },
)

export type AppFormFieldsGetMultipleLineTextFieldForm = Static<
  typeof AppFormFieldsGetMultipleLineTextFieldFormSchema
>

export const AppFormFieldsGetMultipleSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.Array(Type.String())),
    options: Type.Optional(Type.Record(Type.String(), AppFormFieldsGetOptionFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetMultipleSelectFieldForm' },
)

export type AppFormFieldsGetMultipleSelectFieldForm = Static<
  typeof AppFormFieldsGetMultipleSelectFieldFormSchema
>

export const AppFormFieldsGetOrganizationSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    entities: Type.Optional(Type.Array(AppFormFieldsGetEntityFormSchema)),
    defaultValue: Type.Optional(Type.Array(AppFormFieldsGetEntityFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetOrganizationSelectFieldForm' },
)

export type AppFormFieldsGetOrganizationSelectFieldForm = Static<
  typeof AppFormFieldsGetOrganizationSelectFieldFormSchema
>

export const AppFormFieldsGetRecordIdFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
  },
  { ref: 'AppFormFieldsGetRecordIdFieldForm' },
)

export type AppFormFieldsGetRecordIdFieldForm = Static<
  typeof AppFormFieldsGetRecordIdFieldFormSchema
>

export const AppFormFieldsGetReferenceTableFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    referenceTable: Type.Optional(
      Type.Union([
        Type.Object({
          condition: Type.Optional(
            Type.Object({
              relatedField: Type.Optional(Type.String()),
              field: Type.Optional(Type.String()),
            }),
          ),
          size: Type.Optional(Type.Integer()),
          relatedApp: Type.Optional(
            Type.Object({ app: Type.Optional(Type.Integer()), code: Type.Optional(Type.String()) }),
          ),
          sort: Type.Optional(Type.String()),
          filterCond: Type.Optional(Type.String()),
          displayFields: Type.Optional(Type.Array(Type.String())),
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AppFormFieldsGetReferenceTableFieldForm' },
)

export type AppFormFieldsGetReferenceTableFieldForm = Static<
  typeof AppFormFieldsGetReferenceTableFieldFormSchema
>

export const AppFormFieldsGetSingleCheckFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    options: Type.Optional(Type.Record(Type.String(), AppFormFieldsGetOptionFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    align: Type.Optional(Type.Union([Type.Literal('HORIZONTAL'), Type.Literal('VERTICAL')])),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetSingleCheckFieldForm' },
)

export type AppFormFieldsGetSingleCheckFieldForm = Static<
  typeof AppFormFieldsGetSingleCheckFieldFormSchema
>

export const AppFormFieldsGetSingleLineTextFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    expression: Type.Optional(Type.String()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    minLength: Type.Optional(Type.Integer()),
    unique: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    maxLength: Type.Optional(Type.Integer()),
    hideExpression: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetSingleLineTextFieldForm' },
)

export type AppFormFieldsGetSingleLineTextFieldForm = Static<
  typeof AppFormFieldsGetSingleLineTextFieldFormSchema
>

export const AppFormFieldsGetSingleSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String({ maxLength: 128 })),
    options: Type.Optional(Type.Record(Type.String(), AppFormFieldsGetOptionFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetSingleSelectFieldForm' },
)

export type AppFormFieldsGetSingleSelectFieldForm = Static<
  typeof AppFormFieldsGetSingleSelectFieldFormSchema
>

export const AppFormFieldsGetStatusAssigneeFieldFormSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetStatusAssigneeFieldForm' },
)

export type AppFormFieldsGetStatusAssigneeFieldForm = Static<
  typeof AppFormFieldsGetStatusAssigneeFieldFormSchema
>

export const AppFormFieldsGetStatusFieldFormSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetStatusFieldForm' },
)

export type AppFormFieldsGetStatusFieldForm = Static<typeof AppFormFieldsGetStatusFieldFormSchema>

export const AppFormFieldsGetTimeFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    defaultNowValue: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetTimeFieldForm' },
)

export type AppFormFieldsGetTimeFieldForm = Static<typeof AppFormFieldsGetTimeFieldFormSchema>

export const AppFormFieldsGetUserSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    entities: Type.Optional(Type.Array(AppFormFieldsGetEntityFormSchema)),
    defaultValue: Type.Optional(Type.Array(AppFormFieldsGetEntityFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppFormFieldsGetUserSelectFieldForm' },
)

export type AppFormFieldsGetUserSelectFieldForm = Static<
  typeof AppFormFieldsGetUserSelectFieldFormSchema
>

export const AppFormFieldsGetTableFormSchema = Type.Cyclic(
  {
    AppFormFieldsGetTableFormSchema: Type.Object({
      noLabel: Type.Optional(Type.Boolean()),
      code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Union([
            AppFormFieldsGetCalcFieldFormSchema,
            AppFormFieldsGetCategoryFieldFormSchema,
            AppFormFieldsGetDateFieldFormSchema,
            AppFormFieldsGetDatetimeFieldFormSchema,
            AppFormFieldsGetDecimalFieldFormSchema,
            AppFormFieldsGetEditorFieldFormSchema,
            AppFormFieldsGetFileFieldFormSchema,
            AppFormFieldsGetGroupFieldFormSchema,
            AppFormFieldsGetGroupSelectFieldFormSchema,
            AppFormFieldsGetLinkFieldFormSchema,
            AppFormFieldsGetLookupFieldFormSchema,
            AppFormFieldsGetModifiedAtFieldFormSchema,
            AppFormFieldsGetModifierFieldFormSchema,
            AppFormFieldsGetMultipleCheckFieldFormSchema,
            AppFormFieldsGetMultipleLineTextFieldFormSchema,
            AppFormFieldsGetMultipleSelectFieldFormSchema,
            AppFormFieldsGetOrganizationSelectFieldFormSchema,
            AppFormFieldsGetRecordIdFieldFormSchema,
            AppFormFieldsGetReferenceTableFieldFormSchema,
            AppFormFieldsGetSingleCheckFieldFormSchema,
            AppFormFieldsGetSingleLineTextFieldFormSchema,
            AppFormFieldsGetSingleSelectFieldFormSchema,
            AppFormFieldsGetStatusAssigneeFieldFormSchema,
            AppFormFieldsGetStatusFieldFormSchema,
            Type.Ref('AppFormFieldsGetTableFormSchema'),
            AppFormFieldsGetTimeFieldFormSchema,
            AppFormFieldsGetUserSelectFieldFormSchema,
          ]),
        ),
      ),
      type: Type.Union([
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ]),
    }),
  },
  'AppFormFieldsGetTableFormSchema',
  { ref: 'AppFormFieldsGetTableForm' },
)

export type AppFormFieldsGetTableForm = Static<typeof AppFormFieldsGetTableFormSchema>

export const AppFormLayoutGetCalcFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetCalcField' },
)

export type AppFormLayoutGetCalcField = Static<typeof AppFormLayoutGetCalcFieldSchema>

export const AppFormLayoutGetCreatedAtFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetCreatedAtField' },
)

export type AppFormLayoutGetCreatedAtField = Static<typeof AppFormLayoutGetCreatedAtFieldSchema>

export const AppFormLayoutGetCreatorFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetCreatorField' },
)

export type AppFormLayoutGetCreatorField = Static<typeof AppFormLayoutGetCreatorFieldSchema>

export const AppFormLayoutGetDateFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetDateField' },
)

export type AppFormLayoutGetDateField = Static<typeof AppFormLayoutGetDateFieldSchema>

export const AppFormLayoutGetDatetimeFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetDatetimeField' },
)

export type AppFormLayoutGetDatetimeField = Static<typeof AppFormLayoutGetDatetimeFieldSchema>

export const AppFormLayoutGetDecimalFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetDecimalField' },
)

export type AppFormLayoutGetDecimalField = Static<typeof AppFormLayoutGetDecimalFieldSchema>

export const AppFormLayoutGetEditorFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(
      Type.Object({
        innerHeight: Type.Optional(Type.Integer()),
        width: Type.Optional(Type.Integer()),
      }),
    ),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetEditorField' },
)

export type AppFormLayoutGetEditorField = Static<typeof AppFormLayoutGetEditorFieldSchema>

export const AppFormLayoutGetFileFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetFileField' },
)

export type AppFormLayoutGetFileField = Static<typeof AppFormLayoutGetFileFieldSchema>

export const AppFormLayoutGetLabelFieldSchema = Type.Object(
  {
    elementId: Type.Optional(Type.String({ maxLength: 64 })),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    label: Type.Optional(Type.String()),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetLabelField' },
)

export type AppFormLayoutGetLabelField = Static<typeof AppFormLayoutGetLabelFieldSchema>

export const AppFormLayoutGetSingleLineTextFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetSingleLineTextField' },
)

export type AppFormLayoutGetSingleLineTextField = Static<
  typeof AppFormLayoutGetSingleLineTextFieldSchema
>

export const AppFormLayoutGetMultipleLineTextFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(
      Type.Object({
        innerHeight: Type.Optional(Type.Integer()),
        width: Type.Optional(Type.Integer()),
      }),
    ),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetMultipleLineTextField' },
)

export type AppFormLayoutGetMultipleLineTextField = Static<
  typeof AppFormLayoutGetMultipleLineTextFieldSchema
>

export const AppFormLayoutGetMultipleCheckFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetMultipleCheckField' },
)

export type AppFormLayoutGetMultipleCheckField = Static<
  typeof AppFormLayoutGetMultipleCheckFieldSchema
>

export const AppFormLayoutGetSingleCheckFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetSingleCheckField' },
)

export type AppFormLayoutGetSingleCheckField = Static<typeof AppFormLayoutGetSingleCheckFieldSchema>

export const AppFormLayoutGetSingleSelectFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetSingleSelectField' },
)

export type AppFormLayoutGetSingleSelectField = Static<
  typeof AppFormLayoutGetSingleSelectFieldSchema
>

export const AppFormLayoutGetMultipleSelectFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetMultipleSelectField' },
)

export type AppFormLayoutGetMultipleSelectField = Static<
  typeof AppFormLayoutGetMultipleSelectFieldSchema
>

export const AppFormLayoutGetTimeFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetTimeField' },
)

export type AppFormLayoutGetTimeField = Static<typeof AppFormLayoutGetTimeFieldSchema>

export const AppFormLayoutGetUserSelectFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetUserSelectField' },
)

export type AppFormLayoutGetUserSelectField = Static<typeof AppFormLayoutGetUserSelectFieldSchema>

export const AppFormLayoutGetLinkFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetLinkField' },
)

export type AppFormLayoutGetLinkField = Static<typeof AppFormLayoutGetLinkFieldSchema>

export const AppFormLayoutGetLookupFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetLookupField' },
)

export type AppFormLayoutGetLookupField = Static<typeof AppFormLayoutGetLookupFieldSchema>

export const AppFormLayoutGetReferenceTableFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetReferenceTableField' },
)

export type AppFormLayoutGetReferenceTableField = Static<
  typeof AppFormLayoutGetReferenceTableFieldSchema
>

export const AppFormLayoutGetSpacerFieldSchema = Type.Object(
  {
    elementId: Type.Optional(Type.String({ maxLength: 64 })),
    size: Type.Optional(
      Type.Object({ width: Type.Optional(Type.Integer()), height: Type.Optional(Type.Integer()) }),
    ),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetSpacerField' },
)

export type AppFormLayoutGetSpacerField = Static<typeof AppFormLayoutGetSpacerFieldSchema>

export const AppFormLayoutGetHrFieldSchema = Type.Object(
  {
    elementId: Type.Optional(Type.String({ maxLength: 64 })),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetHrField' },
)

export type AppFormLayoutGetHrField = Static<typeof AppFormLayoutGetHrFieldSchema>

export const AppFormLayoutGetRecordIdFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetRecordIdField' },
)

export type AppFormLayoutGetRecordIdField = Static<typeof AppFormLayoutGetRecordIdFieldSchema>

export const AppFormLayoutGetModifierFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetModifierField' },
)

export type AppFormLayoutGetModifierField = Static<typeof AppFormLayoutGetModifierFieldSchema>

export const AppFormLayoutGetModifiedAtFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'AppFormLayoutGetModifiedAtField' },
)

export type AppFormLayoutGetModifiedAtField = Static<typeof AppFormLayoutGetModifiedAtFieldSchema>

export const AppFormLayoutGetRowSchema = Type.Object(
  {
    fields: Type.Array(
      Type.Union([
        AppFormLayoutGetLabelFieldSchema,
        AppFormLayoutGetSingleLineTextFieldSchema,
        AppFormLayoutGetMultipleLineTextFieldSchema,
        AppFormLayoutGetEditorFieldSchema,
        AppFormLayoutGetDecimalFieldSchema,
        AppFormLayoutGetCalcFieldSchema,
        AppFormLayoutGetMultipleCheckFieldSchema,
        AppFormLayoutGetSingleCheckFieldSchema,
        AppFormLayoutGetSingleSelectFieldSchema,
        AppFormLayoutGetMultipleSelectFieldSchema,
        AppFormLayoutGetFileFieldSchema,
        AppFormLayoutGetDateFieldSchema,
        AppFormLayoutGetDatetimeFieldSchema,
        AppFormLayoutGetTimeFieldSchema,
        AppFormLayoutGetUserSelectFieldSchema,
        AppFormLayoutGetLinkFieldSchema,
        AppFormLayoutGetLookupFieldSchema,
        AppFormLayoutGetReferenceTableFieldSchema,
        AppFormLayoutGetSpacerFieldSchema,
        AppFormLayoutGetHrFieldSchema,
        AppFormLayoutGetRecordIdFieldSchema,
        AppFormLayoutGetCreatorFieldSchema,
        AppFormLayoutGetCreatedAtFieldSchema,
        AppFormLayoutGetModifierFieldSchema,
        AppFormLayoutGetModifiedAtFieldSchema,
      ]),
    ),
    type: Type.Union([Type.Literal('ROW'), Type.Literal('SUBTABLE'), Type.Literal('GROUP')]),
  },
  { ref: 'AppFormLayoutGetRow' },
)

export type AppFormLayoutGetRow = Static<typeof AppFormLayoutGetRowSchema>

export const AppFormLayoutGetGroupRowSchema = Type.Object(
  {
    layout: Type.Optional(Type.Array(AppFormLayoutGetRowSchema)),
    code: Type.String({ maxLength: 128 }),
    type: Type.Union([Type.Literal('ROW'), Type.Literal('SUBTABLE'), Type.Literal('GROUP')]),
  },
  { ref: 'AppFormLayoutGetGroupRow' },
)

export type AppFormLayoutGetGroupRow = Static<typeof AppFormLayoutGetGroupRowSchema>

export const AppFormLayoutGetSubtableRowSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    fields: Type.Array(
      Type.Union([
        AppFormLayoutGetLabelFieldSchema,
        AppFormLayoutGetSingleLineTextFieldSchema,
        AppFormLayoutGetMultipleLineTextFieldSchema,
        AppFormLayoutGetEditorFieldSchema,
        AppFormLayoutGetDecimalFieldSchema,
        AppFormLayoutGetCalcFieldSchema,
        AppFormLayoutGetMultipleCheckFieldSchema,
        AppFormLayoutGetSingleCheckFieldSchema,
        AppFormLayoutGetSingleSelectFieldSchema,
        AppFormLayoutGetMultipleSelectFieldSchema,
        AppFormLayoutGetFileFieldSchema,
        AppFormLayoutGetDateFieldSchema,
        AppFormLayoutGetDatetimeFieldSchema,
        AppFormLayoutGetTimeFieldSchema,
        AppFormLayoutGetUserSelectFieldSchema,
        AppFormLayoutGetLinkFieldSchema,
        AppFormLayoutGetLookupFieldSchema,
        AppFormLayoutGetReferenceTableFieldSchema,
        AppFormLayoutGetSpacerFieldSchema,
        AppFormLayoutGetHrFieldSchema,
        AppFormLayoutGetRecordIdFieldSchema,
        AppFormLayoutGetCreatorFieldSchema,
        AppFormLayoutGetCreatedAtFieldSchema,
        AppFormLayoutGetModifierFieldSchema,
        AppFormLayoutGetModifiedAtFieldSchema,
      ]),
    ),
    type: Type.Union([Type.Literal('ROW'), Type.Literal('SUBTABLE'), Type.Literal('GROUP')]),
  },
  { ref: 'AppFormLayoutGetSubtableRow' },
)

export type AppFormLayoutGetSubtableRow = Static<typeof AppFormLayoutGetSubtableRowSchema>

export const AppNotificationsGeneralGetNotificationSchema = Type.Object(
  {
    recordEdited: Type.Optional(Type.Boolean()),
    recordAdded: Type.Optional(Type.Boolean()),
    statusChanged: Type.Optional(Type.Boolean()),
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ]),
        ),
      }),
    ),
    fileImported: Type.Optional(Type.Boolean()),
    commentAdded: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppNotificationsGeneralGetNotification' },
)

export type AppNotificationsGeneralGetNotification = Static<
  typeof AppNotificationsGeneralGetNotificationSchema
>

export const AppNotificationsPerRecordGetTargetSchema = Type.Object(
  {
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'AppNotificationsPerRecordGetTarget' },
)

export type AppNotificationsPerRecordGetTarget = Static<
  typeof AppNotificationsPerRecordGetTargetSchema
>

export const AppNotificationsPerRecordGetNotificationSchema = Type.Object(
  {
    filterCond: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    targets: Type.Optional(Type.Array(AppNotificationsPerRecordGetTargetSchema)),
  },
  { ref: 'AppNotificationsPerRecordGetNotification' },
)

export type AppNotificationsPerRecordGetNotification = Static<
  typeof AppNotificationsPerRecordGetNotificationSchema
>

export const AppNotificationsReminderGetTimingRelativeSchema = Type.Object(
  {
    hoursLater: Type.Optional(Type.Integer()),
    code: Type.Optional(Type.String()),
    daysLater: Type.Optional(Type.Integer()),
  },
  { ref: 'AppNotificationsReminderGetTimingRelative' },
)

export type AppNotificationsReminderGetTimingRelative = Static<
  typeof AppNotificationsReminderGetTimingRelativeSchema
>

export const AppNotificationsReminderGetTimingAbsoluteSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    time: Type.Optional(Type.String()),
    daysLater: Type.Optional(Type.Integer()),
  },
  { ref: 'AppNotificationsReminderGetTimingAbsolute' },
)

export type AppNotificationsReminderGetTimingAbsolute = Static<
  typeof AppNotificationsReminderGetTimingAbsoluteSchema
>

export const AppNotificationsReminderGetTargetSchema = Type.Object(
  {
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'AppNotificationsReminderGetTarget' },
)

export type AppNotificationsReminderGetTarget = Static<
  typeof AppNotificationsReminderGetTargetSchema
>

export const AppNotificationsReminderGetNotificationSchema = Type.Object(
  {
    timing: Type.Optional(
      Type.Union([
        AppNotificationsReminderGetTimingRelativeSchema,
        AppNotificationsReminderGetTimingAbsoluteSchema,
      ]),
    ),
    filterCond: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    targets: Type.Optional(Type.Array(AppNotificationsReminderGetTargetSchema)),
  },
  { ref: 'AppNotificationsReminderGetNotification' },
)

export type AppNotificationsReminderGetNotification = Static<
  typeof AppNotificationsReminderGetNotificationSchema
>

export const AppPluginsGetPluginFormSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppPluginsGetPluginForm' },
)

export type AppPluginsGetPluginForm = Static<typeof AppPluginsGetPluginFormSchema>

export const AppReportsGetFieldAggregationSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('SUM'),
        Type.Literal('AVERAGE'),
        Type.Literal('MAX'),
        Type.Literal('MIN'),
      ]),
    ),
  },
  { ref: 'AppReportsGetFieldAggregation' },
)

export type AppReportsGetFieldAggregation = Static<typeof AppReportsGetFieldAggregationSchema>

export const AppReportsGetGroupSchema = Type.Object(
  { code: Type.Optional(Type.String()) },
  { ref: 'AppReportsGetGroup' },
)

export type AppReportsGetGroup = Static<typeof AppReportsGetGroupSchema>

export const AppReportsGetGroupDateSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    per: Type.Optional(
      Type.Union([
        Type.Literal('YEAR'),
        Type.Literal('QUARTER'),
        Type.Literal('MONTH'),
        Type.Literal('WEEK'),
        Type.Literal('DAY'),
      ]),
    ),
  },
  { ref: 'AppReportsGetGroupDate' },
)

export type AppReportsGetGroupDate = Static<typeof AppReportsGetGroupDateSchema>

export const AppReportsGetGroupDateTimeSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    per: Type.Optional(
      Type.Union([
        Type.Literal('YEAR'),
        Type.Literal('QUARTER'),
        Type.Literal('MONTH'),
        Type.Literal('WEEK'),
        Type.Literal('DAY'),
        Type.Literal('HOUR'),
        Type.Literal('MINUTE'),
      ]),
    ),
  },
  { ref: 'AppReportsGetGroupDateTime' },
)

export type AppReportsGetGroupDateTime = Static<typeof AppReportsGetGroupDateTimeSchema>

export const AppReportsGetGroupTimeSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    per: Type.Optional(Type.Union([Type.Literal('HOUR'), Type.Literal('MINUTE')])),
  },
  { ref: 'AppReportsGetGroupTime' },
)

export type AppReportsGetGroupTime = Static<typeof AppReportsGetGroupTimeSchema>

export const AppReportsGetPeriodDaySchema = Type.Object(
  { time: Type.Optional(Type.String()), every: Type.Optional(Type.Literal('DAY')) },
  { ref: 'AppReportsGetPeriodDay' },
)

export type AppReportsGetPeriodDay = Static<typeof AppReportsGetPeriodDaySchema>

export const AppReportsGetPeriodHourSchema = Type.Object(
  { every: Type.Optional(Type.Literal('HOUR')), minute: Type.Optional(Type.Integer()) },
  { ref: 'AppReportsGetPeriodHour' },
)

export type AppReportsGetPeriodHour = Static<typeof AppReportsGetPeriodHourSchema>

export const AppReportsGetPeriodMonthSchema = Type.Object(
  {
    dayOfMonth: Type.Optional(Type.String()),
    time: Type.Optional(Type.String()),
    every: Type.Optional(Type.Literal('MONTH')),
  },
  { ref: 'AppReportsGetPeriodMonth' },
)

export type AppReportsGetPeriodMonth = Static<typeof AppReportsGetPeriodMonthSchema>

export const AppReportsGetPeriodQuarterSchema = Type.Object(
  {
    dayOfMonth: Type.Optional(Type.String()),
    pattern: Type.Optional(
      Type.Union([
        Type.Literal('JAN_APR_JUL_OCT'),
        Type.Literal('FEB_MAY_AUG_NOV'),
        Type.Literal('MAR_JUN_SEP_DEC'),
      ]),
    ),
    time: Type.Optional(Type.String()),
    every: Type.Optional(Type.Literal('QUARTER')),
  },
  { ref: 'AppReportsGetPeriodQuarter' },
)

export type AppReportsGetPeriodQuarter = Static<typeof AppReportsGetPeriodQuarterSchema>

export const AppReportsGetPeriodWeekSchema = Type.Object(
  {
    dayOfWeek: Type.Optional(
      Type.Union([
        Type.Literal('MONDAY'),
        Type.Literal('TUESDAY'),
        Type.Literal('WEDNESDAY'),
        Type.Literal('THURSDAY'),
        Type.Literal('FRIDAY'),
        Type.Literal('SATURDAY'),
        Type.Literal('SUNDAY'),
      ]),
    ),
    time: Type.Optional(Type.String()),
    every: Type.Optional(Type.Literal('WEEK')),
  },
  { ref: 'AppReportsGetPeriodWeek' },
)

export type AppReportsGetPeriodWeek = Static<typeof AppReportsGetPeriodWeekSchema>

export const AppReportsGetPeriodYearSchema = Type.Object(
  {
    month: Type.Optional(Type.Integer()),
    dayOfMonth: Type.Optional(Type.Integer()),
    time: Type.Optional(Type.String()),
    every: Type.Optional(Type.Literal('YEAR')),
  },
  { ref: 'AppReportsGetPeriodYear' },
)

export type AppReportsGetPeriodYear = Static<typeof AppReportsGetPeriodYearSchema>

export const AppReportsGetRecordAggregationSchema = Type.Object(
  { type: Type.Optional(Type.Literal('COUNT')) },
  { ref: 'AppReportsGetRecordAggregation' },
)

export type AppReportsGetRecordAggregation = Static<typeof AppReportsGetRecordAggregationSchema>

export const AppReportsGetSortSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Union([
        Type.Literal('TOTAL'),
        Type.Literal('GROUP1'),
        Type.Literal('GROUP2'),
        Type.Literal('GROUP3'),
      ]),
    ),
    order: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
  },
  { ref: 'AppReportsGetSort' },
)

export type AppReportsGetSort = Static<typeof AppReportsGetSortSchema>

export const AppReportsGetReportSchema = Type.Object(
  {
    periodicReport: Type.Optional(
      Type.Union([
        Type.Object({
          period: Type.Optional(
            Type.Union([
              AppReportsGetPeriodYearSchema,
              AppReportsGetPeriodQuarterSchema,
              AppReportsGetPeriodMonthSchema,
              AppReportsGetPeriodWeekSchema,
              AppReportsGetPeriodDaySchema,
              AppReportsGetPeriodHourSchema,
            ]),
          ),
          active: Type.Optional(Type.Boolean()),
        }),
        Type.Null(),
      ]),
    ),
    chartType: Type.Optional(
      Type.Union([
        Type.Literal('PIE'),
        Type.Literal('LINE'),
        Type.Literal('SPLINE'),
        Type.Literal('TABLE'),
        Type.Literal('PIVOT_TABLE'),
        Type.Literal('BAR'),
        Type.Literal('COLUMN'),
        Type.Literal('AREA'),
        Type.Literal('SPLINE_AREA'),
      ]),
    ),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    groups: Type.Optional(
      Type.Array(
        Type.Union([
          AppReportsGetGroupSchema,
          AppReportsGetGroupDateTimeSchema,
          AppReportsGetGroupDateSchema,
          AppReportsGetGroupTimeSchema,
        ]),
      ),
    ),
    id: Type.Optional(Type.Integer()),
    filterCond: Type.Optional(Type.String()),
    aggregations: Type.Optional(
      Type.Array(
        Type.Union([AppReportsGetRecordAggregationSchema, AppReportsGetFieldAggregationSchema]),
      ),
    ),
    sorts: Type.Optional(Type.Array(AppReportsGetSortSchema)),
  },
  { ref: 'AppReportsGetReport' },
)

export type AppReportsGetReport = Static<typeof AppReportsGetReportSchema>

export const AppReportsGetReportWithChartModeSchema = Type.Object(
  {
    periodicReport: Type.Optional(
      Type.Union([
        Type.Object({
          period: Type.Optional(
            Type.Union([
              AppReportsGetPeriodYearSchema,
              AppReportsGetPeriodQuarterSchema,
              AppReportsGetPeriodMonthSchema,
              AppReportsGetPeriodWeekSchema,
              AppReportsGetPeriodDaySchema,
              AppReportsGetPeriodHourSchema,
            ]),
          ),
          active: Type.Optional(Type.Boolean()),
        }),
        Type.Null(),
      ]),
    ),
    chartType: Type.Optional(
      Type.Union([
        Type.Literal('PIE'),
        Type.Literal('LINE'),
        Type.Literal('SPLINE'),
        Type.Literal('TABLE'),
        Type.Literal('PIVOT_TABLE'),
        Type.Literal('BAR'),
        Type.Literal('COLUMN'),
        Type.Literal('AREA'),
        Type.Literal('SPLINE_AREA'),
      ]),
    ),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    groups: Type.Optional(
      Type.Array(
        Type.Union([
          AppReportsGetGroupSchema,
          AppReportsGetGroupDateTimeSchema,
          AppReportsGetGroupDateSchema,
          AppReportsGetGroupTimeSchema,
        ]),
      ),
    ),
    id: Type.Optional(Type.Integer()),
    chartMode: Type.Optional(
      Type.Union([Type.Literal('NORMAL'), Type.Literal('STACKED'), Type.Literal('PERCENTAGE')]),
    ),
    filterCond: Type.Optional(Type.String()),
    aggregations: Type.Optional(
      Type.Array(
        Type.Union([AppReportsGetRecordAggregationSchema, AppReportsGetFieldAggregationSchema]),
      ),
    ),
    sorts: Type.Optional(Type.Array(AppReportsGetSortSchema)),
  },
  { ref: 'AppReportsGetReportWithChartMode' },
)

export type AppReportsGetReportWithChartMode = Static<typeof AppReportsGetReportWithChartModeSchema>

export const AppSettingsGetIconFileFormSchema = Type.Object(
  {
    file: Type.Object({
      size: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      fileKey: Type.String(),
      contentType: Type.Optional(Type.String()),
    }),
    type: Type.Union([Type.Literal('FILE'), Type.Literal('PRESET')]),
  },
  { ref: 'AppSettingsGetIconFileForm' },
)

export type AppSettingsGetIconFileForm = Static<typeof AppSettingsGetIconFileFormSchema>

export const AppSettingsGetIconPresetFormSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('FILE'), Type.Literal('PRESET')]),
    key: Type.Union([
      Type.Literal('APP1'),
      Type.Literal('APP2'),
      Type.Literal('APP3'),
      Type.Literal('APP4'),
      Type.Literal('APP5'),
      Type.Literal('APP6'),
      Type.Literal('APP7'),
      Type.Literal('APP8'),
      Type.Literal('APP9'),
      Type.Literal('APP10'),
      Type.Literal('APP11'),
      Type.Literal('APP12'),
      Type.Literal('APP13'),
      Type.Literal('APP14'),
      Type.Literal('APP15'),
      Type.Literal('APP16'),
      Type.Literal('APP17'),
      Type.Literal('APP18'),
      Type.Literal('APP19'),
      Type.Literal('APP20'),
      Type.Literal('APP21'),
      Type.Literal('APP22'),
      Type.Literal('APP23'),
      Type.Literal('APP24'),
      Type.Literal('APP25'),
      Type.Literal('APP26'),
      Type.Literal('APP27'),
      Type.Literal('APP28'),
      Type.Literal('APP29'),
      Type.Literal('APP30'),
      Type.Literal('APP31'),
      Type.Literal('APP32'),
      Type.Literal('APP33'),
      Type.Literal('APP34'),
      Type.Literal('APP35'),
      Type.Literal('APP36'),
      Type.Literal('APP37'),
      Type.Literal('APP38'),
      Type.Literal('APP39'),
      Type.Literal('APP40'),
      Type.Literal('APP41'),
      Type.Literal('APP42'),
      Type.Literal('APP43'),
      Type.Literal('APP44'),
      Type.Literal('APP45'),
      Type.Literal('APP46'),
      Type.Literal('APP47'),
      Type.Literal('APP48'),
      Type.Literal('APP49'),
      Type.Literal('APP50'),
      Type.Literal('APP51'),
      Type.Literal('APP52'),
      Type.Literal('APP53'),
      Type.Literal('APP54'),
      Type.Literal('APP55'),
      Type.Literal('APP56'),
      Type.Literal('APP57'),
      Type.Literal('APP58'),
      Type.Literal('APP59'),
      Type.Literal('APP60'),
      Type.Literal('APP61'),
      Type.Literal('APP62'),
      Type.Literal('APP63'),
      Type.Literal('APP64'),
      Type.Literal('APP65'),
      Type.Literal('APP66'),
      Type.Literal('APP67'),
      Type.Literal('APP68'),
      Type.Literal('APP69'),
      Type.Literal('APP70'),
      Type.Literal('APP71'),
      Type.Literal('APP72'),
      Type.Literal('APP73'),
      Type.Literal('APP74'),
      Type.Literal('APP75'),
      Type.Literal('APP76'),
      Type.Literal('APP77'),
      Type.Literal('APP78'),
      Type.Literal('APP79'),
      Type.Literal('APP80'),
      Type.Literal('APP81'),
      Type.Literal('APP82'),
      Type.Literal('APP83'),
      Type.Literal('APP84'),
      Type.Literal('APP85'),
      Type.Literal('APP86'),
      Type.Literal('APP87'),
      Type.Literal('APP88'),
      Type.Literal('APP89'),
      Type.Literal('APP90'),
    ]),
  },
  { ref: 'AppSettingsGetIconPresetForm' },
)

export type AppSettingsGetIconPresetForm = Static<typeof AppSettingsGetIconPresetFormSchema>

export const AppSettingsGetNumberPrecisionSchema = Type.Object(
  {
    roundingMode: Type.Optional(
      Type.Union([Type.Literal('HALF_EVEN'), Type.Literal('UP'), Type.Literal('DOWN')]),
    ),
    decimalPlaces: Type.Optional(Type.String()),
    digits: Type.Optional(Type.String()),
  },
  { ref: 'AppSettingsGetNumberPrecision' },
)

export type AppSettingsGetNumberPrecision = Static<typeof AppSettingsGetNumberPrecisionSchema>

export const AppSettingsGetTitleFieldSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    selectionMode: Type.Union([Type.Literal('AUTO'), Type.Literal('MANUAL')]),
  },
  { ref: 'AppSettingsGetTitleField' },
)

export type AppSettingsGetTitleField = Static<typeof AppSettingsGetTitleFieldSchema>

export const AppsGetAppWithSpaceIdFormSchema = Type.Object(
  {
    threadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    spaceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    creator: Type.Optional(
      Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
    ),
    code: Type.Optional(Type.String()),
    modifiedAt: Type.Optional(Type.String({ format: 'date-time' })),
    appId: Type.Optional(Type.String()),
    modifier: Type.Optional(
      Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
    ),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
  },
  { ref: 'AppsGetAppWithSpaceIdForm' },
)

export type AppsGetAppWithSpaceIdForm = Static<typeof AppsGetAppWithSpaceIdFormSchema>

export const AppsStatisticsGetAppFormSchema = Type.Object(
  {
    fieldCount: Type.Optional(Type.Integer()),
    creator: Type.Optional(
      Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
    ),
    customized: Type.Optional(Type.Boolean()),
    modifiedAt: Type.Optional(Type.String({ format: 'date-time' })),
    recordCount: Type.Optional(Type.Integer()),
    modifier: Type.Optional(
      Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
    ),
    apiTokenCount: Type.Optional(Type.Integer()),
    space: Type.Optional(
      Type.Object({ name: Type.Optional(Type.String()), id: Type.Optional(Type.Integer()) }),
    ),
    recordUpdatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    webhookCount: Type.Optional(Type.Integer()),
    dailyRequestCount: Type.Optional(Type.Integer()),
    appGroup: Type.Optional(Type.String()),
    storageUsage: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    status: Type.Optional(
      Type.Union([
        Type.Literal('NOT_ACTIVATED'),
        Type.Literal('ACTIVATED'),
        Type.Literal('CHANGED'),
      ]),
    ),
  },
  { ref: 'AppsStatisticsGetAppForm' },
)

export type AppsStatisticsGetAppForm = Static<typeof AppsStatisticsGetAppFormSchema>

export const AppStatusGetExecutableUserEntityFormSchema = Type.Object(
  {
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'AppStatusGetExecutableUserEntityForm' },
)

export type AppStatusGetExecutableUserEntityForm = Static<
  typeof AppStatusGetExecutableUserEntityFormSchema
>

export const AppStatusGetActionFormSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    executableUser: Type.Optional(
      Type.Object({
        entities: Type.Optional(Type.Array(AppStatusGetExecutableUserEntityFormSchema)),
      }),
    ),
    from: Type.Optional(Type.String()),
    to: Type.Optional(Type.String()),
    filterCond: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'AppStatusGetActionForm' },
)

export type AppStatusGetActionForm = Static<typeof AppStatusGetActionFormSchema>

export const AppStatusGetAssigneeEntityFormSchema = Type.Object(
  {
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
            Type.Literal('CREATOR'),
            Type.Literal('CUSTOM_FIELD'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'AppStatusGetAssigneeEntityForm' },
)

export type AppStatusGetAssigneeEntityForm = Static<typeof AppStatusGetAssigneeEntityFormSchema>

export const AppStatusGetStateFormSchema = Type.Object(
  {
    instructions: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    assignee: Type.Optional(
      Type.Object({
        entities: Type.Optional(Type.Array(AppStatusGetAssigneeEntityFormSchema)),
        type: Type.Optional(
          Type.Union([Type.Literal('ONE'), Type.Literal('ALL'), Type.Literal('ANY')]),
        ),
      }),
    ),
  },
  { ref: 'AppStatusGetStateForm' },
)

export type AppStatusGetStateForm = Static<typeof AppStatusGetStateFormSchema>

export const AppViewsGetBuiltinCalendarViewOutputFormSchema = Type.Object(
  {
    date: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    sort: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('LIST'), Type.Literal('CALENDAR'), Type.Literal('CUSTOM')]),
    ),
    filterCond: Type.Optional(Type.String()),
    builtinType: Type.Optional(Type.Literal('ASSIGNEE')),
  },
  { ref: 'AppViewsGetBuiltinCalendarViewOutputForm' },
)

export type AppViewsGetBuiltinCalendarViewOutputForm = Static<
  typeof AppViewsGetBuiltinCalendarViewOutputFormSchema
>

export const AppViewsGetBuiltinListViewOutputFormSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    sort: Type.Optional(Type.String()),
    fields: Type.Optional(Type.Array(Type.String())),
    type: Type.Optional(
      Type.Union([Type.Literal('LIST'), Type.Literal('CALENDAR'), Type.Literal('CUSTOM')]),
    ),
    filterCond: Type.Optional(Type.String()),
    builtinType: Type.Optional(Type.Literal('ASSIGNEE')),
  },
  { ref: 'AppViewsGetBuiltinListViewOutputForm' },
)

export type AppViewsGetBuiltinListViewOutputForm = Static<
  typeof AppViewsGetBuiltinListViewOutputFormSchema
>

export const AppViewsGetCalendarViewOutputFormSchema = Type.Object(
  {
    date: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    sort: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('LIST'), Type.Literal('CALENDAR'), Type.Literal('CUSTOM')]),
    ),
    filterCond: Type.Optional(Type.String()),
  },
  { ref: 'AppViewsGetCalendarViewOutputForm' },
)

export type AppViewsGetCalendarViewOutputForm = Static<
  typeof AppViewsGetCalendarViewOutputFormSchema
>

export const AppViewsGetCustomViewOutputFormSchema = Type.Object(
  {
    pager: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    html: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    sort: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('LIST'), Type.Literal('CALENDAR'), Type.Literal('CUSTOM')]),
    ),
    filterCond: Type.Optional(Type.String()),
    device: Type.Optional(Type.Union([Type.Literal('DESKTOP'), Type.Literal('ANY')])),
  },
  { ref: 'AppViewsGetCustomViewOutputForm' },
)

export type AppViewsGetCustomViewOutputForm = Static<typeof AppViewsGetCustomViewOutputFormSchema>

export const AppViewsGetListViewOutputFormSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    sort: Type.Optional(Type.String()),
    fields: Type.Optional(Type.Array(Type.String())),
    type: Type.Optional(
      Type.Union([Type.Literal('LIST'), Type.Literal('CALENDAR'), Type.Literal('CUSTOM')]),
    ),
    filterCond: Type.Optional(Type.String()),
  },
  { ref: 'AppViewsGetListViewOutputForm' },
)

export type AppViewsGetListViewOutputForm = Static<typeof AppViewsGetListViewOutputFormSchema>

export const BulkRequestPostRecordAssigneesPutFormSchema = Type.Object(
  {
    app: Type.Integer(),
    assignees: Type.Array(Type.String()),
    id: Type.Integer(),
    revision: Type.Optional(Type.Integer()),
  },
  { ref: 'BulkRequestPostRecordAssigneesPutForm' },
)

export type BulkRequestPostRecordAssigneesPutForm = Static<
  typeof BulkRequestPostRecordAssigneesPutFormSchema
>

export const BulkRequestPostRecordAssigneesPutOutputFormSchema = Type.Object(
  { revision: Type.Optional(Type.String()) },
  { ref: 'BulkRequestPostRecordAssigneesPutOutputForm' },
)

export type BulkRequestPostRecordAssigneesPutOutputForm = Static<
  typeof BulkRequestPostRecordAssigneesPutOutputFormSchema
>

export const BulkRequestPostRecordBeanSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), revision: Type.Optional(Type.String()) },
  { ref: 'BulkRequestPostRecordBean' },
)

export type BulkRequestPostRecordBean = Static<typeof BulkRequestPostRecordBeanSchema>

export const BulkRequestPostUpdateKeySchema = Type.Object(
  { field: Type.String(), value: Type.String({ maxLength: 64 }) },
  { ref: 'BulkRequestPostUpdateKey' },
)

export type BulkRequestPostUpdateKey = Static<typeof BulkRequestPostUpdateKeySchema>

export const SingleFileSimpleValueSchema = Type.Object(
  {
    size: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    fileKey: Type.String(),
    contentType: Type.Optional(Type.String()),
  },
  { ref: 'SingleFileSimpleValue' },
)

export type SingleFileSimpleValue = Static<typeof SingleFileSimpleValueSchema>

export const GroupEntitySimpleValueSchema = Type.Object(
  { code: Type.String(), name: Type.Optional(Type.String()) },
  { ref: 'GroupEntitySimpleValue' },
)

export type GroupEntitySimpleValue = Static<typeof GroupEntitySimpleValueSchema>

export const OrganizationEntitySimpleValueSchema = Type.Object(
  { code: Type.String(), name: Type.Optional(Type.String()) },
  { ref: 'OrganizationEntitySimpleValue' },
)

export type OrganizationEntitySimpleValue = Static<typeof OrganizationEntitySimpleValueSchema>

export const UserEntitySimpleValueSchema = Type.Object(
  { code: Type.String(), name: Type.Optional(Type.String()) },
  { ref: 'UserEntitySimpleValue' },
)

export type UserEntitySimpleValue = Static<typeof UserEntitySimpleValueSchema>

export const RecordWritableObjectSchema = Type.Cyclic(
  {
    SimpleRowWritableValueSchema: Type.Object(
      {
        id: Type.Optional(Type.String()),
        value: Type.Optional(Type.Record(Type.String(), Type.Ref('RecordWritableObjectSchema'))),
      },
      {
        description:
          'One row of a table when writing a record.\n\nInclude the `id` of an existing row to keep that row; omit `id` to add a new row. Rows the request does not list are deleted.\n\n`value` is keyed by the field codes inside the table, and each cell follows the same `{"value": ...}` rule as a top-level field.',
      },
    ),
    RecordWritableObjectSchema: Type.Union(
      [
        Type.Object(
          { type: Type.Optional(Type.Literal('CHECK_BOX')), value: Type.Array(Type.String()) },
          { description: 'Check box' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('DATE')),
            value: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
          },
          { description: 'Date' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('DATETIME')),
            value: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
          },
          { description: 'Date and time' },
        ),
        Type.Object(
          { type: Type.Optional(Type.Literal('NUMBER')), value: Type.Optional(Type.String()) },
          { description: 'Number' },
        ),
        Type.Object(
          { type: Type.Optional(Type.Literal('RICH_TEXT')), value: Type.Optional(Type.String()) },
          { description: 'Rich text' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('FILE')),
            value: Type.Array(SingleFileSimpleValueSchema),
          },
          { description: 'Attachment' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('GROUP_SELECT')),
            value: Type.Array(GroupEntitySimpleValueSchema),
          },
          { description: 'Group Selection' },
        ),
        Type.Object(
          { type: Type.Optional(Type.Literal('LINK')), value: Type.Optional(Type.String()) },
          { description: 'Link' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('MULTI_LINE_TEXT')),
            value: Type.Optional(Type.String()),
          },
          { description: 'Text area' },
        ),
        Type.Object(
          { type: Type.Optional(Type.Literal('MULTI_SELECT')), value: Type.Array(Type.String()) },
          { description: 'Multi-choice' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('ORGANIZATION_SELECT')),
            value: Type.Array(OrganizationEntitySimpleValueSchema),
          },
          { description: 'Department Selection' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('RADIO_BUTTON')),
            value: Type.Optional(Type.String()),
          },
          { description: 'Radio button' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('SUBTABLE')),
            value: Type.Optional(Type.Array(Type.Ref('SimpleRowWritableValueSchema'))),
          },
          { description: 'Table' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('SINGLE_LINE_TEXT')),
            value: Type.Optional(Type.String()),
          },
          { description: 'Text' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('DROP_DOWN')),
            value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          },
          { description: 'Drop-down' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('TIME')),
            value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          },
          { description: 'Time' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('USER_SELECT')),
            value: Type.Array(UserEntitySimpleValueSchema),
          },
          { description: 'User selection' },
        ),
      ],
      {
        description:
          'The value of a single field when writing a record.\n\n**Always an object with a `value` property, never a bare value.**\n\n```\ncorrect: { "fieldCode": { "value": "ABC" } }\nwrong:   { "fieldCode": "ABC" }\n```\n\nSending a bare value returns HTTP 400. `type` is optional; when omitted, the App\'s field settings are used.\n\nThe shape of `value` depends on the field type, which `GET /k/v1/app/form/fields.json` reports:\n\n| Field type | shape of `value` |\n|---|---|\n| Single-line text, Multi-line text, Rich text, Link, Number, Date, Time, Date and time, Drop-down, Radio button | string — numbers and dates are strings too, e.g. `"1200000"`, `"2026-08-31"` |\n| Check box, Multi-choice | array of strings, each matching one of the App\'s choices exactly |\n| User selection, Department selection, Group selection | array of `{ "code": "..." }` |\n| Attachment | array of `{ "fileKey": "..." }` — upload the file first to obtain a key |\n| Table | array of `{ "id": "...", "value": { "<fieldCode>": { "value": ... } } }` |\n\nTo clear a field, send an empty string for the text-like types, or an empty array for the array types.\n\n**A field code that does not exist in the App is silently ignored.** The request still returns HTTP 200 and a new revision, so a typo looks like success even though nothing changed. Copy the codes from `GET /k/v1/app/form/fields.json` exactly.\n\n**Table and Attachment fields are replaced, not merged.** When updating an existing record, every table row and every `fileKey` the request does not list is deleted. To change one cell of a table, send the whole table including the `id` of each row to keep. Fields left out of the request entirely are untouched.',
      },
    ),
  },
  'RecordWritableObjectSchema',
  { ref: 'RecordWritableObject' },
)

export type RecordWritableObject = Static<typeof RecordWritableObjectSchema>

export const SimpleRowWritableValueSchema = Type.Cyclic(
  {
    RecordWritableObjectSchema: Type.Union(
      [
        Type.Object(
          { type: Type.Optional(Type.Literal('CHECK_BOX')), value: Type.Array(Type.String()) },
          { description: 'Check box' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('DATE')),
            value: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
          },
          { description: 'Date' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('DATETIME')),
            value: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
          },
          { description: 'Date and time' },
        ),
        Type.Object(
          { type: Type.Optional(Type.Literal('NUMBER')), value: Type.Optional(Type.String()) },
          { description: 'Number' },
        ),
        Type.Object(
          { type: Type.Optional(Type.Literal('RICH_TEXT')), value: Type.Optional(Type.String()) },
          { description: 'Rich text' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('FILE')),
            value: Type.Array(SingleFileSimpleValueSchema),
          },
          { description: 'Attachment' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('GROUP_SELECT')),
            value: Type.Array(GroupEntitySimpleValueSchema),
          },
          { description: 'Group Selection' },
        ),
        Type.Object(
          { type: Type.Optional(Type.Literal('LINK')), value: Type.Optional(Type.String()) },
          { description: 'Link' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('MULTI_LINE_TEXT')),
            value: Type.Optional(Type.String()),
          },
          { description: 'Text area' },
        ),
        Type.Object(
          { type: Type.Optional(Type.Literal('MULTI_SELECT')), value: Type.Array(Type.String()) },
          { description: 'Multi-choice' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('ORGANIZATION_SELECT')),
            value: Type.Array(OrganizationEntitySimpleValueSchema),
          },
          { description: 'Department Selection' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('RADIO_BUTTON')),
            value: Type.Optional(Type.String()),
          },
          { description: 'Radio button' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('SUBTABLE')),
            value: Type.Optional(Type.Array(Type.Ref('SimpleRowWritableValueSchema'))),
          },
          { description: 'Table' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('SINGLE_LINE_TEXT')),
            value: Type.Optional(Type.String()),
          },
          { description: 'Text' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('DROP_DOWN')),
            value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          },
          { description: 'Drop-down' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('TIME')),
            value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          },
          { description: 'Time' },
        ),
        Type.Object(
          {
            type: Type.Optional(Type.Literal('USER_SELECT')),
            value: Type.Array(UserEntitySimpleValueSchema),
          },
          { description: 'User selection' },
        ),
      ],
      {
        description:
          'The value of a single field when writing a record.\n\n**Always an object with a `value` property, never a bare value.**\n\n```\ncorrect: { "fieldCode": { "value": "ABC" } }\nwrong:   { "fieldCode": "ABC" }\n```\n\nSending a bare value returns HTTP 400. `type` is optional; when omitted, the App\'s field settings are used.\n\nThe shape of `value` depends on the field type, which `GET /k/v1/app/form/fields.json` reports:\n\n| Field type | shape of `value` |\n|---|---|\n| Single-line text, Multi-line text, Rich text, Link, Number, Date, Time, Date and time, Drop-down, Radio button | string — numbers and dates are strings too, e.g. `"1200000"`, `"2026-08-31"` |\n| Check box, Multi-choice | array of strings, each matching one of the App\'s choices exactly |\n| User selection, Department selection, Group selection | array of `{ "code": "..." }` |\n| Attachment | array of `{ "fileKey": "..." }` — upload the file first to obtain a key |\n| Table | array of `{ "id": "...", "value": { "<fieldCode>": { "value": ... } } }` |\n\nTo clear a field, send an empty string for the text-like types, or an empty array for the array types.\n\n**A field code that does not exist in the App is silently ignored.** The request still returns HTTP 200 and a new revision, so a typo looks like success even though nothing changed. Copy the codes from `GET /k/v1/app/form/fields.json` exactly.\n\n**Table and Attachment fields are replaced, not merged.** When updating an existing record, every table row and every `fileKey` the request does not list is deleted. To change one cell of a table, send the whole table including the `id` of each row to keep. Fields left out of the request entirely are untouched.',
      },
    ),
    SimpleRowWritableValueSchema: Type.Object(
      {
        id: Type.Optional(Type.String()),
        value: Type.Optional(Type.Record(Type.String(), Type.Ref('RecordWritableObjectSchema'))),
      },
      {
        description:
          'One row of a table when writing a record.\n\nInclude the `id` of an existing row to keep that row; omit `id` to add a new row. Rows the request does not list are deleted.\n\n`value` is keyed by the field codes inside the table, and each cell follows the same `{"value": ...}` rule as a top-level field.',
      },
    ),
  },
  'SimpleRowWritableValueSchema',
  { ref: 'SimpleRowWritableValue' },
)

export type SimpleRowWritableValue = Static<typeof SimpleRowWritableValueSchema>

export const BulkRequestPostRecordFormSchema = Type.Object(
  {
    updateKey: Type.Optional(BulkRequestPostUpdateKeySchema),
    record: Type.Optional(Type.Record(Type.String(), RecordWritableObjectSchema)),
    id: Type.Optional(Type.Integer()),
    revision: Type.Optional(Type.Integer()),
  },
  { ref: 'BulkRequestPostRecordForm' },
)

export type BulkRequestPostRecordForm = Static<typeof BulkRequestPostRecordFormSchema>

export const BulkRequestPostRecordPostFormSchema = Type.Object(
  { app: Type.Integer(), record: Type.Record(Type.String(), RecordWritableObjectSchema) },
  { ref: 'BulkRequestPostRecordPostForm' },
)

export type BulkRequestPostRecordPostForm = Static<typeof BulkRequestPostRecordPostFormSchema>

export const BulkRequestPostRecordPostOutputFormSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), revision: Type.Optional(Type.String()) },
  { ref: 'BulkRequestPostRecordPostOutputForm' },
)

export type BulkRequestPostRecordPostOutputForm = Static<
  typeof BulkRequestPostRecordPostOutputFormSchema
>

export const BulkRequestPostRecordPutFormSchema = Type.Object(
  {
    app: Type.Integer(),
    updateKey: Type.Optional(BulkRequestPostUpdateKeySchema),
    record: Type.Optional(Type.Record(Type.String(), RecordWritableObjectSchema)),
    id: Type.Optional(Type.Integer()),
    revision: Type.Optional(Type.Integer()),
  },
  { ref: 'BulkRequestPostRecordPutForm' },
)

export type BulkRequestPostRecordPutForm = Static<typeof BulkRequestPostRecordPutFormSchema>

export const BulkRequestPostRecordPutOutputFormSchema = Type.Object(
  { revision: Type.Optional(Type.String()) },
  { ref: 'BulkRequestPostRecordPutOutputForm' },
)

export type BulkRequestPostRecordPutOutputForm = Static<
  typeof BulkRequestPostRecordPutOutputFormSchema
>

export const BulkRequestPostRecordsDeleteFormSchema = Type.Object(
  {
    app: Type.Integer(),
    ids: Type.Array(Type.Integer()),
    revisions: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'BulkRequestPostRecordsDeleteForm' },
)

export type BulkRequestPostRecordsDeleteForm = Static<typeof BulkRequestPostRecordsDeleteFormSchema>

export const BulkRequestPostRecordsDeleteOutputFormSchema = Type.Any({
  ref: 'BulkRequestPostRecordsDeleteOutputForm',
})

export type BulkRequestPostRecordsDeleteOutputForm = Static<
  typeof BulkRequestPostRecordsDeleteOutputFormSchema
>

export const BulkRequestPostRecordsPostFormSchema = Type.Object(
  {
    app: Type.Integer(),
    records: Type.Array(Type.Record(Type.String(), RecordWritableObjectSchema)),
  },
  { ref: 'BulkRequestPostRecordsPostForm' },
)

export type BulkRequestPostRecordsPostForm = Static<typeof BulkRequestPostRecordsPostFormSchema>

export const BulkRequestPostRecordsPostOutputFormSchema = Type.Object(
  {
    ids: Type.Optional(Type.Array(Type.Integer())),
    revisions: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'BulkRequestPostRecordsPostOutputForm' },
)

export type BulkRequestPostRecordsPostOutputForm = Static<
  typeof BulkRequestPostRecordsPostOutputFormSchema
>

export const BulkRequestPostRecordsPutFormSchema = Type.Object(
  {
    app: Type.Integer(),
    records: Type.Array(BulkRequestPostRecordFormSchema),
    upsert: Type.Optional(Type.Boolean()),
  },
  { ref: 'BulkRequestPostRecordsPutForm' },
)

export type BulkRequestPostRecordsPutForm = Static<typeof BulkRequestPostRecordsPutFormSchema>

export const BulkRequestPostUpsertRecordBeanSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    operation: Type.Optional(Type.Union([Type.Literal('INSERT'), Type.Literal('UPDATE')])),
    revision: Type.Optional(Type.String()),
  },
  { ref: 'BulkRequestPostUpsertRecordBean' },
)

export type BulkRequestPostUpsertRecordBean = Static<typeof BulkRequestPostUpsertRecordBeanSchema>

export const BulkRequestPostRecordsPutOutputFormSchema = Type.Object(
  {
    records: Type.Optional(
      Type.Union([
        Type.Array(BulkRequestPostRecordBeanSchema),
        Type.Array(BulkRequestPostUpsertRecordBeanSchema),
      ]),
    ),
  },
  { ref: 'BulkRequestPostRecordsPutOutputForm' },
)

export type BulkRequestPostRecordsPutOutputForm = Static<
  typeof BulkRequestPostRecordsPutOutputFormSchema
>

export const BulkRequestPostRecordsStatusPutFormRecordSchema = Type.Object(
  {
    action: Type.String(),
    id: Type.Integer(),
    assignee: Type.Optional(Type.String()),
    revision: Type.Optional(Type.Integer()),
  },
  { ref: 'BulkRequestPostRecordsStatusPutFormRecord' },
)

export type BulkRequestPostRecordsStatusPutFormRecord = Static<
  typeof BulkRequestPostRecordsStatusPutFormRecordSchema
>

export const BulkRequestPostRecordsStatusPutFormSchema = Type.Object(
  { app: Type.Integer(), records: Type.Array(BulkRequestPostRecordsStatusPutFormRecordSchema) },
  { ref: 'BulkRequestPostRecordsStatusPutForm' },
)

export type BulkRequestPostRecordsStatusPutForm = Static<
  typeof BulkRequestPostRecordsStatusPutFormSchema
>

export const BulkRequestPostRecordsStatusPutOutputFormRecordSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), revision: Type.Optional(Type.String()) },
  { ref: 'BulkRequestPostRecordsStatusPutOutputFormRecord' },
)

export type BulkRequestPostRecordsStatusPutOutputFormRecord = Static<
  typeof BulkRequestPostRecordsStatusPutOutputFormRecordSchema
>

export const BulkRequestPostRecordsStatusPutOutputFormSchema = Type.Object(
  { records: Type.Optional(Type.Array(BulkRequestPostRecordsStatusPutOutputFormRecordSchema)) },
  { ref: 'BulkRequestPostRecordsStatusPutOutputForm' },
)

export type BulkRequestPostRecordsStatusPutOutputForm = Static<
  typeof BulkRequestPostRecordsStatusPutOutputFormSchema
>

export const BulkRequestPostRecordStatusPutFormSchema = Type.Object(
  {
    app: Type.Integer(),
    action: Type.String(),
    id: Type.Integer(),
    assignee: Type.Optional(Type.String()),
    revision: Type.Optional(Type.Integer()),
  },
  { ref: 'BulkRequestPostRecordStatusPutForm' },
)

export type BulkRequestPostRecordStatusPutForm = Static<
  typeof BulkRequestPostRecordStatusPutFormSchema
>

export const BulkRequestPostRecordStatusPutOutputFormSchema = Type.Object(
  { revision: Type.Optional(Type.String()) },
  { ref: 'BulkRequestPostRecordStatusPutOutputForm' },
)

export type BulkRequestPostRecordStatusPutOutputForm = Static<
  typeof BulkRequestPostRecordStatusPutOutputFormSchema
>

export const BulkRequestPostRequestFormSchema = Type.Object(
  {
    method: Type.String({ description: 'The API method for the request.' }),
    payload: Type.Union(
      [
        BulkRequestPostRecordPostFormSchema,
        BulkRequestPostRecordPutFormSchema,
        BulkRequestPostRecordStatusPutFormSchema,
        BulkRequestPostRecordAssigneesPutFormSchema,
        BulkRequestPostRecordsDeleteFormSchema,
        BulkRequestPostRecordsPostFormSchema,
        BulkRequestPostRecordsPutFormSchema,
        BulkRequestPostRecordsStatusPutFormSchema,
      ],
      {
        description:
          'The parameters to be passed onto the API of the request.\nContents and formats will change depending on the API.',
      },
    ),
    api: Type.String({ description: 'The path of the API for the request.' }),
  },
  { ref: 'BulkRequestPostRequestForm' },
)

export type BulkRequestPostRequestForm = Static<typeof BulkRequestPostRequestFormSchema>

export const CalcSimpleValueSchema = Type.Object(
  { type: Type.Literal('CALC'), value: Type.Optional(Type.String()) },
  {
    ref: 'CalcSimpleValue',
    description: 'Calculated',
    examples: [{ type: 'CALC', value: '777888999' }],
  },
)

export type CalcSimpleValue = Static<typeof CalcSimpleValueSchema>

export const CategorySimpleValueSchema = Type.Object(
  { type: Type.Literal('CATEGORY'), value: Type.Optional(Type.Array(Type.String())) },
  {
    ref: 'CategorySimpleValue',
    description: 'Categories',
    examples: [{ type: 'CATEGORY', value: ['category1', 'category2'] }],
  },
)

export type CategorySimpleValue = Static<typeof CategorySimpleValueSchema>

export const CheckBoxSimpleValueSchema = Type.Object(
  { type: Type.Literal('CHECK_BOX'), value: Type.Array(Type.String()) },
  {
    ref: 'CheckBoxSimpleValue',
    description: 'Check box',
    examples: [{ type: 'CHECK_BOX', value: ['Choice 1', 'Choice 2'] }],
  },
)

export type CheckBoxSimpleValue = Static<typeof CheckBoxSimpleValueSchema>

export const CreatedTimeSimpleValueSchema = Type.Object(
  { type: Type.Literal('CREATED_TIME'), value: Type.String({ format: 'date-time' }) },
  {
    ref: 'CreatedTimeSimpleValue',
    description: 'Created datetime',
    examples: [{ type: 'CREATED_TIME', value: '2015-01-22T15:07:00Z' }],
  },
)

export type CreatedTimeSimpleValue = Static<typeof CreatedTimeSimpleValueSchema>

export const CreatorSimpleValueSchema = Type.Object(
  { type: Type.Literal('CREATOR'), value: UserEntitySimpleValueSchema },
  {
    ref: 'CreatorSimpleValue',
    description: 'Created by',
    examples: [{ type: 'CREATOR', value: { code: 'john-d', name: 'John Doe' } }],
  },
)

export type CreatorSimpleValue = Static<typeof CreatorSimpleValueSchema>

export const DateSimpleValueSchema = Type.Object(
  {
    type: Type.Literal('DATE'),
    value: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
  },
  {
    ref: 'DateSimpleValue',
    description: 'Date',
    examples: [{ type: 'DATE', value: '2015-04-15' }],
  },
)

export type DateSimpleValue = Static<typeof DateSimpleValueSchema>

export const DatetimeSimpleValueSchema = Type.Object(
  {
    type: Type.Literal('DATETIME'),
    value: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  {
    ref: 'DatetimeSimpleValue',
    description: 'Date and time',
    examples: [{ type: 'DATETIME', value: '2015-03-17T10:20:00Z' }],
  },
)

export type DatetimeSimpleValue = Static<typeof DatetimeSimpleValueSchema>

export const DecimalSimpleValueSchema = Type.Object(
  { type: Type.Literal('NUMBER'), value: Type.Optional(Type.String()) },
  {
    ref: 'DecimalSimpleValue',
    description: 'Number',
    examples: [{ type: 'NUMBER', value: '777' }],
  },
)

export type DecimalSimpleValue = Static<typeof DecimalSimpleValueSchema>

export const EditorSimpleValueSchema = Type.Object(
  { type: Type.Literal('RICH_TEXT'), value: Type.Optional(Type.String()) },
  { ref: 'EditorSimpleValue', description: 'Rich text' },
)

export type EditorSimpleValue = Static<typeof EditorSimpleValueSchema>

export const FieldAclGetEntityRightSchema = Type.Object(
  {
    accessibility: Type.Optional(
      Type.Union([Type.Literal('WRITE'), Type.Literal('READ'), Type.Literal('NONE')]),
    ),
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'FieldAclGetEntityRight' },
)

export type FieldAclGetEntityRight = Static<typeof FieldAclGetEntityRightSchema>

export const FieldAclGetRightSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    entities: Type.Optional(Type.Array(FieldAclGetEntityRightSchema)),
  },
  { ref: 'FieldAclGetRight' },
)

export type FieldAclGetRight = Static<typeof FieldAclGetRightSchema>

export const FieldAclPutFieldRightEntitySchema = Type.Object(
  {
    accessibility: Type.Union([Type.Literal('WRITE'), Type.Literal('READ'), Type.Literal('NONE')], {
      description:
        'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
    }),
    includeSubs: Type.Optional(
      Type.Boolean({
        description:
          'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
      }),
    ),
    entity: Type.Object(
      {
        code: Type.Optional(
          Type.String({
            description:
              "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
          }),
        ),
        type: Type.Union(
          [
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ],
          {
            description:
              'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
          },
        ),
      },
      { description: 'An object containing data of the entity the permission is granted to.' },
    ),
  },
  { ref: 'FieldAclPutFieldRightEntity' },
)

export type FieldAclPutFieldRightEntity = Static<typeof FieldAclPutFieldRightEntitySchema>

export const FieldAclPutRightSchema = Type.Object(
  {
    code: Type.String({ description: 'The field code of the field to set permissions around.' }),
    entities: Type.Array(FieldAclPutFieldRightEntitySchema, {
      description:
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
  },
  { ref: 'FieldAclPutRight' },
)

export type FieldAclPutRight = Static<typeof FieldAclPutRightSchema>

export const FileSimpleValueSchema = Type.Object(
  { type: Type.Literal('FILE'), value: Type.Array(SingleFileSimpleValueSchema) },
  {
    ref: 'FileSimpleValue',
    description: 'Attachment',
    examples: [
      {
        type: 'FILE',
        value: [
          {
            contentType: 'text/plain',
            fileKey: '20150417022053715283FF97DC413CBC4B7A41C',
            name: 'kintoneUpdates.txt',
            size: '25302',
          },
          {
            contentType: 'text/plain',
            fileKey: '20150417022159ECFC1223C4B34C939E1B9BD25',
            name: 'APIUpdatestxt',
            size: '20311',
          },
        ],
      },
    ],
  },
)

export type FileSimpleValue = Static<typeof FileSimpleValueSchema>

export const FormGetBultinPropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
  },
  { ref: 'FormGetBultinProperties' },
)

export type FormGetBultinProperties = Static<typeof FormGetBultinPropertiesSchema>

export const FormGetCalcSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    unit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expression: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    format: Type.Optional(
      Type.Union([
        Type.Literal('NUMBER'),
        Type.Literal('NUMBER_DIGIT'),
        Type.Literal('DATETIME'),
        Type.Literal('DATE'),
        Type.Literal('TIME'),
        Type.Literal('HOUR_MINUTE'),
        Type.Literal('DAY_HOUR_MINUTE'),
      ]),
    ),
    unitPosition: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    displayScale: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hideExpression: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetCalcSimpleProperties' },
)

export type FormGetCalcSimpleProperties = Static<typeof FormGetCalcSimplePropertiesSchema>

export const FormGetDateSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaultExpression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unique: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetDateSimpleProperties' },
)

export type FormGetDateSimpleProperties = Static<typeof FormGetDateSimplePropertiesSchema>

export const FormGetDatetimeSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaultExpression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unique: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetDatetimeSimpleProperties' },
)

export type FormGetDatetimeSimpleProperties = Static<typeof FormGetDatetimeSimplePropertiesSchema>

export const FormGetDecimalSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    maxValue: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unitPosition: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
    minValue: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unique: Type.Optional(Type.Boolean()),
    displayScale: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    digit: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetDecimalSimpleProperties' },
)

export type FormGetDecimalSimpleProperties = Static<typeof FormGetDecimalSimplePropertiesSchema>

export const FormGetEditorSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetEditorSimpleProperties' },
)

export type FormGetEditorSimpleProperties = Static<typeof FormGetEditorSimplePropertiesSchema>

export const FormGetFileSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetFileSimpleProperties' },
)

export type FormGetFileSimpleProperties = Static<typeof FormGetFileSimplePropertiesSchema>

export const FormGetGroupSelectSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetGroupSelectSimpleProperties' },
)

export type FormGetGroupSelectSimpleProperties = Static<
  typeof FormGetGroupSelectSimplePropertiesSchema
>

export const FormGetLabelPropertiesSchema = Type.Object(
  {
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
  },
  { ref: 'FormGetLabelProperties' },
)

export type FormGetLabelProperties = Static<typeof FormGetLabelPropertiesSchema>

export const FormGetLayoutPropertiesSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
  },
  { ref: 'FormGetLayoutProperties' },
)

export type FormGetLayoutProperties = Static<typeof FormGetLayoutPropertiesSchema>

export const FormGetLinkSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    protocol: Type.Optional(
      Type.Union([Type.Literal('WEB'), Type.Literal('CALL'), Type.Literal('MAIL')]),
    ),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minLength: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unique: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    maxLength: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetLinkSimpleProperties' },
)

export type FormGetLinkSimpleProperties = Static<typeof FormGetLinkSimplePropertiesSchema>

export const FormGetLookupSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    relatedApp: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetLookupSimpleProperties' },
)

export type FormGetLookupSimpleProperties = Static<typeof FormGetLookupSimplePropertiesSchema>

export const FormGetMultipleLineTextSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetMultipleLineTextSimpleProperties' },
)

export type FormGetMultipleLineTextSimpleProperties = Static<
  typeof FormGetMultipleLineTextSimplePropertiesSchema
>

export const FormGetMultipleSelectSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    options: Type.Optional(Type.Array(Type.String())),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetMultipleSelectSimpleProperties' },
)

export type FormGetMultipleSelectSimpleProperties = Static<
  typeof FormGetMultipleSelectSimplePropertiesSchema
>

export const FormGetOrganizationSelectSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetOrganizationSelectSimpleProperties' },
)

export type FormGetOrganizationSelectSimpleProperties = Static<
  typeof FormGetOrganizationSelectSimplePropertiesSchema
>

export const FormGetReferenceTableLayoutPropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    relatedApp: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
  },
  { ref: 'FormGetReferenceTableLayoutProperties' },
)

export type FormGetReferenceTableLayoutProperties = Static<
  typeof FormGetReferenceTableLayoutPropertiesSchema
>

export const FormGetSingleLineTextSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    expression: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minLength: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unique: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    maxLength: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hideExpression: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetSingleLineTextSimpleProperties' },
)

export type FormGetSingleLineTextSimpleProperties = Static<
  typeof FormGetSingleLineTextSimplePropertiesSchema
>

export const FormGetSingleSelectSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    options: Type.Optional(Type.Array(Type.String())),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetSingleSelectSimpleProperties' },
)

export type FormGetSingleSelectSimpleProperties = Static<
  typeof FormGetSingleSelectSimplePropertiesSchema
>

export const FormGetSpacerPropertiesSchema = Type.Object(
  {
    elementId: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
  },
  { ref: 'FormGetSpacerProperties' },
)

export type FormGetSpacerProperties = Static<typeof FormGetSpacerPropertiesSchema>

export const FormGetTimeSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaultExpression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetTimeSimpleProperties' },
)

export type FormGetTimeSimpleProperties = Static<typeof FormGetTimeSimplePropertiesSchema>

export const FormGetUserSelectSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormGetUserSelectSimpleProperties' },
)

export type FormGetUserSelectSimpleProperties = Static<
  typeof FormGetUserSelectSimplePropertiesSchema
>

export const FormGetSubTableLayoutPropertiesSchema = Type.Cyclic(
  {
    FormGetSubTableLayoutPropertiesSchema: Type.Object({
      noLabel: Type.Optional(Type.Boolean()),
      code: Type.Optional(Type.String()),
      label: Type.Optional(Type.String()),
      fields: Type.Optional(
        Type.Array(
          Type.Union([
            FormGetLayoutPropertiesSchema,
            FormGetLabelPropertiesSchema,
            FormGetBultinPropertiesSchema,
            FormGetCalcSimplePropertiesSchema,
            FormGetDateSimplePropertiesSchema,
            FormGetDatetimeSimplePropertiesSchema,
            FormGetDecimalSimplePropertiesSchema,
            FormGetEditorSimplePropertiesSchema,
            FormGetFileSimplePropertiesSchema,
            FormGetLinkSimplePropertiesSchema,
            FormGetMultipleLineTextSimplePropertiesSchema,
            FormGetMultipleSelectSimplePropertiesSchema,
            FormGetSingleLineTextSimplePropertiesSchema,
            FormGetSingleSelectSimplePropertiesSchema,
            FormGetTimeSimplePropertiesSchema,
            FormGetUserSelectSimplePropertiesSchema,
            FormGetOrganizationSelectSimplePropertiesSchema,
            FormGetGroupSelectSimplePropertiesSchema,
            FormGetLookupSimplePropertiesSchema,
            FormGetReferenceTableLayoutPropertiesSchema,
            Type.Ref('FormGetSubTableLayoutPropertiesSchema'),
            FormGetSpacerPropertiesSchema,
          ]),
        ),
      ),
      type: Type.Optional(
        Type.Union([
          Type.Literal('LABEL'),
          Type.Literal('SPACER'),
          Type.Literal('HR'),
          Type.Literal('CREATED_TIME'),
          Type.Literal('CREATOR'),
          Type.Literal('DATE'),
          Type.Literal('DATETIME'),
          Type.Literal('NUMBER'),
          Type.Literal('CALC'),
          Type.Literal('RICH_TEXT'),
          Type.Literal('FILE'),
          Type.Literal('UPDATED_TIME'),
          Type.Literal('MODIFIER'),
          Type.Literal('CHECK_BOX'),
          Type.Literal('MULTI_LINE_TEXT'),
          Type.Literal('MULTI_SELECT'),
          Type.Literal('RECORD_NUMBER'),
          Type.Literal('RADIO_BUTTON'),
          Type.Literal('SINGLE_LINE_TEXT'),
          Type.Literal('DROP_DOWN'),
          Type.Literal('SUBTABLE'),
          Type.Literal('TIME'),
          Type.Literal('USER_SELECT'),
          Type.Literal('ORGANIZATION_SELECT'),
          Type.Literal('GROUP_SELECT'),
          Type.Literal('REFERENCE_TABLE'),
          Type.Literal('LINK'),
        ]),
      ),
    }),
  },
  'FormGetSubTableLayoutPropertiesSchema',
  { ref: 'FormGetSubTableLayoutProperties' },
)

export type FormGetSubTableLayoutProperties = Static<typeof FormGetSubTableLayoutPropertiesSchema>

export const GroupSelectSimpleValueSchema = Type.Object(
  { type: Type.Literal('GROUP_SELECT'), value: Type.Array(GroupEntitySimpleValueSchema) },
  {
    ref: 'GroupSelectSimpleValue',
    description: 'Group Selection',
    examples: [
      {
        type: 'GROUP_SELECT',
        value: [
          { code: 'project_manager', name: 'Project Manager' },
          { code: 'team_leader', name: 'Team Leader' },
        ],
      },
    ],
  },
)

export type GroupSelectSimpleValue = Static<typeof GroupSelectSimpleValueSchema>

export const GuestsPostGuestUserFormSchema = Type.Object(
  {
    division: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          "The Department name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
      }),
    ),
    callto: Type.Optional(
      Type.String({
        maxLength: 256,
        description: 'The Skype Name of the Guest user.\nThe maximum limit is 256 characters.',
      }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'The profile image of the Guest user.\nSpecify a fileKey of an uploaded file. fileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.\nIf ignored, a default image will be set.',
      }),
    ),
    password: Type.String({
      minLength: 3,
      maxLength: 64,
      description: 'The log in password of the Guest user.',
    }),
    code: Type.String({
      format: 'email',
      description: 'The email address (log in name) of the Guest user.',
    }),
    phone: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          "The Phone number to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
      }),
    ),
    timezone: Type.String({ description: 'The timezone of the Guest user.' }),
    name: Type.String({
      minLength: 1,
      maxLength: 128,
      description: 'The display name of the user.\nMust be between 1 - 128 characters.',
    }),
    surNameReading: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'The Phonetic Surname settings of the Guest User. The maximum limit is 64 characters.',
      }),
    ),
    company: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          "The Company name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
      }),
    ),
    locale: Type.Optional(Type.String()),
    givenNameReading: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'The Phonetic Given Name settings of the Guest User. The maximum limit is 64 characters.',
      }),
    ),
  },
  { ref: 'GuestsPostGuestUserForm' },
)

export type GuestsPostGuestUserForm = Static<typeof GuestsPostGuestUserFormSchema>

export const KintoneErrorSchema = Type.Object(
  {
    id: Type.String({ description: 'Error ID. Provide this when contacting support.' }),
    code: Type.String({
      description: 'A code that represents the type of error (e.g. CB_IJ01, GAIA_IL26).',
    }),
    message: Type.String({
      description:
        'Error message. The output language depends on the display-language setting of the user who executed the API.',
    }),
  },
  {
    ref: 'KintoneError',
    description: 'Common error response of the Kintone REST API (shared body across all APIs).',
  },
)

export type KintoneError = Static<typeof KintoneErrorSchema>

export const LinkSimpleValueSchema = Type.Object(
  { type: Type.Literal('LINK'), value: Type.Optional(Type.String()) },
  {
    ref: 'LinkSimpleValue',
    description: 'Link',
    examples: [{ type: 'LINK', value: 'https://www.kintone.com/' }],
  },
)

export type LinkSimpleValue = Static<typeof LinkSimpleValueSchema>

export const ModifiedAtSimpleValueSchema = Type.Object(
  {
    type: Type.Literal('UPDATED_TIME'),
    value: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'ModifiedAtSimpleValue',
    description: 'Updated datetime',
    examples: [{ type: 'UPDATED_TIME', value: '2015-01-22T15:07:00Z' }],
  },
)

export type ModifiedAtSimpleValue = Static<typeof ModifiedAtSimpleValueSchema>

export const ModifierSimpleValueSchema = Type.Object(
  {
    type: Type.Literal('MODIFIER'),
    value: Type.Object({ code: Type.String(), name: Type.Optional(Type.String()) }),
  },
  {
    ref: 'ModifierSimpleValue',
    description: 'Updated by',
    examples: [{ type: 'MODIFIER', value: { code: 'john-d', name: 'John Doe' } }],
  },
)

export type ModifierSimpleValue = Static<typeof ModifierSimpleValueSchema>

export const MultipleLineTextSimpleValueSchema = Type.Object(
  { type: Type.Literal('MULTI_LINE_TEXT'), value: Type.Optional(Type.String()) },
  {
    ref: 'MultipleLineTextSimpleValue',
    description: 'Text area',
    examples: [{ type: 'MULTI_LINE_TEXT', value: 'Hello\\nKintone' }],
  },
)

export type MultipleLineTextSimpleValue = Static<typeof MultipleLineTextSimpleValueSchema>

export const MultipleSelectSimpleValueSchema = Type.Object(
  { type: Type.Literal('MULTI_SELECT'), value: Type.Array(Type.String()) },
  {
    ref: 'MultipleSelectSimpleValue',
    description: 'Multi-choice',
    examples: [{ type: 'MULTI_SELECT', value: ['Choice 1', 'Choice 2'] }],
  },
)

export type MultipleSelectSimpleValue = Static<typeof MultipleSelectSimpleValueSchema>

export const OrganizationSelectSimpleValueSchema = Type.Object(
  {
    type: Type.Literal('ORGANIZATION_SELECT'),
    value: Type.Array(OrganizationEntitySimpleValueSchema),
  },
  {
    ref: 'OrganizationSelectSimpleValue',
    description: 'Department Selection',
    examples: [
      {
        type: 'ORGANIZATION_SELECT',
        value: [
          { code: 'human_resources', name: 'Human Resources' },
          { code: 'sales', name: 'Sales' },
        ],
      },
    ],
  },
)

export type OrganizationSelectSimpleValue = Static<typeof OrganizationSelectSimpleValueSchema>

export const PluginAppsGetAppDtoSchema = Type.Object(
  { name: Type.Optional(Type.String()), id: Type.Optional(Type.String()) },
  { ref: 'PluginAppsGetAppDto' },
)

export type PluginAppsGetAppDto = Static<typeof PluginAppsGetAppDtoSchema>

export const PluginsGetPluginDtoSchema = Type.Object(
  {
    isMarketPlugin: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
  },
  { ref: 'PluginsGetPluginDto' },
)

export type PluginsGetPluginDto = Static<typeof PluginsGetPluginDtoSchema>

export const PluginsRequiredGetPluginDtoSchema = Type.Object(
  {
    isMarketPlugin: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
  },
  { ref: 'PluginsRequiredGetPluginDto' },
)

export type PluginsRequiredGetPluginDto = Static<typeof PluginsRequiredGetPluginDtoSchema>

export const PreviewAppAclGetRightSchema = Type.Object(
  {
    recordImportable: Type.Optional(Type.Boolean()),
    appEditable: Type.Optional(Type.Boolean()),
    recordExportable: Type.Optional(Type.Boolean()),
    recordAddable: Type.Optional(Type.Boolean()),
    recordViewable: Type.Optional(Type.Boolean()),
    recordEditable: Type.Optional(Type.Boolean()),
    includeSubs: Type.Optional(Type.Boolean()),
    recordDeletable: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('GROUP'),
            Type.Literal('CREATOR'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'PreviewAppAclGetRight' },
)

export type PreviewAppAclGetRight = Static<typeof PreviewAppAclGetRightSchema>

export const PreviewAppAclPutRightSchema = Type.Object(
  {
    recordImportable: Type.Optional(
      Type.Boolean({
        description:
          'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
      }),
    ),
    appEditable: Type.Optional(
      Type.Boolean({
        description:
          "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
      }),
    ),
    recordExportable: Type.Optional(
      Type.Boolean({
        description:
          'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
      }),
    ),
    recordAddable: Type.Optional(
      Type.Boolean({
        description:
          'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
      }),
    ),
    recordViewable: Type.Optional(
      Type.Boolean({
        description:
          'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
      }),
    ),
    recordEditable: Type.Optional(
      Type.Boolean({
        description:
          'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
      }),
    ),
    recordDeletable: Type.Optional(
      Type.Boolean({
        description:
          'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
      }),
    ),
    includeSubs: Type.Optional(
      Type.Boolean({
        description:
          'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
      }),
    ),
    entity: Type.Object(
      {
        code: Type.Optional(
          Type.String({
            description:
              'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
          }),
        ),
        type: Type.Union(
          [
            Type.Literal('USER'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('GROUP'),
            Type.Literal('CREATOR'),
          ],
          {
            description:
              'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
          },
        ),
      },
      { description: 'An object containing data of the entity the permission is granted to.' },
    ),
  },
  { ref: 'PreviewAppAclPutRight' },
)

export type PreviewAppAclPutRight = Static<typeof PreviewAppAclPutRightSchema>

export const PreviewAppActionsGetUrlMappingSchema = Type.Object(
  { destField: Type.Optional(Type.String()), srcType: Type.Optional(Type.Literal('RECORD_URL')) },
  { ref: 'PreviewAppActionsGetUrlMapping' },
)

export type PreviewAppActionsGetUrlMapping = Static<typeof PreviewAppActionsGetUrlMappingSchema>

export const PreviewAppActionsGetFieldMappingSchema = Type.Object(
  {
    destField: Type.Optional(Type.String()),
    srcType: Type.Optional(Type.Literal('FIELD')),
    srcField: Type.Optional(Type.String()),
  },
  { ref: 'PreviewAppActionsGetFieldMapping' },
)

export type PreviewAppActionsGetFieldMapping = Static<typeof PreviewAppActionsGetFieldMappingSchema>

export const PreviewAppActionsGetEntitySchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('USER'), Type.Literal('GROUP'), Type.Literal('ORGANIZATION')]),
    ),
  },
  { ref: 'PreviewAppActionsGetEntity' },
)

export type PreviewAppActionsGetEntity = Static<typeof PreviewAppActionsGetEntitySchema>

export const PreviewAppActionsGetActionSchema = Type.Object(
  {
    mappings: Type.Optional(
      Type.Array(
        Type.Union([PreviewAppActionsGetUrlMappingSchema, PreviewAppActionsGetFieldMappingSchema]),
      ),
    ),
    entities: Type.Optional(Type.Array(PreviewAppActionsGetEntitySchema)),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    filterCond: Type.Optional(Type.String()),
    destApp: Type.Optional(
      Type.Object({ app: Type.Optional(Type.Integer()), code: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'PreviewAppActionsGetAction' },
)

export type PreviewAppActionsGetAction = Static<typeof PreviewAppActionsGetActionSchema>

export const PreviewAppActionsPutFieldMappingSchema = Type.Object(
  {
    destField: Type.String({
      description:
        'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
    }),
    srcType: Type.Literal('FIELD', {
      description:
        "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
    }),
    srcField: Type.String({
      description:
        'The field code of the field specified in the **Field Mappings** options as the source.\nRequired when the `actions.{actionname}.mappings[].srcType` is set to `FIELD`.',
    }),
  },
  { ref: 'PreviewAppActionsPutFieldMapping' },
)

export type PreviewAppActionsPutFieldMapping = Static<typeof PreviewAppActionsPutFieldMappingSchema>

export const PreviewAppActionsPutUrlMappingSchema = Type.Object(
  {
    destField: Type.String({
      description:
        'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
    }),
    srcType: Type.Literal('RECORD_URL', {
      description:
        "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
    }),
  },
  { ref: 'PreviewAppActionsPutUrlMapping' },
)

export type PreviewAppActionsPutUrlMapping = Static<typeof PreviewAppActionsPutUrlMappingSchema>

export const PreviewAppActionsPutEntitySchema = Type.Object(
  {
    code: Type.String({
      description:
        'The code of the entity the `Action` is granted to.\nFor guest users, add `guest/` before the login name.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
    }),
    type: Type.Union([Type.Literal('USER'), Type.Literal('GROUP'), Type.Literal('ORGANIZATION')], {
      description:
        'The type of the entity the `Action` is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
    }),
  },
  { ref: 'PreviewAppActionsPutEntity' },
)

export type PreviewAppActionsPutEntity = Static<typeof PreviewAppActionsPutEntitySchema>

export const PreviewAppActionsPutActionSchema = Type.Object(
  {
    mappings: Type.Optional(
      Type.Array(
        Type.Union([PreviewAppActionsPutFieldMappingSchema, PreviewAppActionsPutUrlMappingSchema]),
        {
          description:
            'An array of objects containing the **Field Mappings** options.\nIf the array is empty, the `Action` will not have **Field Mappings** options set.\nRequired when specifying the `actions.{actionname}.destApp` parameter, or creating a new `Action`.',
        },
      ),
    ),
    entities: Type.Optional(
      Type.Array(PreviewAppActionsPutEntitySchema, {
        description:
          'An array of objects containing the entities the `Action` is granted to.\nThis reflects the **Available To** options.\nIf the array is empty, the `Action` will not be available to any users/departments/groups.\nRequired when creating a new `Action`.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 32,
        description:
          "The name of the `Action`.\n1 to 32 characters can be specified.\nWhen creating a new `Action`, the request will fail if this parameter's value is not the same as `actions.{actionname}`.\nRequired when updating an existing `Action`, or creating a new `Action`.",
      }),
    ),
    index: Type.Integer({
      description:
        'The order of the `Actions`.\nThe `Action` is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing `Action`, or creating a new `Action`.',
    }),
    filterCond: Type.Optional(
      Type.String({
        description:
          'The query string that App Action can be used.\nIf ignored, the condition will not be changed.\nIf an empty string is specified when creating or updating the `Action`, the condition will be set as `All records`.\nFor more information on query string, refer to the [Query string](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
      }),
    ),
    destApp: Type.Optional(
      Type.Object(
        {
          app: Type.Optional(
            Type.Integer({
              description:
                'The App ID of the copy destination App.\nRequired if the `actions.{actionname}.destApp.code` is not specified.',
            }),
          ),
          code: Type.Optional(
            Type.String({
              description:
                'The App Code of the copy destination App.\nRequired if the `actions.{actionname}.destApp.app` is not specified.\nIf both `actions.{actionname}.destApp.app` and `actions.{actionname}.destApp.code` are specified, code takes precedence.',
            }),
          ),
        },
        {
          description:
            'An object containing the Target option that specifies the destination App where data is to be copied.\nRequired when creating a new `Action`.',
        },
      ),
    ),
  },
  {
    ref: 'PreviewAppActionsPutAction',
    description:
      'An object listing `Action` information of 1 `Action`.\nIf _actionname_ is equal to the name of an existing `Action`, the `Action` will be updated with the values in the object.\nIf _actionname_ is not equal to a name of an existing `Action`, a new `Action` will be created with the values in the object.\nAny existing `Action` that is not set for this parameter will be deleted.',
  },
)

export type PreviewAppActionsPutAction = Static<typeof PreviewAppActionsPutActionSchema>

export const PreviewAppActionsPutActionResultSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'PreviewAppActionsPutActionResult' },
)

export type PreviewAppActionsPutActionResult = Static<typeof PreviewAppActionsPutActionResultSchema>

export const PreviewAppCustomizeGetFileContentFormSchema = Type.Object(
  {
    file: Type.Object({
      size: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      fileKey: Type.String(),
      contentType: Type.Optional(Type.String()),
    }),
    type: Type.Union([Type.Literal('URL'), Type.Literal('FILE')]),
  },
  { ref: 'PreviewAppCustomizeGetFileContentForm' },
)

export type PreviewAppCustomizeGetFileContentForm = Static<
  typeof PreviewAppCustomizeGetFileContentFormSchema
>

export const PreviewAppCustomizeGetUrlContentFormSchema = Type.Object(
  { type: Type.Union([Type.Literal('URL'), Type.Literal('FILE')]), url: Type.String() },
  { ref: 'PreviewAppCustomizeGetUrlContentForm' },
)

export type PreviewAppCustomizeGetUrlContentForm = Static<
  typeof PreviewAppCustomizeGetUrlContentFormSchema
>

export const PreviewAppCustomizePutFileContentFormSchema = Type.Object(
  {
    file: Type.Object(
      {
        size: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        fileKey: Type.String({
          description:
            'The fileKey of the CSS file.\nTo attach a file, specify the fileKey that is responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nTo keep the current CSS files that are attached to the App, specify the fileKeys that are responded when using the following API:\n[Get Customization](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-customization/)',
        }),
        contentType: Type.Optional(Type.String()),
      },
      {
        description:
          'An Object containing data of CSS file uploads.\nSpecify, if `FILE` is selected for `desktop.css[].type` . Along with `desktop.css[].url`, up to 30 may be specified.',
      },
    ),
    type: Type.Union([Type.Literal('URL'), Type.Literal('FILE')], {
      description:
        'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
    }),
  },
  { ref: 'PreviewAppCustomizePutFileContentForm' },
)

export type PreviewAppCustomizePutFileContentForm = Static<
  typeof PreviewAppCustomizePutFileContentFormSchema
>

export const PreviewAppCustomizePutUrlContentFormSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('URL'), Type.Literal('FILE')], {
      description:
        'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
    }),
    url: Type.String({
      description:
        'The URL of the CSS file.\nSpecify, if `URL` is selected for `desktop.css[].type` . Along with `desktop.css[].file`, up to 30 may be specified.',
    }),
  },
  { ref: 'PreviewAppCustomizePutUrlContentForm' },
)

export type PreviewAppCustomizePutUrlContentForm = Static<
  typeof PreviewAppCustomizePutUrlContentFormSchema
>

export const PreviewAppDeployGetAppFormSchema = Type.Object(
  {
    app: Type.Optional(Type.Integer()),
    status: Type.Optional(
      Type.Union([
        Type.Literal('PROCESSING'),
        Type.Literal('SUCCESS'),
        Type.Literal('FAIL'),
        Type.Literal('CANCEL'),
      ]),
    ),
  },
  { ref: 'PreviewAppDeployGetAppForm' },
)

export type PreviewAppDeployGetAppForm = Static<typeof PreviewAppDeployGetAppFormSchema>

export const PreviewAppDeployPostAppFormSchema = Type.Object(
  {
    app: Type.Integer({ description: 'The App ID.' }),
    revision: Type.Optional(
      Type.Integer({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  },
  { ref: 'PreviewAppDeployPostAppForm' },
)

export type PreviewAppDeployPostAppForm = Static<typeof PreviewAppDeployPostAppFormSchema>

export const PreviewAppFormFieldsGetCalcFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    unit: Type.Optional(Type.String({ maxLength: 128 })),
    expression: Type.Optional(Type.String()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    format: Type.Optional(
      Type.Union([
        Type.Literal('NUMBER'),
        Type.Literal('NUMBER_DIGIT'),
        Type.Literal('DATETIME'),
        Type.Literal('DATE'),
        Type.Literal('TIME'),
        Type.Literal('HOUR_MINUTE'),
        Type.Literal('DAY_HOUR_MINUTE'),
      ]),
    ),
    unitPosition: Type.Optional(Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')])),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    displayScale: Type.Optional(Type.Integer()),
    hideExpression: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetCalcFieldForm' },
)

export type PreviewAppFormFieldsGetCalcFieldForm = Static<
  typeof PreviewAppFormFieldsGetCalcFieldFormSchema
>

export const PreviewAppFormFieldsGetCategoryFieldFormSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetCategoryFieldForm' },
)

export type PreviewAppFormFieldsGetCategoryFieldForm = Static<
  typeof PreviewAppFormFieldsGetCategoryFieldFormSchema
>

export const PreviewAppFormFieldsGetDateFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    unique: Type.Optional(Type.Boolean()),
    defaultNowValue: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetDateFieldForm' },
)

export type PreviewAppFormFieldsGetDateFieldForm = Static<
  typeof PreviewAppFormFieldsGetDateFieldFormSchema
>

export const PreviewAppFormFieldsGetDatetimeFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    unique: Type.Optional(Type.Boolean()),
    defaultNowValue: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetDatetimeFieldForm' },
)

export type PreviewAppFormFieldsGetDatetimeFieldForm = Static<
  typeof PreviewAppFormFieldsGetDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsGetDecimalFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    maxValue: Type.Optional(Type.Integer()),
    defaultValue: Type.Optional(Type.String({ maxLength: 1000 })),
    unitPosition: Type.Optional(Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')])),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
    minValue: Type.Optional(Type.Integer()),
    unit: Type.Optional(Type.String({ maxLength: 128 })),
    unique: Type.Optional(Type.Boolean()),
    displayScale: Type.Optional(Type.Integer()),
    digit: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetDecimalFieldForm' },
)

export type PreviewAppFormFieldsGetDecimalFieldForm = Static<
  typeof PreviewAppFormFieldsGetDecimalFieldFormSchema
>

export const PreviewAppFormFieldsGetEditorFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetEditorFieldForm' },
)

export type PreviewAppFormFieldsGetEditorFieldForm = Static<
  typeof PreviewAppFormFieldsGetEditorFieldFormSchema
>

export const PreviewAppFormFieldsGetEntityFormSchema = Type.Object(
  {
    code: Type.String(),
    type: Type.Union([
      Type.Literal('USER'),
      Type.Literal('ORGANIZATION'),
      Type.Literal('GROUP'),
      Type.Literal('FUNCTION'),
    ]),
  },
  { ref: 'PreviewAppFormFieldsGetEntityForm' },
)

export type PreviewAppFormFieldsGetEntityForm = Static<
  typeof PreviewAppFormFieldsGetEntityFormSchema
>

export const PreviewAppFormFieldsGetFieldMappingFormSchema = Type.Object(
  { relatedField: Type.Optional(Type.String()), field: Type.Optional(Type.String()) },
  { ref: 'PreviewAppFormFieldsGetFieldMappingForm' },
)

export type PreviewAppFormFieldsGetFieldMappingForm = Static<
  typeof PreviewAppFormFieldsGetFieldMappingFormSchema
>

export const PreviewAppFormFieldsGetFileFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    thumbnailSize: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetFileFieldForm' },
)

export type PreviewAppFormFieldsGetFileFieldForm = Static<
  typeof PreviewAppFormFieldsGetFileFieldFormSchema
>

export const PreviewAppFormFieldsGetGroupFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    openGroup: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetGroupFieldForm' },
)

export type PreviewAppFormFieldsGetGroupFieldForm = Static<
  typeof PreviewAppFormFieldsGetGroupFieldFormSchema
>

export const PreviewAppFormFieldsGetGroupSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    entities: Type.Optional(Type.Array(PreviewAppFormFieldsGetEntityFormSchema)),
    defaultValue: Type.Optional(Type.Array(PreviewAppFormFieldsGetEntityFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetGroupSelectFieldForm' },
)

export type PreviewAppFormFieldsGetGroupSelectFieldForm = Static<
  typeof PreviewAppFormFieldsGetGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetLinkFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    protocol: Type.Optional(
      Type.Union([Type.Literal('WEB'), Type.Literal('CALL'), Type.Literal('MAIL')]),
    ),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    minLength: Type.Optional(Type.Integer()),
    unique: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    maxLength: Type.Optional(Type.Integer()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetLinkFieldForm' },
)

export type PreviewAppFormFieldsGetLinkFieldForm = Static<
  typeof PreviewAppFormFieldsGetLinkFieldFormSchema
>

export const PreviewAppFormFieldsGetLookupFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    lookup: Type.Optional(
      Type.Union([
        Type.Object({
          lookupPickerFields: Type.Optional(Type.Array(Type.String())),
          relatedKeyField: Type.Optional(Type.String()),
          relatedApp: Type.Optional(
            Type.Object({ app: Type.Optional(Type.Integer()), code: Type.Optional(Type.String()) }),
          ),
          fieldMappings: Type.Optional(Type.Array(PreviewAppFormFieldsGetFieldMappingFormSchema)),
          sort: Type.Optional(Type.String()),
          filterCond: Type.Optional(Type.String()),
        }),
        Type.Null(),
      ]),
    ),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetLookupFieldForm' },
)

export type PreviewAppFormFieldsGetLookupFieldForm = Static<
  typeof PreviewAppFormFieldsGetLookupFieldFormSchema
>

export const PreviewAppFormFieldsGetModifiedAtFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormFieldsGetModifiedAtFieldForm' },
)

export type PreviewAppFormFieldsGetModifiedAtFieldForm = Static<
  typeof PreviewAppFormFieldsGetModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsGetModifierFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormFieldsGetModifierFieldForm' },
)

export type PreviewAppFormFieldsGetModifierFieldForm = Static<
  typeof PreviewAppFormFieldsGetModifierFieldFormSchema
>

export const PreviewAppFormFieldsGetOptionFormSchema = Type.Object(
  { index: Type.Integer(), label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })) },
  { ref: 'PreviewAppFormFieldsGetOptionForm' },
)

export type PreviewAppFormFieldsGetOptionForm = Static<
  typeof PreviewAppFormFieldsGetOptionFormSchema
>

export const PreviewAppFormFieldsGetMultipleCheckFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.Array(Type.String())),
    options: Type.Optional(Type.Record(Type.String(), PreviewAppFormFieldsGetOptionFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    align: Type.Optional(Type.Union([Type.Literal('HORIZONTAL'), Type.Literal('VERTICAL')])),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetMultipleCheckFieldForm' },
)

export type PreviewAppFormFieldsGetMultipleCheckFieldForm = Static<
  typeof PreviewAppFormFieldsGetMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetMultipleLineTextFieldForm' },
)

export type PreviewAppFormFieldsGetMultipleLineTextFieldForm = Static<
  typeof PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsGetMultipleSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.Array(Type.String())),
    options: Type.Optional(Type.Record(Type.String(), PreviewAppFormFieldsGetOptionFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetMultipleSelectFieldForm' },
)

export type PreviewAppFormFieldsGetMultipleSelectFieldForm = Static<
  typeof PreviewAppFormFieldsGetMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    entities: Type.Optional(Type.Array(PreviewAppFormFieldsGetEntityFormSchema)),
    defaultValue: Type.Optional(Type.Array(PreviewAppFormFieldsGetEntityFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetOrganizationSelectFieldForm' },
)

export type PreviewAppFormFieldsGetOrganizationSelectFieldForm = Static<
  typeof PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetRecordIdFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormFieldsGetRecordIdFieldForm' },
)

export type PreviewAppFormFieldsGetRecordIdFieldForm = Static<
  typeof PreviewAppFormFieldsGetRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsGetReferenceTableFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    referenceTable: Type.Optional(
      Type.Union([
        Type.Object({
          condition: Type.Optional(
            Type.Object({
              relatedField: Type.Optional(Type.String()),
              field: Type.Optional(Type.String()),
            }),
          ),
          size: Type.Optional(Type.Integer()),
          relatedApp: Type.Optional(
            Type.Object({ app: Type.Optional(Type.Integer()), code: Type.Optional(Type.String()) }),
          ),
          sort: Type.Optional(Type.String()),
          filterCond: Type.Optional(Type.String()),
          displayFields: Type.Optional(Type.Array(Type.String())),
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PreviewAppFormFieldsGetReferenceTableFieldForm' },
)

export type PreviewAppFormFieldsGetReferenceTableFieldForm = Static<
  typeof PreviewAppFormFieldsGetReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleCheckFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    options: Type.Optional(Type.Record(Type.String(), PreviewAppFormFieldsGetOptionFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    align: Type.Optional(Type.Union([Type.Literal('HORIZONTAL'), Type.Literal('VERTICAL')])),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetSingleCheckFieldForm' },
)

export type PreviewAppFormFieldsGetSingleCheckFieldForm = Static<
  typeof PreviewAppFormFieldsGetSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleLineTextFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    expression: Type.Optional(Type.String()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    minLength: Type.Optional(Type.Integer()),
    unique: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    maxLength: Type.Optional(Type.Integer()),
    hideExpression: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetSingleLineTextFieldForm' },
)

export type PreviewAppFormFieldsGetSingleLineTextFieldForm = Static<
  typeof PreviewAppFormFieldsGetSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String({ maxLength: 128 })),
    options: Type.Optional(Type.Record(Type.String(), PreviewAppFormFieldsGetOptionFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetSingleSelectFieldForm' },
)

export type PreviewAppFormFieldsGetSingleSelectFieldForm = Static<
  typeof PreviewAppFormFieldsGetSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetStatusAssigneeFieldForm' },
)

export type PreviewAppFormFieldsGetStatusAssigneeFieldForm = Static<
  typeof PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsGetStatusFieldFormSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetStatusFieldForm' },
)

export type PreviewAppFormFieldsGetStatusFieldForm = Static<
  typeof PreviewAppFormFieldsGetStatusFieldFormSchema
>

export const PreviewAppFormFieldsGetTimeFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    defaultValue: Type.Optional(Type.String()),
    defaultNowValue: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetTimeFieldForm' },
)

export type PreviewAppFormFieldsGetTimeFieldForm = Static<
  typeof PreviewAppFormFieldsGetTimeFieldFormSchema
>

export const PreviewAppFormFieldsGetUserSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    entities: Type.Optional(Type.Array(PreviewAppFormFieldsGetEntityFormSchema)),
    defaultValue: Type.Optional(Type.Array(PreviewAppFormFieldsGetEntityFormSchema)),
    label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CATEGORY'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('GROUP'),
      Type.Literal('GROUP_SELECT'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('STATUS'),
      Type.Literal('STATUS_ASSIGNEE'),
      Type.Literal('SUBTABLE'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
    ]),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsGetUserSelectFieldForm' },
)

export type PreviewAppFormFieldsGetUserSelectFieldForm = Static<
  typeof PreviewAppFormFieldsGetUserSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetTableFormSchema = Type.Cyclic(
  {
    PreviewAppFormFieldsGetTableFormSchema: Type.Object({
      noLabel: Type.Optional(Type.Boolean()),
      code: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      label: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
      fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Union([
            PreviewAppFormFieldsGetCalcFieldFormSchema,
            PreviewAppFormFieldsGetCategoryFieldFormSchema,
            PreviewAppFormFieldsGetDateFieldFormSchema,
            PreviewAppFormFieldsGetDatetimeFieldFormSchema,
            PreviewAppFormFieldsGetDecimalFieldFormSchema,
            PreviewAppFormFieldsGetEditorFieldFormSchema,
            PreviewAppFormFieldsGetFileFieldFormSchema,
            PreviewAppFormFieldsGetGroupFieldFormSchema,
            PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
            PreviewAppFormFieldsGetLinkFieldFormSchema,
            PreviewAppFormFieldsGetLookupFieldFormSchema,
            PreviewAppFormFieldsGetModifiedAtFieldFormSchema,
            PreviewAppFormFieldsGetModifierFieldFormSchema,
            PreviewAppFormFieldsGetMultipleCheckFieldFormSchema,
            PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema,
            PreviewAppFormFieldsGetMultipleSelectFieldFormSchema,
            PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema,
            PreviewAppFormFieldsGetRecordIdFieldFormSchema,
            PreviewAppFormFieldsGetReferenceTableFieldFormSchema,
            PreviewAppFormFieldsGetSingleCheckFieldFormSchema,
            PreviewAppFormFieldsGetSingleLineTextFieldFormSchema,
            PreviewAppFormFieldsGetSingleSelectFieldFormSchema,
            PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema,
            PreviewAppFormFieldsGetStatusFieldFormSchema,
            Type.Ref('PreviewAppFormFieldsGetTableFormSchema'),
            PreviewAppFormFieldsGetTimeFieldFormSchema,
            PreviewAppFormFieldsGetUserSelectFieldFormSchema,
          ]),
        ),
      ),
      type: Type.Union([
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ]),
    }),
  },
  'PreviewAppFormFieldsGetTableFormSchema',
  { ref: 'PreviewAppFormFieldsGetTableForm' },
)

export type PreviewAppFormFieldsGetTableForm = Static<typeof PreviewAppFormFieldsGetTableFormSchema>

export const PreviewAppFormFieldsPostCalcFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    unit: Type.Optional(
      Type.String({ maxLength: 128, description: 'The Currency settings of the field.' }),
    ),
    expression: Type.Optional(
      Type.String({
        description: 'The formula expression used in the field.\nRequired in the Calculated field.',
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('NUMBER'),
          Type.Literal('NUMBER_DIGIT'),
          Type.Literal('DATETIME'),
          Type.Literal('DATE'),
          Type.Literal('TIME'),
          Type.Literal('HOUR_MINUTE'),
          Type.Literal('DAY_HOUR_MINUTE'),
        ],
        {
          description:
            'The display format for fields with calculations:\n- `NUMBER`: Number (e.g.: 1000)\n- `NUMBER_DIGIT`: Number with thousands separator (e.g.: 1,000)\n- `DATETIME`: Date & time (e.g.: Aug 06, 2012 2:03 PM)\n- `DATE`: Date (e.g.: Aug 06, 2012)\n- `TIME`: Time (e.g.: 2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (e.g.: 29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (e.g.: 1 day 5 hours 47 minutes)\nIf ignored, `NUMBER` will be set.',
        },
      ),
    ),
    unitPosition: Type.Optional(
      Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')], {
        description:
          'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    displayScale: Type.Optional(
      Type.Integer({ description: 'The number of decimal places to display for the field.' }),
    ),
    hideExpression: Type.Optional(
      Type.Boolean({
        description:
          'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
      }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostCalcFieldForm' },
)

export type PreviewAppFormFieldsPostCalcFieldForm = Static<
  typeof PreviewAppFormFieldsPostCalcFieldFormSchema
>

export const PreviewAppFormFieldsPostCategoryFieldFormSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsPostCategoryFieldForm' },
)

export type PreviewAppFormFieldsPostCategoryFieldForm = Static<
  typeof PreviewAppFormFieldsPostCategoryFieldFormSchema
>

export const PreviewAppFormFieldsPostDateFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    unique: Type.Optional(
      Type.Boolean({
        description:
          'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
      }),
    ),
    defaultNowValue: Type.Optional(
      Type.Boolean({
        description:
          'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostDateFieldForm' },
)

export type PreviewAppFormFieldsPostDateFieldForm = Static<
  typeof PreviewAppFormFieldsPostDateFieldFormSchema
>

export const PreviewAppFormFieldsPostDatetimeFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    unique: Type.Optional(
      Type.Boolean({
        description:
          'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
      }),
    ),
    defaultNowValue: Type.Optional(
      Type.Boolean({
        description:
          'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostDatetimeFieldForm' },
)

export type PreviewAppFormFieldsPostDatetimeFieldForm = Static<
  typeof PreviewAppFormFieldsPostDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsPostDecimalFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    maxValue: Type.Optional(
      Type.Integer({ description: 'The maximum number of characters for the field.' }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        maxLength: 1000,
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    unitPosition: Type.Optional(
      Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')], {
        description:
          'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
    minValue: Type.Optional(
      Type.Integer({ description: 'The minimum number of characters for the field.' }),
    ),
    unit: Type.Optional(
      Type.String({ maxLength: 128, description: 'The Currency settings of the field.' }),
    ),
    unique: Type.Optional(
      Type.Boolean({
        description:
          'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
      }),
    ),
    displayScale: Type.Optional(
      Type.Integer({ description: 'The number of decimal places to display for the field.' }),
    ),
    digit: Type.Optional(
      Type.Boolean({
        description:
          'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostDecimalFieldForm' },
)

export type PreviewAppFormFieldsPostDecimalFieldForm = Static<
  typeof PreviewAppFormFieldsPostDecimalFieldFormSchema
>

export const PreviewAppFormFieldsPostEditorFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostEditorFieldForm' },
)

export type PreviewAppFormFieldsPostEditorFieldForm = Static<
  typeof PreviewAppFormFieldsPostEditorFieldFormSchema
>

export const PreviewAppFormFieldsPostEntityFormSchema = Type.Object(
  {
    code: Type.String({
      description:
        'The code for the default value of User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- For User selection field, one of the following values can be specified:\n- User code (log-in name)\n- Group code\n- Department code\n- Function name `LOGINUSER()`\nDepartments cannot be specified for Apps in Guest spaces.\n- For Group selection field, a Group code can be specified.\n- For Department selection field, one of the following values can be specified:\n- Department code\n- Function name `PRIMARY_ORGANIZATION()`\nDeleted or inactive User/Group/Department cannot be specified.',
    }),
    type: Type.Union(
      [
        Type.Literal('USER'),
        Type.Literal('ORGANIZATION'),
        Type.Literal('GROUP'),
        Type.Literal('FUNCTION'),
      ],
      {
        description:
          'The type of the default value of the User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
      },
    ),
  },
  { ref: 'PreviewAppFormFieldsPostEntityForm' },
)

export type PreviewAppFormFieldsPostEntityForm = Static<
  typeof PreviewAppFormFieldsPostEntityFormSchema
>

export const PreviewAppFormFieldsPostFieldMappingFormSchema = Type.Object(
  {
    relatedField: Type.Optional(
      Type.String({
        description:
          'The field code of the field set for the mapping source.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
      }),
    ),
    field: Type.Optional(
      Type.String({
        description:
          'The field code of the field set for the mapping endpoint.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostFieldMappingForm' },
)

export type PreviewAppFormFieldsPostFieldMappingForm = Static<
  typeof PreviewAppFormFieldsPostFieldMappingFormSchema
>

export const PreviewAppFormFieldsPostFileFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    thumbnailSize: Type.Optional(
      Type.Integer({
        description:
          'The size of the image thumbnail in pixels.\nSpecify one of the following:\n- `50`\n- `150`\n- `250`\n- `500`',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostFileFieldForm' },
)

export type PreviewAppFormFieldsPostFileFieldForm = Static<
  typeof PreviewAppFormFieldsPostFileFieldFormSchema
>

export const PreviewAppFormFieldsPostGroupFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    openGroup: Type.Optional(
      Type.Boolean({
        description:
          'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostGroupFieldForm' },
)

export type PreviewAppFormFieldsPostGroupFieldForm = Static<
  typeof PreviewAppFormFieldsPostGroupFieldFormSchema
>

export const PreviewAppFormFieldsPostGroupSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    entities: Type.Optional(
      Type.Array(PreviewAppFormFieldsPostEntityFormSchema, {
        description:
          'An array listing the preset users for the User selection, Group selection, and Department selection field.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.Array(PreviewAppFormFieldsPostEntityFormSchema, {
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostGroupSelectFieldForm' },
)

export type PreviewAppFormFieldsPostGroupSelectFieldForm = Static<
  typeof PreviewAppFormFieldsPostGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostLinkFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    protocol: Type.Optional(
      Type.Union([Type.Literal('WEB'), Type.Literal('CALL'), Type.Literal('MAIL')], {
        description:
          'The Link type settings for the field.\nRequired in the Link field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    minLength: Type.Optional(
      Type.Integer({ description: 'The minimum number of digits for the field.' }),
    ),
    unique: Type.Optional(
      Type.Boolean({
        description:
          'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    maxLength: Type.Optional(
      Type.Integer({ description: 'The maximum number of digits for the field.' }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostLinkFieldForm' },
)

export type PreviewAppFormFieldsPostLinkFieldForm = Static<
  typeof PreviewAppFormFieldsPostLinkFieldFormSchema
>

export const PreviewAppFormFieldsPostLookupFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    lookup: Type.Optional(
      Type.Object(
        {
          lookupPickerFields: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
            }),
          ),
          relatedKeyField: Type.Optional(
            Type.String({
              description:
                'The field code of the **Lookup** field.\nRequired if setting the `lookup` parameter.',
            }),
          ),
          relatedApp: Type.Optional(
            Type.Object(
              {
                app: Type.Optional(
                  Type.Integer({
                    description:
                      'The App ID of the related App of the **Lookup** field.\nEither this parameter or the `lookup.relatedApp.code` parameter is required if setting the `lookup` parameter. If both parameters are set, the `lookup.relatedApp.code` parameter takes priority.',
                  }),
                ),
                code: Type.Optional(
                  Type.String({
                    description:
                      'The App Code of the related App of the **Lookup** field. Either this parameter or the `lookup.relatedApp.app` parameter is required if setting the `lookup` parameter. If both parameters are set, this parameter takes priority.',
                  }),
                ),
              },
              {
                description:
                  'An object containing the settings of the related App of the **Lookup** field.\nRequired if setting the `lookup` parameter.',
              },
            ),
          ),
          fieldMappings: Type.Optional(
            Type.Array(PreviewAppFormFieldsPostFieldMappingFormSchema, {
              description: 'A list of data set for the **Field Mappings** setting.',
            }),
          ),
          sort: Type.Optional(
            Type.String({
              description:
                'The default sort order for the **Filter** setting.\nSpecify in query format. For more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
            }),
          ),
          filterCond: Type.Optional(
            Type.String({
              description:
                'The default filter query for the **Filter** setting.\nSpecify in query format. For more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
            }),
          ),
        },
        {
          description:
            'An object containing the settings of the **Lookup** field.\nRequired if adding a Lookup field.',
        },
      ),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostLookupFieldForm' },
)

export type PreviewAppFormFieldsPostLookupFieldForm = Static<
  typeof PreviewAppFormFieldsPostLookupFieldFormSchema
>

export const PreviewAppFormFieldsPostModifiedAtFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormFieldsPostModifiedAtFieldForm' },
)

export type PreviewAppFormFieldsPostModifiedAtFieldForm = Static<
  typeof PreviewAppFormFieldsPostModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsPostModifierFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormFieldsPostModifierFieldForm' },
)

export type PreviewAppFormFieldsPostModifierFieldForm = Static<
  typeof PreviewAppFormFieldsPostModifierFieldFormSchema
>

export const PreviewAppFormFieldsPostOptionFormSchema = Type.Object(
  {
    index: Type.Integer({
      description:
        'The display order (ascending) of the option, when listed with the other options.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
    }),
    label: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The display name of the option.\nSpecify the same value as `{optionname}`.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
      }),
    ),
  },
  {
    ref: 'PreviewAppFormFieldsPostOptionForm',
    description:
      'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nRequired if setting the `properties.{fieldcode}.options` parameter.\nIf a new option is specified for this parameter, it will be treated as a new option.',
  },
)

export type PreviewAppFormFieldsPostOptionForm = Static<
  typeof PreviewAppFormFieldsPostOptionFormSchema
>

export const PreviewAppFormFieldsPostMultipleCheckFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    defaultValue: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    options: Type.Optional(
      Type.Record(Type.String(), PreviewAppFormFieldsPostOptionFormSchema, {
        description:
          "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    align: Type.Optional(
      Type.Union([Type.Literal('HORIZONTAL'), Type.Literal('VERTICAL')], {
        description:
          'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostMultipleCheckFieldForm' },
)

export type PreviewAppFormFieldsPostMultipleCheckFieldForm = Static<
  typeof PreviewAppFormFieldsPostMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostMultipleLineTextFieldForm' },
)

export type PreviewAppFormFieldsPostMultipleLineTextFieldForm = Static<
  typeof PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPostMultipleSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    defaultValue: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    options: Type.Optional(
      Type.Record(Type.String(), PreviewAppFormFieldsPostOptionFormSchema, {
        description:
          "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostMultipleSelectFieldForm' },
)

export type PreviewAppFormFieldsPostMultipleSelectFieldForm = Static<
  typeof PreviewAppFormFieldsPostMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    entities: Type.Optional(
      Type.Array(PreviewAppFormFieldsPostEntityFormSchema, {
        description:
          'An array listing the preset users for the User selection, Group selection, and Department selection field.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.Array(PreviewAppFormFieldsPostEntityFormSchema, {
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostOrganizationSelectFieldForm' },
)

export type PreviewAppFormFieldsPostOrganizationSelectFieldForm = Static<
  typeof PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostRecordIdFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormFieldsPostRecordIdFieldForm' },
)

export type PreviewAppFormFieldsPostRecordIdFieldForm = Static<
  typeof PreviewAppFormFieldsPostRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsPostReferenceTableFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    referenceTable: Type.Optional(
      Type.Object(
        {
          condition: Type.Optional(
            Type.Object(
              {
                relatedField: Type.Optional(
                  Type.String({
                    description:
                      'The field code of the field selected for **Field in datasource app**.\nRequired if setting the `referenceTable` parameter.',
                  }),
                ),
                field: Type.Optional(
                  Type.String({
                    description:
                      'The field code of the field selected for **Field in this app**.\nRequired if setting the `referenceTable` parameter.',
                  }),
                ),
              },
              {
                description:
                  'An object containing data of the **Fetch Criteria** setting.\nRequired if setting the `referenceTable` parameter.',
              },
            ),
          ),
          size: Type.Optional(
            Type.Integer({
              description:
                'The **Max Records to Display at a Time** setting.\nSpecify one of the following:\n- `1`\n- `3`\n- `5`\n- `10`\n- `20`\n- `30`\n- `40`\n- `50`\nIf ignored, `5` will be set.',
            }),
          ),
          relatedApp: Type.Optional(
            Type.Object(
              {
                app: Type.Optional(
                  Type.Integer({
                    description:
                      'The App ID of the **Datasource App**.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
                  }),
                ),
                code: Type.Optional(
                  Type.String({
                    description:
                      'The App Code of the **Datasource App**.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
                  }),
                ),
              },
              {
                description:
                  'An object containing data of the **Datasource App** setting.\nIf this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.\nRequired if setting the `referenceTable` parameter.',
              },
            ),
          ),
          sort: Type.Optional(
            Type.String({
              description:
                'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
            }),
          ),
          filterCond: Type.Optional(
            Type.String({
              description:
                'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
            }),
          ),
          displayFields: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'A list of field codes of fields specified in the **Datasource App Fields to Display** setting.\nRequired if setting the `referenceTable` parameter.',
            }),
          ),
        },
        {
          description:
            'An object containing the settings of the Related Records field.\nRequired when adding a Related Records field.',
        },
      ),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostReferenceTableFieldForm' },
)

export type PreviewAppFormFieldsPostReferenceTableFieldForm = Static<
  typeof PreviewAppFormFieldsPostReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleCheckFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    options: Type.Optional(
      Type.Record(Type.String(), PreviewAppFormFieldsPostOptionFormSchema, {
        description:
          "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    align: Type.Optional(
      Type.Union([Type.Literal('HORIZONTAL'), Type.Literal('VERTICAL')], {
        description:
          'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostSingleCheckFieldForm' },
)

export type PreviewAppFormFieldsPostSingleCheckFieldForm = Static<
  typeof PreviewAppFormFieldsPostSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleLineTextFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description: 'The formula expression used in the field.\nRequired in the Calculated field.',
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    minLength: Type.Optional(
      Type.Integer({ description: 'The minimum number of digits for the field.' }),
    ),
    unique: Type.Optional(
      Type.Boolean({
        description:
          'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    maxLength: Type.Optional(
      Type.Integer({ description: 'The maximum number of digits for the field.' }),
    ),
    hideExpression: Type.Optional(
      Type.Boolean({
        description:
          'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
      }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostSingleLineTextFieldForm' },
)

export type PreviewAppFormFieldsPostSingleLineTextFieldForm = Static<
  typeof PreviewAppFormFieldsPostSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    options: Type.Optional(
      Type.Record(Type.String(), PreviewAppFormFieldsPostOptionFormSchema, {
        description:
          "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostSingleSelectFieldForm' },
)

export type PreviewAppFormFieldsPostSingleSelectFieldForm = Static<
  typeof PreviewAppFormFieldsPostSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsPostStatusAssigneeFieldForm' },
)

export type PreviewAppFormFieldsPostStatusAssigneeFieldForm = Static<
  typeof PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsPostStatusFieldFormSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsPostStatusFieldForm' },
)

export type PreviewAppFormFieldsPostStatusFieldForm = Static<
  typeof PreviewAppFormFieldsPostStatusFieldFormSchema
>

export const PreviewAppFormFieldsPostTimeFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    defaultNowValue: Type.Optional(
      Type.Boolean({
        description:
          'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostTimeFieldForm' },
)

export type PreviewAppFormFieldsPostTimeFieldForm = Static<
  typeof PreviewAppFormFieldsPostTimeFieldFormSchema
>

export const PreviewAppFormFieldsPostUserSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    entities: Type.Optional(
      Type.Array(PreviewAppFormFieldsPostEntityFormSchema, {
        description:
          'An array listing the preset users for the User selection, Group selection, and Department selection field.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.Array(PreviewAppFormFieldsPostEntityFormSchema, {
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPostUserSelectFieldForm' },
)

export type PreviewAppFormFieldsPostUserSelectFieldForm = Static<
  typeof PreviewAppFormFieldsPostUserSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostTableFormSchema = Type.Cyclic(
  {
    PreviewAppFormFieldsPostTableFormSchema: Type.Object({
      noLabel: Type.Optional(
        Type.Boolean({
          description:
            "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
        }),
      ),
      code: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
        }),
      ),
      label: Type.Optional(
        Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
      ),
      fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Union([
            PreviewAppFormFieldsPostCalcFieldFormSchema,
            PreviewAppFormFieldsPostCategoryFieldFormSchema,
            PreviewAppFormFieldsPostDateFieldFormSchema,
            PreviewAppFormFieldsPostDatetimeFieldFormSchema,
            PreviewAppFormFieldsPostDecimalFieldFormSchema,
            PreviewAppFormFieldsPostEditorFieldFormSchema,
            PreviewAppFormFieldsPostFileFieldFormSchema,
            PreviewAppFormFieldsPostGroupFieldFormSchema,
            PreviewAppFormFieldsPostGroupSelectFieldFormSchema,
            PreviewAppFormFieldsPostLinkFieldFormSchema,
            PreviewAppFormFieldsPostLookupFieldFormSchema,
            PreviewAppFormFieldsPostModifiedAtFieldFormSchema,
            PreviewAppFormFieldsPostModifierFieldFormSchema,
            PreviewAppFormFieldsPostMultipleCheckFieldFormSchema,
            PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema,
            PreviewAppFormFieldsPostMultipleSelectFieldFormSchema,
            PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema,
            PreviewAppFormFieldsPostRecordIdFieldFormSchema,
            PreviewAppFormFieldsPostReferenceTableFieldFormSchema,
            PreviewAppFormFieldsPostSingleCheckFieldFormSchema,
            PreviewAppFormFieldsPostSingleLineTextFieldFormSchema,
            PreviewAppFormFieldsPostSingleSelectFieldFormSchema,
            PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema,
            PreviewAppFormFieldsPostStatusFieldFormSchema,
            Type.Ref('PreviewAppFormFieldsPostTableFormSchema'),
            PreviewAppFormFieldsPostTimeFieldFormSchema,
            PreviewAppFormFieldsPostUserSelectFieldFormSchema,
          ]),
          {
            description:
              'An object containing data of fields in a table.\nThe parameters of this object are the same as the `properties` parameter.\nRequired when adding a table.',
          },
        ),
      ),
      type: Type.Union(
        [
          Type.Literal('CALC'),
          Type.Literal('CATEGORY'),
          Type.Literal('CHECK_BOX'),
          Type.Literal('CREATED_TIME'),
          Type.Literal('CREATOR'),
          Type.Literal('DATE'),
          Type.Literal('DATETIME'),
          Type.Literal('DROP_DOWN'),
          Type.Literal('FILE'),
          Type.Literal('GROUP'),
          Type.Literal('GROUP_SELECT'),
          Type.Literal('LINK'),
          Type.Literal('MODIFIER'),
          Type.Literal('MULTI_LINE_TEXT'),
          Type.Literal('MULTI_SELECT'),
          Type.Literal('NUMBER'),
          Type.Literal('ORGANIZATION_SELECT'),
          Type.Literal('RADIO_BUTTON'),
          Type.Literal('RECORD_NUMBER'),
          Type.Literal('REFERENCE_TABLE'),
          Type.Literal('RICH_TEXT'),
          Type.Literal('SINGLE_LINE_TEXT'),
          Type.Literal('STATUS'),
          Type.Literal('STATUS_ASSIGNEE'),
          Type.Literal('SUBTABLE'),
          Type.Literal('TIME'),
          Type.Literal('UPDATED_TIME'),
          Type.Literal('USER_SELECT'),
        ],
        {
          description:
            "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
        },
      ),
    }),
  },
  'PreviewAppFormFieldsPostTableFormSchema',
  { ref: 'PreviewAppFormFieldsPostTableForm' },
)

export type PreviewAppFormFieldsPostTableForm = Static<
  typeof PreviewAppFormFieldsPostTableFormSchema
>

export const PreviewAppFormFieldsPutCalcFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    unit: Type.Optional(
      Type.String({ maxLength: 128, description: 'The Currency settings of the field.' }),
    ),
    expression: Type.Optional(
      Type.String({ description: 'The formula expression used in the field.' }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('NUMBER'),
          Type.Literal('NUMBER_DIGIT'),
          Type.Literal('DATETIME'),
          Type.Literal('DATE'),
          Type.Literal('TIME'),
          Type.Literal('HOUR_MINUTE'),
          Type.Literal('DAY_HOUR_MINUTE'),
        ],
        {
          description:
            'The display format for fields with calculations:\n- `NUMBER`: Number (1000)\n- `NUMBER_DIGIT`: Number with thousands separator (1,000)\n- `DATETIME`: Date & time (Aug 06, 2012 2:03 PM)\n- `DATE`: Date (Aug 06, 2012)\n- `TIME`: Time (2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (1 day 5 hours 47 minutes)',
        },
      ),
    ),
    unitPosition: Type.Optional(
      Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')], {
        description:
          'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    displayScale: Type.Optional(
      Type.Integer({ description: 'The number of decimal places to display for the field.' }),
    ),
    hideExpression: Type.Optional(
      Type.Boolean({
        description:
          'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
      }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutCalcFieldForm' },
)

export type PreviewAppFormFieldsPutCalcFieldForm = Static<
  typeof PreviewAppFormFieldsPutCalcFieldFormSchema
>

export const PreviewAppFormFieldsPutCategoryFieldFormSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsPutCategoryFieldForm' },
)

export type PreviewAppFormFieldsPutCategoryFieldForm = Static<
  typeof PreviewAppFormFieldsPutCategoryFieldFormSchema
>

export const PreviewAppFormFieldsPutDateFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    unique: Type.Optional(
      Type.Boolean({
        description:
          'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
      }),
    ),
    defaultNowValue: Type.Optional(
      Type.Boolean({
        description:
          'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutDateFieldForm' },
)

export type PreviewAppFormFieldsPutDateFieldForm = Static<
  typeof PreviewAppFormFieldsPutDateFieldFormSchema
>

export const PreviewAppFormFieldsPutDatetimeFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    unique: Type.Optional(
      Type.Boolean({
        description:
          'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
      }),
    ),
    defaultNowValue: Type.Optional(
      Type.Boolean({
        description:
          'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutDatetimeFieldForm' },
)

export type PreviewAppFormFieldsPutDatetimeFieldForm = Static<
  typeof PreviewAppFormFieldsPutDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsPutDecimalFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    maxValue: Type.Optional(
      Type.Integer({ description: 'The maximum number of characters for the field.' }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        maxLength: 1000,
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    unitPosition: Type.Optional(
      Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')], {
        description:
          'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
    minValue: Type.Optional(
      Type.Integer({ description: 'The minimum number of characters for the field.' }),
    ),
    unit: Type.Optional(
      Type.String({ maxLength: 128, description: 'The Currency settings of the field.' }),
    ),
    unique: Type.Optional(
      Type.Boolean({
        description:
          'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
      }),
    ),
    displayScale: Type.Optional(
      Type.Integer({ description: 'The number of decimal places to display for the field.' }),
    ),
    digit: Type.Optional(
      Type.Boolean({
        description:
          'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutDecimalFieldForm' },
)

export type PreviewAppFormFieldsPutDecimalFieldForm = Static<
  typeof PreviewAppFormFieldsPutDecimalFieldFormSchema
>

export const PreviewAppFormFieldsPutEditorFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutEditorFieldForm' },
)

export type PreviewAppFormFieldsPutEditorFieldForm = Static<
  typeof PreviewAppFormFieldsPutEditorFieldFormSchema
>

export const PreviewAppFormFieldsPutEntityFormSchema = Type.Object(
  {
    code: Type.String({
      description:
        'The code of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- For User selection fields, specify one of:\n- User login name\n- Group code\n- Department code\n- Function name (`LOGINUSER()` only)\nFor Apps in Guest Spaces, only User, Group, and Function can be specified.\n- For Group selection fields, specify the Group code.\n- For Department selection fields, specify one of:\n- Department code\n- Function name (`PRIMARY_ORGANIZATION()` only)\nDeleted or disabled Users/Groups/Departments cannot be specified.',
    }),
    type: Type.Union(
      [
        Type.Literal('USER'),
        Type.Literal('ORGANIZATION'),
        Type.Literal('GROUP'),
        Type.Literal('FUNCTION'),
      ],
      {
        description:
          'The type of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
      },
    ),
  },
  { ref: 'PreviewAppFormFieldsPutEntityForm' },
)

export type PreviewAppFormFieldsPutEntityForm = Static<
  typeof PreviewAppFormFieldsPutEntityFormSchema
>

export const PreviewAppFormFieldsPutFieldMappingFormSchema = Type.Object(
  {
    relatedField: Type.Optional(
      Type.String({
        description:
          'The field code of the field set for the mapping source.\nRequired, if setting the `lookup` parameter.',
      }),
    ),
    field: Type.Optional(
      Type.String({
        description:
          'The field code of the field set for the mapping endpoint. Required, if setting the `lookup` parameter.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutFieldMappingForm' },
)

export type PreviewAppFormFieldsPutFieldMappingForm = Static<
  typeof PreviewAppFormFieldsPutFieldMappingFormSchema
>

export const PreviewAppFormFieldsPutFileFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    thumbnailSize: Type.Optional(
      Type.Integer({
        description:
          'The size of the image thumbnail in pixels.\nSpecify one of the following: 50, 150, 250, 500',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutFileFieldForm' },
)

export type PreviewAppFormFieldsPutFileFieldForm = Static<
  typeof PreviewAppFormFieldsPutFileFieldFormSchema
>

export const PreviewAppFormFieldsPutGroupFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    openGroup: Type.Optional(
      Type.Boolean({
        description:
          'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutGroupFieldForm' },
)

export type PreviewAppFormFieldsPutGroupFieldForm = Static<
  typeof PreviewAppFormFieldsPutGroupFieldFormSchema
>

export const PreviewAppFormFieldsPutGroupSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    entities: Type.Optional(
      Type.Array(PreviewAppFormFieldsPutEntityFormSchema, {
        description: 'An array listing the preset users for the field.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.Array(PreviewAppFormFieldsPutEntityFormSchema, {
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutGroupSelectFieldForm' },
)

export type PreviewAppFormFieldsPutGroupSelectFieldForm = Static<
  typeof PreviewAppFormFieldsPutGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutLinkFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    protocol: Type.Optional(
      Type.Union([Type.Literal('WEB'), Type.Literal('CALL'), Type.Literal('MAIL')], {
        description:
          'The Link type settings for the field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    minLength: Type.Optional(
      Type.Integer({ description: 'The minimum number of digits for the field.' }),
    ),
    unique: Type.Optional(
      Type.Boolean({
        description:
          'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    maxLength: Type.Optional(
      Type.Integer({ description: 'The maximum number of digits for the field.' }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutLinkFieldForm' },
)

export type PreviewAppFormFieldsPutLinkFieldForm = Static<
  typeof PreviewAppFormFieldsPutLinkFieldFormSchema
>

export const PreviewAppFormFieldsPutLookupFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    lookup: Type.Optional(
      Type.Object(
        {
          lookupPickerFields: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
            }),
          ),
          relatedKeyField: Type.Optional(Type.String()),
          relatedApp: Type.Optional(
            Type.Object({ app: Type.Optional(Type.Integer()), code: Type.Optional(Type.String()) }),
          ),
          fieldMappings: Type.Optional(
            Type.Array(PreviewAppFormFieldsPutFieldMappingFormSchema, {
              description: 'A list of data set for the **Field Mappings** setting.',
            }),
          ),
          sort: Type.Optional(
            Type.String({
              description:
                'The default sort order for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
            }),
          ),
          filterCond: Type.Optional(
            Type.String({
              description:
                'The default filter query for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
            }),
          ),
        },
        { description: 'An object containing the settings of the Lookup field.' },
      ),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutLookupFieldForm' },
)

export type PreviewAppFormFieldsPutLookupFieldForm = Static<
  typeof PreviewAppFormFieldsPutLookupFieldFormSchema
>

export const PreviewAppFormFieldsPutModifiedAtFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormFieldsPutModifiedAtFieldForm' },
)

export type PreviewAppFormFieldsPutModifiedAtFieldForm = Static<
  typeof PreviewAppFormFieldsPutModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsPutModifierFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormFieldsPutModifierFieldForm' },
)

export type PreviewAppFormFieldsPutModifierFieldForm = Static<
  typeof PreviewAppFormFieldsPutModifierFieldFormSchema
>

export const PreviewAppFormFieldsPutOptionFormSchema = Type.Object(
  {
    index: Type.Integer({
      description:
        'The display order (ascending) of the option, when listed with the other options.\nRequired, if setting the `properties.{fieldcode}.options` parameter.',
    }),
    label: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The display name of the option.\nIf a new option is specified for `properties.{fieldcode}.options.{optionname}`, specify the same value for this parameter.',
      }),
    ),
  },
  {
    ref: 'PreviewAppFormFieldsPutOptionForm',
    description:
      'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nIf a new option is specified for this parameter, it will be treated as a new option.',
  },
)

export type PreviewAppFormFieldsPutOptionForm = Static<
  typeof PreviewAppFormFieldsPutOptionFormSchema
>

export const PreviewAppFormFieldsPutMultipleCheckFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    options: Type.Optional(
      Type.Record(Type.String(), PreviewAppFormFieldsPutOptionFormSchema, {
        description: "An object including data of the field's options.",
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    align: Type.Optional(
      Type.Union([Type.Literal('HORIZONTAL'), Type.Literal('VERTICAL')], {
        description:
          'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutMultipleCheckFieldForm' },
)

export type PreviewAppFormFieldsPutMultipleCheckFieldForm = Static<
  typeof PreviewAppFormFieldsPutMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutMultipleLineTextFieldForm' },
)

export type PreviewAppFormFieldsPutMultipleLineTextFieldForm = Static<
  typeof PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPutMultipleSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    options: Type.Optional(
      Type.Record(Type.String(), PreviewAppFormFieldsPutOptionFormSchema, {
        description: "An object including data of the field's options.",
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutMultipleSelectFieldForm' },
)

export type PreviewAppFormFieldsPutMultipleSelectFieldForm = Static<
  typeof PreviewAppFormFieldsPutMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    entities: Type.Optional(
      Type.Array(PreviewAppFormFieldsPutEntityFormSchema, {
        description: 'An array listing the preset users for the field.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.Array(PreviewAppFormFieldsPutEntityFormSchema, {
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutOrganizationSelectFieldForm' },
)

export type PreviewAppFormFieldsPutOrganizationSelectFieldForm = Static<
  typeof PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutRecordIdFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormFieldsPutRecordIdFieldForm' },
)

export type PreviewAppFormFieldsPutRecordIdFieldForm = Static<
  typeof PreviewAppFormFieldsPutRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsPutReferenceTableFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    referenceTable: Type.Optional(
      Type.Object(
        {
          condition: Type.Optional(
            Type.Object(
              {
                relatedField: Type.Optional(
                  Type.String({
                    description:
                      'The field code of the field selected for **Field in datasource app**.',
                  }),
                ),
                field: Type.Optional(
                  Type.String({
                    description: 'The field code of the field selected for **Field in this app**.',
                  }),
                ),
              },
              { description: 'An object containing data of the **Fetch Criteria** setting.' },
            ),
          ),
          size: Type.Optional(
            Type.Integer({
              description:
                'The **Max Records to Display at a Time** setting.\nSpecify one of the following: 1, 3, 5, 10, 20, 30, 40, 50',
            }),
          ),
          relatedApp: Type.Optional(
            Type.Object(
              {
                app: Type.Optional(
                  Type.Integer({
                    description:
                      'The App ID of the Datasource App. If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
                  }),
                ),
                code: Type.Optional(
                  Type.String({
                    description:
                      'The App Code of the Datasource App.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
                  }),
                ),
              },
              {
                description:
                  'An object containing data of the **Datasource App** setting.\nIf this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.',
              },
            ),
          ),
          sort: Type.Optional(
            Type.String({
              description:
                'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
            }),
          ),
          filterCond: Type.Optional(
            Type.String({
              description:
                'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
            }),
          ),
          displayFields: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'A list of field codes of fields specified in the **Datasource App Fields to Display** setting.',
            }),
          ),
        },
        { description: 'An object containing the settings of the Related Records field.' },
      ),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutReferenceTableFieldForm' },
)

export type PreviewAppFormFieldsPutReferenceTableFieldForm = Static<
  typeof PreviewAppFormFieldsPutReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleCheckFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    options: Type.Optional(
      Type.Record(Type.String(), PreviewAppFormFieldsPutOptionFormSchema, {
        description: "An object including data of the field's options.",
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    align: Type.Optional(
      Type.Union([Type.Literal('HORIZONTAL'), Type.Literal('VERTICAL')], {
        description:
          'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutSingleCheckFieldForm' },
)

export type PreviewAppFormFieldsPutSingleCheckFieldForm = Static<
  typeof PreviewAppFormFieldsPutSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleLineTextFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    expression: Type.Optional(
      Type.String({ description: 'The formula expression used in the field.' }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    minLength: Type.Optional(
      Type.Integer({ description: 'The minimum number of digits for the field.' }),
    ),
    unique: Type.Optional(
      Type.Boolean({
        description:
          'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    maxLength: Type.Optional(
      Type.Integer({ description: 'The maximum number of digits for the field.' }),
    ),
    hideExpression: Type.Optional(
      Type.Boolean({
        description:
          'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
      }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutSingleLineTextFieldForm' },
)

export type PreviewAppFormFieldsPutSingleLineTextFieldForm = Static<
  typeof PreviewAppFormFieldsPutSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    options: Type.Optional(
      Type.Record(Type.String(), PreviewAppFormFieldsPutOptionFormSchema, {
        description: "An object including data of the field's options.",
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutSingleSelectFieldForm' },
)

export type PreviewAppFormFieldsPutSingleSelectFieldForm = Static<
  typeof PreviewAppFormFieldsPutSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsPutStatusAssigneeFieldForm' },
)

export type PreviewAppFormFieldsPutStatusAssigneeFieldForm = Static<
  typeof PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsPutStatusFieldFormSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppFormFieldsPutStatusFieldForm' },
)

export type PreviewAppFormFieldsPutStatusFieldForm = Static<
  typeof PreviewAppFormFieldsPutStatusFieldFormSchema
>

export const PreviewAppFormFieldsPutTimeFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    defaultNowValue: Type.Optional(
      Type.Boolean({
        description:
          'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutTimeFieldForm' },
)

export type PreviewAppFormFieldsPutTimeFieldForm = Static<
  typeof PreviewAppFormFieldsPutTimeFieldFormSchema
>

export const PreviewAppFormFieldsPutUserSelectFieldFormSchema = Type.Object(
  {
    noLabel: Type.Optional(
      Type.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    entities: Type.Optional(
      Type.Array(PreviewAppFormFieldsPutEntityFormSchema, {
        description: 'An array listing the preset users for the field.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.Array(PreviewAppFormFieldsPutEntityFormSchema, {
        description:
          'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      }),
    ),
    label: Type.Optional(
      Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CATEGORY'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('GROUP'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('STATUS'),
        Type.Literal('STATUS_ASSIGNEE'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      }),
    ),
  },
  { ref: 'PreviewAppFormFieldsPutUserSelectFieldForm' },
)

export type PreviewAppFormFieldsPutUserSelectFieldForm = Static<
  typeof PreviewAppFormFieldsPutUserSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutTableFormSchema = Type.Cyclic(
  {
    PreviewAppFormFieldsPutTableFormSchema: Type.Object({
      noLabel: Type.Optional(
        Type.Boolean({
          description:
            "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
        }),
      ),
      code: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
        }),
      ),
      label: Type.Optional(
        Type.String({ minLength: 1, maxLength: 128, description: 'The field name.' }),
      ),
      fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Union([
            PreviewAppFormFieldsPutCalcFieldFormSchema,
            PreviewAppFormFieldsPutCategoryFieldFormSchema,
            PreviewAppFormFieldsPutDateFieldFormSchema,
            PreviewAppFormFieldsPutDatetimeFieldFormSchema,
            PreviewAppFormFieldsPutDecimalFieldFormSchema,
            PreviewAppFormFieldsPutEditorFieldFormSchema,
            PreviewAppFormFieldsPutFileFieldFormSchema,
            PreviewAppFormFieldsPutGroupFieldFormSchema,
            PreviewAppFormFieldsPutGroupSelectFieldFormSchema,
            PreviewAppFormFieldsPutLinkFieldFormSchema,
            PreviewAppFormFieldsPutLookupFieldFormSchema,
            PreviewAppFormFieldsPutModifiedAtFieldFormSchema,
            PreviewAppFormFieldsPutModifierFieldFormSchema,
            PreviewAppFormFieldsPutMultipleCheckFieldFormSchema,
            PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema,
            PreviewAppFormFieldsPutMultipleSelectFieldFormSchema,
            PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema,
            PreviewAppFormFieldsPutRecordIdFieldFormSchema,
            PreviewAppFormFieldsPutReferenceTableFieldFormSchema,
            PreviewAppFormFieldsPutSingleCheckFieldFormSchema,
            PreviewAppFormFieldsPutSingleLineTextFieldFormSchema,
            PreviewAppFormFieldsPutSingleSelectFieldFormSchema,
            PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema,
            PreviewAppFormFieldsPutStatusFieldFormSchema,
            Type.Ref('PreviewAppFormFieldsPutTableFormSchema'),
            PreviewAppFormFieldsPutTimeFieldFormSchema,
            PreviewAppFormFieldsPutUserSelectFieldFormSchema,
          ]),
          {
            description:
              'An object containing data of fields in a table.\nThe parameters of this object are the same as the properties parameter.',
          },
        ),
      ),
      type: Type.Union(
        [
          Type.Literal('CALC'),
          Type.Literal('CATEGORY'),
          Type.Literal('CHECK_BOX'),
          Type.Literal('CREATED_TIME'),
          Type.Literal('CREATOR'),
          Type.Literal('DATE'),
          Type.Literal('DATETIME'),
          Type.Literal('DROP_DOWN'),
          Type.Literal('FILE'),
          Type.Literal('GROUP'),
          Type.Literal('GROUP_SELECT'),
          Type.Literal('LINK'),
          Type.Literal('MODIFIER'),
          Type.Literal('MULTI_LINE_TEXT'),
          Type.Literal('MULTI_SELECT'),
          Type.Literal('NUMBER'),
          Type.Literal('ORGANIZATION_SELECT'),
          Type.Literal('RADIO_BUTTON'),
          Type.Literal('RECORD_NUMBER'),
          Type.Literal('REFERENCE_TABLE'),
          Type.Literal('RICH_TEXT'),
          Type.Literal('SINGLE_LINE_TEXT'),
          Type.Literal('STATUS'),
          Type.Literal('STATUS_ASSIGNEE'),
          Type.Literal('SUBTABLE'),
          Type.Literal('TIME'),
          Type.Literal('UPDATED_TIME'),
          Type.Literal('USER_SELECT'),
        ],
        {
          description:
            "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
        },
      ),
    }),
  },
  'PreviewAppFormFieldsPutTableFormSchema',
  { ref: 'PreviewAppFormFieldsPutTableForm' },
)

export type PreviewAppFormFieldsPutTableForm = Static<typeof PreviewAppFormFieldsPutTableFormSchema>

export const PreviewAppFormLayoutGetCalcFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetCalcField' },
)

export type PreviewAppFormLayoutGetCalcField = Static<typeof PreviewAppFormLayoutGetCalcFieldSchema>

export const PreviewAppFormLayoutGetCreatedAtFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetCreatedAtField' },
)

export type PreviewAppFormLayoutGetCreatedAtField = Static<
  typeof PreviewAppFormLayoutGetCreatedAtFieldSchema
>

export const PreviewAppFormLayoutGetCreatorFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetCreatorField' },
)

export type PreviewAppFormLayoutGetCreatorField = Static<
  typeof PreviewAppFormLayoutGetCreatorFieldSchema
>

export const PreviewAppFormLayoutGetDateFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetDateField' },
)

export type PreviewAppFormLayoutGetDateField = Static<typeof PreviewAppFormLayoutGetDateFieldSchema>

export const PreviewAppFormLayoutGetDatetimeFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetDatetimeField' },
)

export type PreviewAppFormLayoutGetDatetimeField = Static<
  typeof PreviewAppFormLayoutGetDatetimeFieldSchema
>

export const PreviewAppFormLayoutGetDecimalFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetDecimalField' },
)

export type PreviewAppFormLayoutGetDecimalField = Static<
  typeof PreviewAppFormLayoutGetDecimalFieldSchema
>

export const PreviewAppFormLayoutGetEditorFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(
      Type.Object({
        innerHeight: Type.Optional(Type.Integer()),
        width: Type.Optional(Type.Integer()),
      }),
    ),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetEditorField' },
)

export type PreviewAppFormLayoutGetEditorField = Static<
  typeof PreviewAppFormLayoutGetEditorFieldSchema
>

export const PreviewAppFormLayoutGetFileFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetFileField' },
)

export type PreviewAppFormLayoutGetFileField = Static<typeof PreviewAppFormLayoutGetFileFieldSchema>

export const PreviewAppFormLayoutGetLabelFieldSchema = Type.Object(
  {
    elementId: Type.Optional(Type.String({ maxLength: 64 })),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    label: Type.Optional(Type.String()),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetLabelField' },
)

export type PreviewAppFormLayoutGetLabelField = Static<
  typeof PreviewAppFormLayoutGetLabelFieldSchema
>

export const PreviewAppFormLayoutGetSingleLineTextFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetSingleLineTextField' },
)

export type PreviewAppFormLayoutGetSingleLineTextField = Static<
  typeof PreviewAppFormLayoutGetSingleLineTextFieldSchema
>

export const PreviewAppFormLayoutGetMultipleLineTextFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(
      Type.Object({
        innerHeight: Type.Optional(Type.Integer()),
        width: Type.Optional(Type.Integer()),
      }),
    ),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetMultipleLineTextField' },
)

export type PreviewAppFormLayoutGetMultipleLineTextField = Static<
  typeof PreviewAppFormLayoutGetMultipleLineTextFieldSchema
>

export const PreviewAppFormLayoutGetMultipleCheckFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetMultipleCheckField' },
)

export type PreviewAppFormLayoutGetMultipleCheckField = Static<
  typeof PreviewAppFormLayoutGetMultipleCheckFieldSchema
>

export const PreviewAppFormLayoutGetSingleCheckFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetSingleCheckField' },
)

export type PreviewAppFormLayoutGetSingleCheckField = Static<
  typeof PreviewAppFormLayoutGetSingleCheckFieldSchema
>

export const PreviewAppFormLayoutGetSingleSelectFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetSingleSelectField' },
)

export type PreviewAppFormLayoutGetSingleSelectField = Static<
  typeof PreviewAppFormLayoutGetSingleSelectFieldSchema
>

export const PreviewAppFormLayoutGetMultipleSelectFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetMultipleSelectField' },
)

export type PreviewAppFormLayoutGetMultipleSelectField = Static<
  typeof PreviewAppFormLayoutGetMultipleSelectFieldSchema
>

export const PreviewAppFormLayoutGetTimeFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetTimeField' },
)

export type PreviewAppFormLayoutGetTimeField = Static<typeof PreviewAppFormLayoutGetTimeFieldSchema>

export const PreviewAppFormLayoutGetUserSelectFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetUserSelectField' },
)

export type PreviewAppFormLayoutGetUserSelectField = Static<
  typeof PreviewAppFormLayoutGetUserSelectFieldSchema
>

export const PreviewAppFormLayoutGetLinkFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetLinkField' },
)

export type PreviewAppFormLayoutGetLinkField = Static<typeof PreviewAppFormLayoutGetLinkFieldSchema>

export const PreviewAppFormLayoutGetLookupFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetLookupField' },
)

export type PreviewAppFormLayoutGetLookupField = Static<
  typeof PreviewAppFormLayoutGetLookupFieldSchema
>

export const PreviewAppFormLayoutGetReferenceTableFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetReferenceTableField' },
)

export type PreviewAppFormLayoutGetReferenceTableField = Static<
  typeof PreviewAppFormLayoutGetReferenceTableFieldSchema
>

export const PreviewAppFormLayoutGetSpacerFieldSchema = Type.Object(
  {
    elementId: Type.Optional(Type.String({ maxLength: 64 })),
    size: Type.Optional(
      Type.Object({ width: Type.Optional(Type.Integer()), height: Type.Optional(Type.Integer()) }),
    ),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetSpacerField' },
)

export type PreviewAppFormLayoutGetSpacerField = Static<
  typeof PreviewAppFormLayoutGetSpacerFieldSchema
>

export const PreviewAppFormLayoutGetHrFieldSchema = Type.Object(
  {
    elementId: Type.Optional(Type.String({ maxLength: 64 })),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetHrField' },
)

export type PreviewAppFormLayoutGetHrField = Static<typeof PreviewAppFormLayoutGetHrFieldSchema>

export const PreviewAppFormLayoutGetRecordIdFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetRecordIdField' },
)

export type PreviewAppFormLayoutGetRecordIdField = Static<
  typeof PreviewAppFormLayoutGetRecordIdFieldSchema
>

export const PreviewAppFormLayoutGetModifierFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetModifierField' },
)

export type PreviewAppFormLayoutGetModifierField = Static<
  typeof PreviewAppFormLayoutGetModifierFieldSchema
>

export const PreviewAppFormLayoutGetModifiedAtFieldSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    size: Type.Optional(Type.Object({ width: Type.Optional(Type.Integer()) })),
    type: Type.Union([
      Type.Literal('CALC'),
      Type.Literal('CHECK_BOX'),
      Type.Literal('CREATED_TIME'),
      Type.Literal('CREATOR'),
      Type.Literal('DATE'),
      Type.Literal('DATETIME'),
      Type.Literal('DROP_DOWN'),
      Type.Literal('FILE'),
      Type.Literal('HR'),
      Type.Literal('LABEL'),
      Type.Literal('LINK'),
      Type.Literal('MODIFIER'),
      Type.Literal('MULTI_LINE_TEXT'),
      Type.Literal('MULTI_SELECT'),
      Type.Literal('NUMBER'),
      Type.Literal('RADIO_BUTTON'),
      Type.Literal('RECORD_NUMBER'),
      Type.Literal('REFERENCE_TABLE'),
      Type.Literal('RICH_TEXT'),
      Type.Literal('SINGLE_LINE_TEXT'),
      Type.Literal('SPACER'),
      Type.Literal('TIME'),
      Type.Literal('UPDATED_TIME'),
      Type.Literal('USER_SELECT'),
      Type.Literal('ORGANIZATION_SELECT'),
      Type.Literal('GROUP_SELECT'),
    ]),
  },
  { ref: 'PreviewAppFormLayoutGetModifiedAtField' },
)

export type PreviewAppFormLayoutGetModifiedAtField = Static<
  typeof PreviewAppFormLayoutGetModifiedAtFieldSchema
>

export const PreviewAppFormLayoutGetRowSchema = Type.Object(
  {
    fields: Type.Array(
      Type.Union([
        PreviewAppFormLayoutGetLabelFieldSchema,
        PreviewAppFormLayoutGetSingleLineTextFieldSchema,
        PreviewAppFormLayoutGetMultipleLineTextFieldSchema,
        PreviewAppFormLayoutGetEditorFieldSchema,
        PreviewAppFormLayoutGetDecimalFieldSchema,
        PreviewAppFormLayoutGetCalcFieldSchema,
        PreviewAppFormLayoutGetMultipleCheckFieldSchema,
        PreviewAppFormLayoutGetSingleCheckFieldSchema,
        PreviewAppFormLayoutGetSingleSelectFieldSchema,
        PreviewAppFormLayoutGetMultipleSelectFieldSchema,
        PreviewAppFormLayoutGetFileFieldSchema,
        PreviewAppFormLayoutGetDateFieldSchema,
        PreviewAppFormLayoutGetDatetimeFieldSchema,
        PreviewAppFormLayoutGetTimeFieldSchema,
        PreviewAppFormLayoutGetUserSelectFieldSchema,
        PreviewAppFormLayoutGetLinkFieldSchema,
        PreviewAppFormLayoutGetLookupFieldSchema,
        PreviewAppFormLayoutGetReferenceTableFieldSchema,
        PreviewAppFormLayoutGetSpacerFieldSchema,
        PreviewAppFormLayoutGetHrFieldSchema,
        PreviewAppFormLayoutGetRecordIdFieldSchema,
        PreviewAppFormLayoutGetCreatorFieldSchema,
        PreviewAppFormLayoutGetCreatedAtFieldSchema,
        PreviewAppFormLayoutGetModifierFieldSchema,
        PreviewAppFormLayoutGetModifiedAtFieldSchema,
      ]),
    ),
    type: Type.Union([Type.Literal('ROW'), Type.Literal('SUBTABLE'), Type.Literal('GROUP')]),
  },
  { ref: 'PreviewAppFormLayoutGetRow' },
)

export type PreviewAppFormLayoutGetRow = Static<typeof PreviewAppFormLayoutGetRowSchema>

export const PreviewAppFormLayoutGetGroupRowSchema = Type.Object(
  {
    layout: Type.Optional(Type.Array(PreviewAppFormLayoutGetRowSchema)),
    code: Type.String({ maxLength: 128 }),
    type: Type.Union([Type.Literal('ROW'), Type.Literal('SUBTABLE'), Type.Literal('GROUP')]),
  },
  { ref: 'PreviewAppFormLayoutGetGroupRow' },
)

export type PreviewAppFormLayoutGetGroupRow = Static<typeof PreviewAppFormLayoutGetGroupRowSchema>

export const PreviewAppFormLayoutGetSubtableRowSchema = Type.Object(
  {
    code: Type.String({ maxLength: 128 }),
    fields: Type.Array(
      Type.Union([
        PreviewAppFormLayoutGetLabelFieldSchema,
        PreviewAppFormLayoutGetSingleLineTextFieldSchema,
        PreviewAppFormLayoutGetMultipleLineTextFieldSchema,
        PreviewAppFormLayoutGetEditorFieldSchema,
        PreviewAppFormLayoutGetDecimalFieldSchema,
        PreviewAppFormLayoutGetCalcFieldSchema,
        PreviewAppFormLayoutGetMultipleCheckFieldSchema,
        PreviewAppFormLayoutGetSingleCheckFieldSchema,
        PreviewAppFormLayoutGetSingleSelectFieldSchema,
        PreviewAppFormLayoutGetMultipleSelectFieldSchema,
        PreviewAppFormLayoutGetFileFieldSchema,
        PreviewAppFormLayoutGetDateFieldSchema,
        PreviewAppFormLayoutGetDatetimeFieldSchema,
        PreviewAppFormLayoutGetTimeFieldSchema,
        PreviewAppFormLayoutGetUserSelectFieldSchema,
        PreviewAppFormLayoutGetLinkFieldSchema,
        PreviewAppFormLayoutGetLookupFieldSchema,
        PreviewAppFormLayoutGetReferenceTableFieldSchema,
        PreviewAppFormLayoutGetSpacerFieldSchema,
        PreviewAppFormLayoutGetHrFieldSchema,
        PreviewAppFormLayoutGetRecordIdFieldSchema,
        PreviewAppFormLayoutGetCreatorFieldSchema,
        PreviewAppFormLayoutGetCreatedAtFieldSchema,
        PreviewAppFormLayoutGetModifierFieldSchema,
        PreviewAppFormLayoutGetModifiedAtFieldSchema,
      ]),
    ),
    type: Type.Union([Type.Literal('ROW'), Type.Literal('SUBTABLE'), Type.Literal('GROUP')]),
  },
  { ref: 'PreviewAppFormLayoutGetSubtableRow' },
)

export type PreviewAppFormLayoutGetSubtableRow = Static<
  typeof PreviewAppFormLayoutGetSubtableRowSchema
>

export const PreviewAppFormLayoutPutCalcFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutCalcField' },
)

export type PreviewAppFormLayoutPutCalcField = Static<typeof PreviewAppFormLayoutPutCalcFieldSchema>

export const PreviewAppFormLayoutPutCreatedAtFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutCreatedAtField' },
)

export type PreviewAppFormLayoutPutCreatedAtField = Static<
  typeof PreviewAppFormLayoutPutCreatedAtFieldSchema
>

export const PreviewAppFormLayoutPutCreatorFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutCreatorField' },
)

export type PreviewAppFormLayoutPutCreatorField = Static<
  typeof PreviewAppFormLayoutPutCreatorFieldSchema
>

export const PreviewAppFormLayoutPutDateFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutDateField' },
)

export type PreviewAppFormLayoutPutDateField = Static<typeof PreviewAppFormLayoutPutDateFieldSchema>

export const PreviewAppFormLayoutPutDatetimeFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutDatetimeField' },
)

export type PreviewAppFormLayoutPutDatetimeField = Static<
  typeof PreviewAppFormLayoutPutDatetimeFieldSchema
>

export const PreviewAppFormLayoutPutDecimalFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutDecimalField' },
)

export type PreviewAppFormLayoutPutDecimalField = Static<
  typeof PreviewAppFormLayoutPutDecimalFieldSchema
>

export const PreviewAppFormLayoutPutEditorFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          innerHeight: Type.Optional(
            Type.Integer({
              description:
                'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
            }),
          ),
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutEditorField' },
)

export type PreviewAppFormLayoutPutEditorField = Static<
  typeof PreviewAppFormLayoutPutEditorFieldSchema
>

export const PreviewAppFormLayoutPutFileFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutFileField' },
)

export type PreviewAppFormLayoutPutFileField = Static<typeof PreviewAppFormLayoutPutFileFieldSchema>

export const PreviewAppFormLayoutPutLabelFieldSchema = Type.Object(
  {
    elementId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
      }),
    ),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    label: Type.Optional(
      Type.String({
        description:
          'The text to set into the Label field.\nOnly specify for Label fields. If ignored, an empty string is set.',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutLabelField' },
)

export type PreviewAppFormLayoutPutLabelField = Static<
  typeof PreviewAppFormLayoutPutLabelFieldSchema
>

export const PreviewAppFormLayoutPutSingleLineTextFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutSingleLineTextField' },
)

export type PreviewAppFormLayoutPutSingleLineTextField = Static<
  typeof PreviewAppFormLayoutPutSingleLineTextFieldSchema
>

export const PreviewAppFormLayoutPutMultipleLineTextFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          innerHeight: Type.Optional(
            Type.Integer({
              description:
                'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
            }),
          ),
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutMultipleLineTextField' },
)

export type PreviewAppFormLayoutPutMultipleLineTextField = Static<
  typeof PreviewAppFormLayoutPutMultipleLineTextFieldSchema
>

export const PreviewAppFormLayoutPutMultipleCheckFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutMultipleCheckField' },
)

export type PreviewAppFormLayoutPutMultipleCheckField = Static<
  typeof PreviewAppFormLayoutPutMultipleCheckFieldSchema
>

export const PreviewAppFormLayoutPutSingleCheckFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutSingleCheckField' },
)

export type PreviewAppFormLayoutPutSingleCheckField = Static<
  typeof PreviewAppFormLayoutPutSingleCheckFieldSchema
>

export const PreviewAppFormLayoutPutSingleSelectFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutSingleSelectField' },
)

export type PreviewAppFormLayoutPutSingleSelectField = Static<
  typeof PreviewAppFormLayoutPutSingleSelectFieldSchema
>

export const PreviewAppFormLayoutPutMultipleSelectFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutMultipleSelectField' },
)

export type PreviewAppFormLayoutPutMultipleSelectField = Static<
  typeof PreviewAppFormLayoutPutMultipleSelectFieldSchema
>

export const PreviewAppFormLayoutPutTimeFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutTimeField' },
)

export type PreviewAppFormLayoutPutTimeField = Static<typeof PreviewAppFormLayoutPutTimeFieldSchema>

export const PreviewAppFormLayoutPutUserSelectFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutUserSelectField' },
)

export type PreviewAppFormLayoutPutUserSelectField = Static<
  typeof PreviewAppFormLayoutPutUserSelectFieldSchema
>

export const PreviewAppFormLayoutPutLinkFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutLinkField' },
)

export type PreviewAppFormLayoutPutLinkField = Static<typeof PreviewAppFormLayoutPutLinkFieldSchema>

export const PreviewAppFormLayoutPutLookupFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutLookupField' },
)

export type PreviewAppFormLayoutPutLookupField = Static<
  typeof PreviewAppFormLayoutPutLookupFieldSchema
>

export const PreviewAppFormLayoutPutReferenceTableFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutReferenceTableField' },
)

export type PreviewAppFormLayoutPutReferenceTableField = Static<
  typeof PreviewAppFormLayoutPutReferenceTableFieldSchema
>

export const PreviewAppFormLayoutPutSpacerFieldSchema = Type.Object(
  {
    elementId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
      }),
    ),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
          height: Type.Optional(
            Type.Integer({
              description:
                'The height of the field in pixels, including the height of the field name.\nOnly Blank space fields can use this parameter.',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutSpacerField' },
)

export type PreviewAppFormLayoutPutSpacerField = Static<
  typeof PreviewAppFormLayoutPutSpacerFieldSchema
>

export const PreviewAppFormLayoutPutHrFieldSchema = Type.Object(
  {
    elementId: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
      }),
    ),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutHrField' },
)

export type PreviewAppFormLayoutPutHrField = Static<typeof PreviewAppFormLayoutPutHrFieldSchema>

export const PreviewAppFormLayoutPutRecordIdFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutRecordIdField' },
)

export type PreviewAppFormLayoutPutRecordIdField = Static<
  typeof PreviewAppFormLayoutPutRecordIdFieldSchema
>

export const PreviewAppFormLayoutPutModifierFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutModifierField' },
)

export type PreviewAppFormLayoutPutModifierField = Static<
  typeof PreviewAppFormLayoutPutModifierFieldSchema
>

export const PreviewAppFormLayoutPutModifiedAtFieldSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Optional(
            Type.Integer({
              description:
                'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            }),
          ),
        },
        {
          description:
            "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('CALC'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('FILE'),
        Type.Literal('HR'),
        Type.Literal('LABEL'),
        Type.Literal('LINK'),
        Type.Literal('MODIFIER'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('SPACER'),
        Type.Literal('TIME'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
      ],
      {
        description:
          "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      },
    ),
  },
  { ref: 'PreviewAppFormLayoutPutModifiedAtField' },
)

export type PreviewAppFormLayoutPutModifiedAtField = Static<
  typeof PreviewAppFormLayoutPutModifiedAtFieldSchema
>

export const PreviewAppFormLayoutPutRowSchema = Type.Object(
  {
    fields: Type.Array(
      Type.Union([
        PreviewAppFormLayoutPutLabelFieldSchema,
        PreviewAppFormLayoutPutSingleLineTextFieldSchema,
        PreviewAppFormLayoutPutMultipleLineTextFieldSchema,
        PreviewAppFormLayoutPutEditorFieldSchema,
        PreviewAppFormLayoutPutDecimalFieldSchema,
        PreviewAppFormLayoutPutCalcFieldSchema,
        PreviewAppFormLayoutPutMultipleCheckFieldSchema,
        PreviewAppFormLayoutPutSingleCheckFieldSchema,
        PreviewAppFormLayoutPutSingleSelectFieldSchema,
        PreviewAppFormLayoutPutMultipleSelectFieldSchema,
        PreviewAppFormLayoutPutFileFieldSchema,
        PreviewAppFormLayoutPutDateFieldSchema,
        PreviewAppFormLayoutPutDatetimeFieldSchema,
        PreviewAppFormLayoutPutTimeFieldSchema,
        PreviewAppFormLayoutPutUserSelectFieldSchema,
        PreviewAppFormLayoutPutLinkFieldSchema,
        PreviewAppFormLayoutPutLookupFieldSchema,
        PreviewAppFormLayoutPutReferenceTableFieldSchema,
        PreviewAppFormLayoutPutSpacerFieldSchema,
        PreviewAppFormLayoutPutHrFieldSchema,
        PreviewAppFormLayoutPutRecordIdFieldSchema,
        PreviewAppFormLayoutPutCreatorFieldSchema,
        PreviewAppFormLayoutPutCreatedAtFieldSchema,
        PreviewAppFormLayoutPutModifierFieldSchema,
        PreviewAppFormLayoutPutModifiedAtFieldSchema,
      ]),
      { description: 'The list of fields in the row.' },
    ),
    type: Type.Union([Type.Literal('ROW'), Type.Literal('SUBTABLE'), Type.Literal('GROUP')], {
      description:
        'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    }),
  },
  { ref: 'PreviewAppFormLayoutPutRow' },
)

export type PreviewAppFormLayoutPutRow = Static<typeof PreviewAppFormLayoutPutRowSchema>

export const PreviewAppFormLayoutPutGroupRowSchema = Type.Object(
  {
    layout: Type.Optional(
      Type.Array(PreviewAppFormLayoutPutRowSchema, {
        description:
          'A list of field layouts for each row inside a Group field.\nThe parameters for this are the same for the `layout` property.',
      }),
    ),
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
    }),
    type: Type.Union([Type.Literal('ROW'), Type.Literal('SUBTABLE'), Type.Literal('GROUP')], {
      description:
        'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    }),
  },
  { ref: 'PreviewAppFormLayoutPutGroupRow' },
)

export type PreviewAppFormLayoutPutGroupRow = Static<typeof PreviewAppFormLayoutPutGroupRowSchema>

export const PreviewAppFormLayoutPutSubtableRowSchema = Type.Object(
  {
    code: Type.String({
      maxLength: 128,
      description:
        'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
    }),
    fields: Type.Array(
      Type.Union([
        PreviewAppFormLayoutPutLabelFieldSchema,
        PreviewAppFormLayoutPutSingleLineTextFieldSchema,
        PreviewAppFormLayoutPutMultipleLineTextFieldSchema,
        PreviewAppFormLayoutPutEditorFieldSchema,
        PreviewAppFormLayoutPutDecimalFieldSchema,
        PreviewAppFormLayoutPutCalcFieldSchema,
        PreviewAppFormLayoutPutMultipleCheckFieldSchema,
        PreviewAppFormLayoutPutSingleCheckFieldSchema,
        PreviewAppFormLayoutPutSingleSelectFieldSchema,
        PreviewAppFormLayoutPutMultipleSelectFieldSchema,
        PreviewAppFormLayoutPutFileFieldSchema,
        PreviewAppFormLayoutPutDateFieldSchema,
        PreviewAppFormLayoutPutDatetimeFieldSchema,
        PreviewAppFormLayoutPutTimeFieldSchema,
        PreviewAppFormLayoutPutUserSelectFieldSchema,
        PreviewAppFormLayoutPutLinkFieldSchema,
        PreviewAppFormLayoutPutLookupFieldSchema,
        PreviewAppFormLayoutPutReferenceTableFieldSchema,
        PreviewAppFormLayoutPutSpacerFieldSchema,
        PreviewAppFormLayoutPutHrFieldSchema,
        PreviewAppFormLayoutPutRecordIdFieldSchema,
        PreviewAppFormLayoutPutCreatorFieldSchema,
        PreviewAppFormLayoutPutCreatedAtFieldSchema,
        PreviewAppFormLayoutPutModifierFieldSchema,
        PreviewAppFormLayoutPutModifiedAtFieldSchema,
      ]),
      { description: 'The list of fields in the row.' },
    ),
    type: Type.Union([Type.Literal('ROW'), Type.Literal('SUBTABLE'), Type.Literal('GROUP')], {
      description:
        'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    }),
  },
  { ref: 'PreviewAppFormLayoutPutSubtableRow' },
)

export type PreviewAppFormLayoutPutSubtableRow = Static<
  typeof PreviewAppFormLayoutPutSubtableRowSchema
>

export const PreviewAppNotificationsGeneralGetNotificationSchema = Type.Object(
  {
    recordEdited: Type.Optional(Type.Boolean()),
    recordAdded: Type.Optional(Type.Boolean()),
    statusChanged: Type.Optional(Type.Boolean()),
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ]),
        ),
      }),
    ),
    fileImported: Type.Optional(Type.Boolean()),
    commentAdded: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppNotificationsGeneralGetNotification' },
)

export type PreviewAppNotificationsGeneralGetNotification = Static<
  typeof PreviewAppNotificationsGeneralGetNotificationSchema
>

export const PreviewAppNotificationsGeneralPutNotificationSchema = Type.Object(
  {
    recordEdited: Type.Optional(
      Type.Boolean({
        description:
          'Option to notify the entity when a record is edited.\n- `true`: Notify when a record is edited\n- `false`: Do not notify when a record is edited\nIf ignored, this value is false.',
      }),
    ),
    recordAdded: Type.Optional(
      Type.Boolean({
        description:
          'Option to notify the entity when a record is added.\n- `true`: Notify when a record is added\n- `false`: Do not notify when a record is added\nIf ignored, this value is false.',
      }),
    ),
    statusChanged: Type.Optional(
      Type.Boolean({
        description:
          'Option to notify the entity when a status is changed.\n- `true`: Notify when a status is changed\n- `false`: Do not notify when a status is changed\nIf ignored, this value is false.',
      }),
    ),
    includeSubs: Type.Optional(
      Type.Boolean({
        description:
          'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the General Notification settings\n- `false`: Affiliated departments do not inherit the General Notification settings\nIf ignored, this value is false.',
      }),
    ),
    entity: Type.Object(
      {
        code: Type.String({
          description:
            'The code of the entity the General Notification settings are configured to.\nSpecify the field code if the **notifications[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
        }),
        type: Type.Union(
          [
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ],
          {
            description:
              'The type of the entity the General Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
          },
        ),
      },
      {
        description:
          'An object containing data of the entity the General Notification settings are configured to.\nRequired when specifying the **notifications** parameter.',
      },
    ),
    fileImported: Type.Optional(
      Type.Boolean({
        description:
          'Option to notify the entity when a file is imported.\n- `true`: Notify when a file is imported\n- `false`: Do not notify when a file is imported\nIf ignored, this value is false.',
      }),
    ),
    commentAdded: Type.Optional(
      Type.Boolean({
        description:
          'Option to notify the entity when a comment is posted.\n- `true`: Notify when a comment is posted\n- `false`: Do not notify when a comment is posted\nIf ignored, this value is false.',
      }),
    ),
  },
  { ref: 'PreviewAppNotificationsGeneralPutNotification' },
)

export type PreviewAppNotificationsGeneralPutNotification = Static<
  typeof PreviewAppNotificationsGeneralPutNotificationSchema
>

export const PreviewAppNotificationsPerRecordGetTargetSchema = Type.Object(
  {
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'PreviewAppNotificationsPerRecordGetTarget' },
)

export type PreviewAppNotificationsPerRecordGetTarget = Static<
  typeof PreviewAppNotificationsPerRecordGetTargetSchema
>

export const PreviewAppNotificationsPerRecordGetNotificationSchema = Type.Object(
  {
    filterCond: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    targets: Type.Optional(Type.Array(PreviewAppNotificationsPerRecordGetTargetSchema)),
  },
  { ref: 'PreviewAppNotificationsPerRecordGetNotification' },
)

export type PreviewAppNotificationsPerRecordGetNotification = Static<
  typeof PreviewAppNotificationsPerRecordGetNotificationSchema
>

export const PreviewAppNotificationsPerRecordPutTargetSchema = Type.Object(
  {
    includeSubs: Type.Optional(
      Type.Boolean({
        description:
          'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Per Record Notification settings\n- `false`: Affiliated departments do not inherit the Per Record Notification settings\nIf ignored, this value is false.',
      }),
    ),
    entity: Type.Object(
      {
        code: Type.String({
          description:
            'The code of the entity the Per Record Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
        }),
        type: Type.Union(
          [
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ],
          {
            description:
              'The type of the entity the Per Record Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
          },
        ),
      },
      {
        description:
          'An object containing entity details per recipient of the Per Record Notification.\nRequired when specifying the **notifications** parameter.',
      },
    ),
  },
  { ref: 'PreviewAppNotificationsPerRecordPutTarget' },
)

export type PreviewAppNotificationsPerRecordPutTarget = Static<
  typeof PreviewAppNotificationsPerRecordPutTargetSchema
>

export const PreviewAppNotificationsPerRecordPutNotificationSchema = Type.Object(
  {
    filterCond: Type.String({
      description:
        "The record's filter condition in query string format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nRequired when specifying the **notifications** parameter.",
    }),
    title: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'The notification subject saved under "Summary".\nIf ignored, the notification subject will be an empty string.',
      }),
    ),
    targets: Type.Array(PreviewAppNotificationsPerRecordPutTargetSchema, {
      description:
        'An array of objects containing the recipients of the Per Record Notification.\nIf the array is empty, the Per Record Notification will not have a recipient.\nRequired when specifying the **notifications** parameter.',
    }),
  },
  { ref: 'PreviewAppNotificationsPerRecordPutNotification' },
)

export type PreviewAppNotificationsPerRecordPutNotification = Static<
  typeof PreviewAppNotificationsPerRecordPutNotificationSchema
>

export const PreviewAppNotificationsReminderGetTimingRelativeSchema = Type.Object(
  {
    hoursLater: Type.Optional(Type.Integer()),
    code: Type.Optional(Type.String()),
    daysLater: Type.Optional(Type.Integer()),
  },
  { ref: 'PreviewAppNotificationsReminderGetTimingRelative' },
)

export type PreviewAppNotificationsReminderGetTimingRelative = Static<
  typeof PreviewAppNotificationsReminderGetTimingRelativeSchema
>

export const PreviewAppNotificationsReminderGetTimingAbsoluteSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    time: Type.Optional(Type.String()),
    daysLater: Type.Optional(Type.Integer()),
  },
  { ref: 'PreviewAppNotificationsReminderGetTimingAbsolute' },
)

export type PreviewAppNotificationsReminderGetTimingAbsolute = Static<
  typeof PreviewAppNotificationsReminderGetTimingAbsoluteSchema
>

export const PreviewAppNotificationsReminderGetTargetSchema = Type.Object(
  {
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'PreviewAppNotificationsReminderGetTarget' },
)

export type PreviewAppNotificationsReminderGetTarget = Static<
  typeof PreviewAppNotificationsReminderGetTargetSchema
>

export const PreviewAppNotificationsReminderGetNotificationSchema = Type.Object(
  {
    timing: Type.Optional(
      Type.Union([
        PreviewAppNotificationsReminderGetTimingRelativeSchema,
        PreviewAppNotificationsReminderGetTimingAbsoluteSchema,
      ]),
    ),
    filterCond: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    targets: Type.Optional(Type.Array(PreviewAppNotificationsReminderGetTargetSchema)),
  },
  { ref: 'PreviewAppNotificationsReminderGetNotification' },
)

export type PreviewAppNotificationsReminderGetNotification = Static<
  typeof PreviewAppNotificationsReminderGetNotificationSchema
>

export const PreviewAppNotificationsReminderPutTimingRelativeSchema = Type.Object(
  {
    hoursLater: Type.Integer({
      description:
        'The number of hours after the **notifications[].timing.code** datetime shifted by **daysLater** when the Reminder notification is sent.\nInput a negative value for the number of hours before the **notifications[].timing.code** datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.time** parameter.',
    }),
    code: Type.String({
      description:
        "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
    }),
    daysLater: Type.Integer({
      description:
        'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
    }),
  },
  { ref: 'PreviewAppNotificationsReminderPutTimingRelative' },
)

export type PreviewAppNotificationsReminderPutTimingRelative = Static<
  typeof PreviewAppNotificationsReminderPutTimingRelativeSchema
>

export const PreviewAppNotificationsReminderPutTimingAbsoluteSchema = Type.Object(
  {
    code: Type.String({
      description:
        "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
    }),
    time: Type.String({
      description:
        'The time when the Reminder notification is sent.\nInput the time in **HH:MM** format.\nMM must be "00", "10", "20", "30", "40" or "50".\nExamples: "09:00", "14:30", or "23:50"\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.hoursLater** parameter.',
    }),
    daysLater: Type.Integer({
      description:
        'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
    }),
  },
  { ref: 'PreviewAppNotificationsReminderPutTimingAbsolute' },
)

export type PreviewAppNotificationsReminderPutTimingAbsolute = Static<
  typeof PreviewAppNotificationsReminderPutTimingAbsoluteSchema
>

export const PreviewAppNotificationsReminderPutTargetSchema = Type.Object(
  {
    includeSubs: Type.Optional(
      Type.Boolean({
        description:
          'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Reminder Notification settings\n- `false`: Affiliated departments do not inherit the Reminder Notification settings\nIf ignored, this value is false.',
      }),
    ),
    entity: Type.Object(
      {
        code: Type.String({
          description:
            'The code of the entity the Reminder Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, the login name is preceded by **guest/**.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
        }),
        type: Type.Union(
          [
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ],
          {
            description:
              'The type of the entity the Reminder Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
          },
        ),
      },
      {
        description:
          'An object containing entity details per recipient of the Reminder Notification.\nRequired when specifying the **notifications[].targets** parameter.',
      },
    ),
  },
  { ref: 'PreviewAppNotificationsReminderPutTarget' },
)

export type PreviewAppNotificationsReminderPutTarget = Static<
  typeof PreviewAppNotificationsReminderPutTargetSchema
>

export const PreviewAppNotificationsReminderPutNotificationSchema = Type.Object(
  {
    timing: Type.Union(
      [
        PreviewAppNotificationsReminderPutTimingRelativeSchema,
        PreviewAppNotificationsReminderPutTimingAbsoluteSchema,
      ],
      {
        description:
          "An object containing the Reminder notification's timing.\nRequired when specifying the **notifications** parameter.",
      },
    ),
    filterCond: Type.Optional(
      Type.String({
        description:
          'The record\'s filter condition in query string format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nThe following cases will have the same result:\n- "All records" is specified.\n- "null" is specified.\n- An empty string is specified.\n- The parameter is ignored.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'The notification subject that is saved under "Summary".\nThe maximum limit is 100 characters.\nIf ignored, the notification subject will be an empty string.',
      }),
    ),
    targets: Type.Array(PreviewAppNotificationsReminderPutTargetSchema, {
      description:
        'An array of objects containing the recipients of the Reminder Notification.\nRequired when specifying the **notifications** parameter.',
    }),
  },
  { ref: 'PreviewAppNotificationsReminderPutNotification' },
)

export type PreviewAppNotificationsReminderPutNotification = Static<
  typeof PreviewAppNotificationsReminderPutNotificationSchema
>

export const PreviewAppPluginsGetPluginFormSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewAppPluginsGetPluginForm' },
)

export type PreviewAppPluginsGetPluginForm = Static<typeof PreviewAppPluginsGetPluginFormSchema>

export const PreviewAppReportsGetFieldAggregationSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('SUM'),
        Type.Literal('AVERAGE'),
        Type.Literal('MAX'),
        Type.Literal('MIN'),
      ]),
    ),
  },
  { ref: 'PreviewAppReportsGetFieldAggregation' },
)

export type PreviewAppReportsGetFieldAggregation = Static<
  typeof PreviewAppReportsGetFieldAggregationSchema
>

export const PreviewAppReportsGetGroupSchema = Type.Object(
  { code: Type.Optional(Type.String()) },
  { ref: 'PreviewAppReportsGetGroup' },
)

export type PreviewAppReportsGetGroup = Static<typeof PreviewAppReportsGetGroupSchema>

export const PreviewAppReportsGetGroupDateSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    per: Type.Optional(
      Type.Union([
        Type.Literal('YEAR'),
        Type.Literal('QUARTER'),
        Type.Literal('MONTH'),
        Type.Literal('WEEK'),
        Type.Literal('DAY'),
      ]),
    ),
  },
  { ref: 'PreviewAppReportsGetGroupDate' },
)

export type PreviewAppReportsGetGroupDate = Static<typeof PreviewAppReportsGetGroupDateSchema>

export const PreviewAppReportsGetGroupDateTimeSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    per: Type.Optional(
      Type.Union([
        Type.Literal('YEAR'),
        Type.Literal('QUARTER'),
        Type.Literal('MONTH'),
        Type.Literal('WEEK'),
        Type.Literal('DAY'),
        Type.Literal('HOUR'),
        Type.Literal('MINUTE'),
      ]),
    ),
  },
  { ref: 'PreviewAppReportsGetGroupDateTime' },
)

export type PreviewAppReportsGetGroupDateTime = Static<
  typeof PreviewAppReportsGetGroupDateTimeSchema
>

export const PreviewAppReportsGetGroupTimeSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    per: Type.Optional(Type.Union([Type.Literal('HOUR'), Type.Literal('MINUTE')])),
  },
  { ref: 'PreviewAppReportsGetGroupTime' },
)

export type PreviewAppReportsGetGroupTime = Static<typeof PreviewAppReportsGetGroupTimeSchema>

export const PreviewAppReportsGetPeriodDaySchema = Type.Object(
  { time: Type.Optional(Type.String()), every: Type.Optional(Type.Literal('DAY')) },
  { ref: 'PreviewAppReportsGetPeriodDay' },
)

export type PreviewAppReportsGetPeriodDay = Static<typeof PreviewAppReportsGetPeriodDaySchema>

export const PreviewAppReportsGetPeriodHourSchema = Type.Object(
  { every: Type.Optional(Type.Literal('HOUR')), minute: Type.Optional(Type.Integer()) },
  { ref: 'PreviewAppReportsGetPeriodHour' },
)

export type PreviewAppReportsGetPeriodHour = Static<typeof PreviewAppReportsGetPeriodHourSchema>

export const PreviewAppReportsGetPeriodMonthSchema = Type.Object(
  {
    dayOfMonth: Type.Optional(Type.String()),
    time: Type.Optional(Type.String()),
    every: Type.Optional(Type.Literal('MONTH')),
  },
  { ref: 'PreviewAppReportsGetPeriodMonth' },
)

export type PreviewAppReportsGetPeriodMonth = Static<typeof PreviewAppReportsGetPeriodMonthSchema>

export const PreviewAppReportsGetPeriodQuarterSchema = Type.Object(
  {
    dayOfMonth: Type.Optional(Type.String()),
    pattern: Type.Optional(
      Type.Union([
        Type.Literal('JAN_APR_JUL_OCT'),
        Type.Literal('FEB_MAY_AUG_NOV'),
        Type.Literal('MAR_JUN_SEP_DEC'),
      ]),
    ),
    time: Type.Optional(Type.String()),
    every: Type.Optional(Type.Literal('QUARTER')),
  },
  { ref: 'PreviewAppReportsGetPeriodQuarter' },
)

export type PreviewAppReportsGetPeriodQuarter = Static<
  typeof PreviewAppReportsGetPeriodQuarterSchema
>

export const PreviewAppReportsGetPeriodWeekSchema = Type.Object(
  {
    dayOfWeek: Type.Optional(
      Type.Union([
        Type.Literal('MONDAY'),
        Type.Literal('TUESDAY'),
        Type.Literal('WEDNESDAY'),
        Type.Literal('THURSDAY'),
        Type.Literal('FRIDAY'),
        Type.Literal('SATURDAY'),
        Type.Literal('SUNDAY'),
      ]),
    ),
    time: Type.Optional(Type.String()),
    every: Type.Optional(Type.Literal('WEEK')),
  },
  { ref: 'PreviewAppReportsGetPeriodWeek' },
)

export type PreviewAppReportsGetPeriodWeek = Static<typeof PreviewAppReportsGetPeriodWeekSchema>

export const PreviewAppReportsGetPeriodYearSchema = Type.Object(
  {
    month: Type.Optional(Type.Integer()),
    dayOfMonth: Type.Optional(Type.Integer()),
    time: Type.Optional(Type.String()),
    every: Type.Optional(Type.Literal('YEAR')),
  },
  { ref: 'PreviewAppReportsGetPeriodYear' },
)

export type PreviewAppReportsGetPeriodYear = Static<typeof PreviewAppReportsGetPeriodYearSchema>

export const PreviewAppReportsGetRecordAggregationSchema = Type.Object(
  { type: Type.Optional(Type.Literal('COUNT')) },
  { ref: 'PreviewAppReportsGetRecordAggregation' },
)

export type PreviewAppReportsGetRecordAggregation = Static<
  typeof PreviewAppReportsGetRecordAggregationSchema
>

export const PreviewAppReportsGetSortSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Union([
        Type.Literal('TOTAL'),
        Type.Literal('GROUP1'),
        Type.Literal('GROUP2'),
        Type.Literal('GROUP3'),
      ]),
    ),
    order: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
  },
  { ref: 'PreviewAppReportsGetSort' },
)

export type PreviewAppReportsGetSort = Static<typeof PreviewAppReportsGetSortSchema>

export const PreviewAppReportsGetReportSchema = Type.Object(
  {
    periodicReport: Type.Optional(
      Type.Union([
        Type.Object({
          period: Type.Optional(
            Type.Union([
              PreviewAppReportsGetPeriodYearSchema,
              PreviewAppReportsGetPeriodQuarterSchema,
              PreviewAppReportsGetPeriodMonthSchema,
              PreviewAppReportsGetPeriodWeekSchema,
              PreviewAppReportsGetPeriodDaySchema,
              PreviewAppReportsGetPeriodHourSchema,
            ]),
          ),
          active: Type.Optional(Type.Boolean()),
        }),
        Type.Null(),
      ]),
    ),
    chartType: Type.Optional(
      Type.Union([
        Type.Literal('PIE'),
        Type.Literal('LINE'),
        Type.Literal('SPLINE'),
        Type.Literal('TABLE'),
        Type.Literal('PIVOT_TABLE'),
        Type.Literal('BAR'),
        Type.Literal('COLUMN'),
        Type.Literal('AREA'),
        Type.Literal('SPLINE_AREA'),
      ]),
    ),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    groups: Type.Optional(
      Type.Array(
        Type.Union([
          PreviewAppReportsGetGroupSchema,
          PreviewAppReportsGetGroupDateTimeSchema,
          PreviewAppReportsGetGroupDateSchema,
          PreviewAppReportsGetGroupTimeSchema,
        ]),
      ),
    ),
    id: Type.Optional(Type.Integer()),
    filterCond: Type.Optional(Type.String()),
    aggregations: Type.Optional(
      Type.Array(
        Type.Union([
          PreviewAppReportsGetRecordAggregationSchema,
          PreviewAppReportsGetFieldAggregationSchema,
        ]),
      ),
    ),
    sorts: Type.Optional(Type.Array(PreviewAppReportsGetSortSchema)),
  },
  { ref: 'PreviewAppReportsGetReport' },
)

export type PreviewAppReportsGetReport = Static<typeof PreviewAppReportsGetReportSchema>

export const PreviewAppReportsGetReportWithChartModeSchema = Type.Object(
  {
    periodicReport: Type.Optional(
      Type.Union([
        Type.Object({
          period: Type.Optional(
            Type.Union([
              PreviewAppReportsGetPeriodYearSchema,
              PreviewAppReportsGetPeriodQuarterSchema,
              PreviewAppReportsGetPeriodMonthSchema,
              PreviewAppReportsGetPeriodWeekSchema,
              PreviewAppReportsGetPeriodDaySchema,
              PreviewAppReportsGetPeriodHourSchema,
            ]),
          ),
          active: Type.Optional(Type.Boolean()),
        }),
        Type.Null(),
      ]),
    ),
    chartType: Type.Optional(
      Type.Union([
        Type.Literal('PIE'),
        Type.Literal('LINE'),
        Type.Literal('SPLINE'),
        Type.Literal('TABLE'),
        Type.Literal('PIVOT_TABLE'),
        Type.Literal('BAR'),
        Type.Literal('COLUMN'),
        Type.Literal('AREA'),
        Type.Literal('SPLINE_AREA'),
      ]),
    ),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    groups: Type.Optional(
      Type.Array(
        Type.Union([
          PreviewAppReportsGetGroupSchema,
          PreviewAppReportsGetGroupDateTimeSchema,
          PreviewAppReportsGetGroupDateSchema,
          PreviewAppReportsGetGroupTimeSchema,
        ]),
      ),
    ),
    id: Type.Optional(Type.Integer()),
    chartMode: Type.Optional(
      Type.Union([Type.Literal('NORMAL'), Type.Literal('STACKED'), Type.Literal('PERCENTAGE')]),
    ),
    filterCond: Type.Optional(Type.String()),
    aggregations: Type.Optional(
      Type.Array(
        Type.Union([
          PreviewAppReportsGetRecordAggregationSchema,
          PreviewAppReportsGetFieldAggregationSchema,
        ]),
      ),
    ),
    sorts: Type.Optional(Type.Array(PreviewAppReportsGetSortSchema)),
  },
  { ref: 'PreviewAppReportsGetReportWithChartMode' },
)

export type PreviewAppReportsGetReportWithChartMode = Static<
  typeof PreviewAppReportsGetReportWithChartModeSchema
>

export const PreviewAppReportsPutFieldAggregationSchema = Type.Object(
  {
    code: Type.String({
      description:
        'The field code of the field to be used in the "Function" option.\nElements with **type** set to **SUM** or **AVERAGE** can specify the following fields:\n- **Number** fields\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nElements with **type** set to **MAX** or **MIN** can specify the following fields:\n- **Number** field\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Date & time) within tables\n- **Calculated** fields (Date) within tables\n- **Calculated** fields (Time) within tables\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Date** fields within tables\n- **Date and time** fields within tables\n- **Time** fields within tables\n- **Created datetime** fields within tables\n- **Updated datetime** fields within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nRequired for each element of the **reports.{graphname}.aggregations** parameter, except for elements with **type** set to **COUNT**.',
    }),
    type: Type.Union(
      [Type.Literal('SUM'), Type.Literal('AVERAGE'), Type.Literal('MAX'), Type.Literal('MIN')],
      {
        description:
          'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
      },
    ),
  },
  { ref: 'PreviewAppReportsPutFieldAggregation' },
)

export type PreviewAppReportsPutFieldAggregation = Static<
  typeof PreviewAppReportsPutFieldAggregationSchema
>

export const PreviewAppReportsPutGroupSchema = Type.Object(
  {
    code: Type.String({
      description:
        'The field code of the field used to determine the "Group by" option.\nRequired when specifying the **reports.{graphname}.groups** parameter.',
    }),
    per: Type.Optional(
      Type.Union(
        [
          Type.Literal('YEAR'),
          Type.Literal('QUARTER'),
          Type.Literal('MONTH'),
          Type.Literal('WEEK'),
          Type.Literal('DAY'),
          Type.Literal('HOUR'),
          Type.Literal('MINUTE'),
        ],
        {
          description:
            'The time unit used for the "Group by" option.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\n- **MINUTE**: by the minute\nThe following time units ​​can be specified for each field type set to **reports.{graphname}.groups[].code**:\n- Created datetime: All values\n- Updated datetime: All values\n- Date and time: All values\n- Date: **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**\n- Time: **HOUR** or **MINUTE**\nRequired if one of the fields above is specified in **reports.{graphname}.groups[].code**.',
        },
      ),
    ),
  },
  { ref: 'PreviewAppReportsPutGroup' },
)

export type PreviewAppReportsPutGroup = Static<typeof PreviewAppReportsPutGroupSchema>

export const PreviewAppReportsPutPeriodDaySchema = Type.Object(
  {
    time: Type.String({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
    every: Type.Union(
      [
        Type.Literal('YEAR'),
        Type.Literal('QUARTER'),
        Type.Literal('MONTH'),
        Type.Literal('WEEK'),
        Type.Literal('DAY'),
        Type.Literal('HOUR'),
      ],
      {
        description:
          'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
      },
    ),
  },
  { ref: 'PreviewAppReportsPutPeriodDay' },
)

export type PreviewAppReportsPutPeriodDay = Static<typeof PreviewAppReportsPutPeriodDaySchema>

export const PreviewAppReportsPutPeriodHourSchema = Type.Object(
  {
    every: Type.Union(
      [
        Type.Literal('YEAR'),
        Type.Literal('QUARTER'),
        Type.Literal('MONTH'),
        Type.Literal('WEEK'),
        Type.Literal('DAY'),
        Type.Literal('HOUR'),
      ],
      {
        description:
          'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
      },
    ),
    minute: Type.Integer({
      description:
        'The minute when the hourly Periodic Report will be generated.\nSet as "0", "10", "20", "30", "40" or "50".\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **HOUR**.',
    }),
  },
  { ref: 'PreviewAppReportsPutPeriodHour' },
)

export type PreviewAppReportsPutPeriodHour = Static<typeof PreviewAppReportsPutPeriodHourSchema>

export const PreviewAppReportsPutPeriodYearSchema = Type.Object(
  {
    month: Type.Integer({
      description:
        'The month when the Periodic Report will be generated.\nSpecify the month as an integer, ranging from 1 (January) to 12 (December).\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**.',
    }),
    dayOfMonth: Type.Integer({
      description:
        'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    }),
    time: Type.String({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
    every: Type.Union(
      [
        Type.Literal('YEAR'),
        Type.Literal('QUARTER'),
        Type.Literal('MONTH'),
        Type.Literal('WEEK'),
        Type.Literal('DAY'),
        Type.Literal('HOUR'),
      ],
      {
        description:
          'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
      },
    ),
  },
  { ref: 'PreviewAppReportsPutPeriodYear' },
)

export type PreviewAppReportsPutPeriodYear = Static<typeof PreviewAppReportsPutPeriodYearSchema>

export const PreviewAppReportsPutPeriodQuarterSchema = Type.Object(
  {
    dayOfMonth: Type.String({
      description:
        'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    }),
    pattern: Type.Union(
      [
        Type.Literal('JAN_APR_JUL_OCT'),
        Type.Literal('FEB_MAY_AUG_NOV'),
        Type.Literal('MAR_JUN_SEP_DEC'),
      ],
      {
        description:
          'The months when the quarterly Periodic Report will be generated.\n- **JAN_APR_JUL_OCT**: January, April, July, October\n- **FEB_MAY_AUG_NOV**: February, May, August, November\n- **MAR_JUN_SEP_DEC**: March, June, September, December\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER**.',
      },
    ),
    time: Type.String({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
    every: Type.Union(
      [
        Type.Literal('YEAR'),
        Type.Literal('QUARTER'),
        Type.Literal('MONTH'),
        Type.Literal('WEEK'),
        Type.Literal('DAY'),
        Type.Literal('HOUR'),
      ],
      {
        description:
          'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
      },
    ),
  },
  { ref: 'PreviewAppReportsPutPeriodQuarter' },
)

export type PreviewAppReportsPutPeriodQuarter = Static<
  typeof PreviewAppReportsPutPeriodQuarterSchema
>

export const PreviewAppReportsPutPeriodMonthSchema = Type.Object(
  {
    dayOfMonth: Type.String({
      description:
        'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    }),
    time: Type.String({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
    every: Type.Union(
      [
        Type.Literal('YEAR'),
        Type.Literal('QUARTER'),
        Type.Literal('MONTH'),
        Type.Literal('WEEK'),
        Type.Literal('DAY'),
        Type.Literal('HOUR'),
      ],
      {
        description:
          'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
      },
    ),
  },
  { ref: 'PreviewAppReportsPutPeriodMonth' },
)

export type PreviewAppReportsPutPeriodMonth = Static<typeof PreviewAppReportsPutPeriodMonthSchema>

export const PreviewAppReportsPutPeriodWeekSchema = Type.Object(
  {
    dayOfWeek: Type.Union(
      [
        Type.Literal('MONDAY'),
        Type.Literal('TUESDAY'),
        Type.Literal('WEDNESDAY'),
        Type.Literal('THURSDAY'),
        Type.Literal('FRIDAY'),
        Type.Literal('SATURDAY'),
        Type.Literal('SUNDAY'),
      ],
      {
        description:
          'The day of the week when the Periodic Report will be generated.\n- **SUNDAY**\n- **MONDAY**\n- **TUESDAY**\n- **WEDNESDAY**\n- **THURSDAY**\n- **FRIDAY**\n- **SATURDAY**\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **WEEK**.',
      },
    ),
    time: Type.String({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
    every: Type.Union(
      [
        Type.Literal('YEAR'),
        Type.Literal('QUARTER'),
        Type.Literal('MONTH'),
        Type.Literal('WEEK'),
        Type.Literal('DAY'),
        Type.Literal('HOUR'),
      ],
      {
        description:
          'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
      },
    ),
  },
  { ref: 'PreviewAppReportsPutPeriodWeek' },
)

export type PreviewAppReportsPutPeriodWeek = Static<typeof PreviewAppReportsPutPeriodWeekSchema>

export const PreviewAppReportsPutPeriodicReportSchema = Type.Object(
  {
    period: Type.Optional(
      Type.Union(
        [
          PreviewAppReportsPutPeriodYearSchema,
          PreviewAppReportsPutPeriodQuarterSchema,
          PreviewAppReportsPutPeriodMonthSchema,
          PreviewAppReportsPutPeriodWeekSchema,
          PreviewAppReportsPutPeriodDaySchema,
          PreviewAppReportsPutPeriodHourSchema,
        ],
        {
          description:
            'An object containing the "Period" options.\nWhen updating the Periodic Report, either ignore this parameter or keep the parameters the same. Otherwise, an error will be returned.\nRequired when adding a new graph.',
        },
      ),
    ),
    active: Type.Optional(
      Type.Boolean({
        description:
          'The activation status of the "Periodic Reports" option.\n- `true`: Active\n- `false`: Inactive\nIf this parameter is ignored when creating a new Periodic Report, this value is set to true.\nIf this parameter is ignored when updating an existing Periodic Report, this value is not updated.',
      }),
    ),
  },
  {
    ref: 'PreviewAppReportsPutPeriodicReport',
    description:
      'An object containing the "Periodic Reports" options.\nIf the "Periodic Reports" option is active, no graph settings can be updated except for the following:\n- **reports.{graphname}.name**\n- **reports.{graphname}.index**\n- **reports.{graphname}.periodicReport.active**\nIf this parameter is ignored, no changes will be made to the "Periodic Reports" options.',
  },
)

export type PreviewAppReportsPutPeriodicReport = Static<
  typeof PreviewAppReportsPutPeriodicReportSchema
>

export const PreviewAppReportsPutRecordAggregationSchema = Type.Object(
  {
    type: Type.Literal('COUNT', {
      description:
        'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
    }),
  },
  { ref: 'PreviewAppReportsPutRecordAggregation' },
)

export type PreviewAppReportsPutRecordAggregation = Static<
  typeof PreviewAppReportsPutRecordAggregationSchema
>

export const PreviewAppReportsPutSortSchema = Type.Object(
  {
    by: Type.Union(
      [
        Type.Literal('TOTAL'),
        Type.Literal('GROUP1'),
        Type.Literal('GROUP2'),
        Type.Literal('GROUP3'),
      ],
      {
        description:
          'How the graph is sorted.\n- **TOTAL**: Total\n- **GROUP1**: Level 1\n- **GROUP2**: Level 2\n- **GROUP3**: Level 3\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
      },
    ),
    order: Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
      description:
        'The order of sorting.\n- **ASC**: Ascending order\n- **DESC**: Descending order\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
    }),
  },
  { ref: 'PreviewAppReportsPutSort' },
)

export type PreviewAppReportsPutSort = Static<typeof PreviewAppReportsPutSortSchema>

export const PreviewAppReportsPutReportSchema = Type.Object(
  {
    periodicReport: Type.Optional(PreviewAppReportsPutPeriodicReportSchema),
    chartType: Type.Union(
      [
        Type.Literal('PIE'),
        Type.Literal('LINE'),
        Type.Literal('SPLINE'),
        Type.Literal('TABLE'),
        Type.Literal('PIVOT_TABLE'),
        Type.Literal('BAR'),
        Type.Literal('COLUMN'),
        Type.Literal('AREA'),
        Type.Literal('SPLINE_AREA'),
      ],
      {
        description:
          'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
      },
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description:
          'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
      }),
    ),
    index: Type.Integer({
      description:
        'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
    }),
    groups: Type.Optional(
      Type.Array(PreviewAppReportsPutGroupSchema, {
        description:
          'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
      }),
    ),
    filterCond: Type.Optional(
      Type.String({
        description:
          'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
      }),
    ),
    aggregations: Type.Optional(
      Type.Array(
        Type.Union([
          PreviewAppReportsPutRecordAggregationSchema,
          PreviewAppReportsPutFieldAggregationSchema,
        ]),
        {
          description:
            'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
        },
      ),
    ),
    sorts: Type.Optional(
      Type.Array(PreviewAppReportsPutSortSchema, {
        description:
          'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
      }),
    ),
  },
  { ref: 'PreviewAppReportsPutReport' },
)

export type PreviewAppReportsPutReport = Static<typeof PreviewAppReportsPutReportSchema>

export const PreviewAppReportsPutReportResultSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'PreviewAppReportsPutReportResult' },
)

export type PreviewAppReportsPutReportResult = Static<typeof PreviewAppReportsPutReportResultSchema>

export const PreviewAppReportsPutReportWithChartModeSchema = Type.Object(
  {
    periodicReport: Type.Optional(PreviewAppReportsPutPeriodicReportSchema),
    chartType: Type.Union(
      [
        Type.Literal('PIE'),
        Type.Literal('LINE'),
        Type.Literal('SPLINE'),
        Type.Literal('TABLE'),
        Type.Literal('PIVOT_TABLE'),
        Type.Literal('BAR'),
        Type.Literal('COLUMN'),
        Type.Literal('AREA'),
        Type.Literal('SPLINE_AREA'),
      ],
      {
        description:
          'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
      },
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description:
          'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
      }),
    ),
    index: Type.Integer({
      description:
        'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
    }),
    groups: Type.Optional(
      Type.Array(PreviewAppReportsPutGroupSchema, {
        description:
          'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
      }),
    ),
    chartMode: Type.Union(
      [Type.Literal('NORMAL'), Type.Literal('STACKED'), Type.Literal('PERCENTAGE')],
      {
        description:
          'The display mode of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **NORMAL**: Clustered graph or Non-stacked graph\n- **STACKED**: Stacked graph\n- **PERCENTAGE**: 100% stacked graph\nIf the **reports.{graphname}.chartType** parameter is set to **BAR** or **COLUMN**, **NORMAL** refers to "Clustered graph" display mode.\nIf the **reports.{graphname}.chartType** parameter is set to **AREA** or **SPLINE_AREA**, **NORMAL** refers to "Non-stacked graph" display mode.\nRequired when the **reports.{graphname}.chartType** parameter is set to **BAR**, **COLUMN**, **AREA**, or **SPLINE_AREA**.',
      },
    ),
    filterCond: Type.Optional(
      Type.String({
        description:
          'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
      }),
    ),
    aggregations: Type.Optional(
      Type.Array(
        Type.Union([
          PreviewAppReportsPutRecordAggregationSchema,
          PreviewAppReportsPutFieldAggregationSchema,
        ]),
        {
          description:
            'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
        },
      ),
    ),
    sorts: Type.Optional(
      Type.Array(PreviewAppReportsPutSortSchema, {
        description:
          'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
      }),
    ),
  },
  { ref: 'PreviewAppReportsPutReportWithChartMode' },
)

export type PreviewAppReportsPutReportWithChartMode = Static<
  typeof PreviewAppReportsPutReportWithChartModeSchema
>

export const PreviewAppSettingsGetIconFileFormSchema = Type.Object(
  {
    file: Type.Object({
      size: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      fileKey: Type.String(),
      contentType: Type.Optional(Type.String()),
    }),
    type: Type.Union([Type.Literal('FILE'), Type.Literal('PRESET')]),
  },
  { ref: 'PreviewAppSettingsGetIconFileForm' },
)

export type PreviewAppSettingsGetIconFileForm = Static<
  typeof PreviewAppSettingsGetIconFileFormSchema
>

export const PreviewAppSettingsGetIconPresetFormSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('FILE'), Type.Literal('PRESET')]),
    key: Type.Union([
      Type.Literal('APP1'),
      Type.Literal('APP2'),
      Type.Literal('APP3'),
      Type.Literal('APP4'),
      Type.Literal('APP5'),
      Type.Literal('APP6'),
      Type.Literal('APP7'),
      Type.Literal('APP8'),
      Type.Literal('APP9'),
      Type.Literal('APP10'),
      Type.Literal('APP11'),
      Type.Literal('APP12'),
      Type.Literal('APP13'),
      Type.Literal('APP14'),
      Type.Literal('APP15'),
      Type.Literal('APP16'),
      Type.Literal('APP17'),
      Type.Literal('APP18'),
      Type.Literal('APP19'),
      Type.Literal('APP20'),
      Type.Literal('APP21'),
      Type.Literal('APP22'),
      Type.Literal('APP23'),
      Type.Literal('APP24'),
      Type.Literal('APP25'),
      Type.Literal('APP26'),
      Type.Literal('APP27'),
      Type.Literal('APP28'),
      Type.Literal('APP29'),
      Type.Literal('APP30'),
      Type.Literal('APP31'),
      Type.Literal('APP32'),
      Type.Literal('APP33'),
      Type.Literal('APP34'),
      Type.Literal('APP35'),
      Type.Literal('APP36'),
      Type.Literal('APP37'),
      Type.Literal('APP38'),
      Type.Literal('APP39'),
      Type.Literal('APP40'),
      Type.Literal('APP41'),
      Type.Literal('APP42'),
      Type.Literal('APP43'),
      Type.Literal('APP44'),
      Type.Literal('APP45'),
      Type.Literal('APP46'),
      Type.Literal('APP47'),
      Type.Literal('APP48'),
      Type.Literal('APP49'),
      Type.Literal('APP50'),
      Type.Literal('APP51'),
      Type.Literal('APP52'),
      Type.Literal('APP53'),
      Type.Literal('APP54'),
      Type.Literal('APP55'),
      Type.Literal('APP56'),
      Type.Literal('APP57'),
      Type.Literal('APP58'),
      Type.Literal('APP59'),
      Type.Literal('APP60'),
      Type.Literal('APP61'),
      Type.Literal('APP62'),
      Type.Literal('APP63'),
      Type.Literal('APP64'),
      Type.Literal('APP65'),
      Type.Literal('APP66'),
      Type.Literal('APP67'),
      Type.Literal('APP68'),
      Type.Literal('APP69'),
      Type.Literal('APP70'),
      Type.Literal('APP71'),
      Type.Literal('APP72'),
      Type.Literal('APP73'),
      Type.Literal('APP74'),
      Type.Literal('APP75'),
      Type.Literal('APP76'),
      Type.Literal('APP77'),
      Type.Literal('APP78'),
      Type.Literal('APP79'),
      Type.Literal('APP80'),
      Type.Literal('APP81'),
      Type.Literal('APP82'),
      Type.Literal('APP83'),
      Type.Literal('APP84'),
      Type.Literal('APP85'),
      Type.Literal('APP86'),
      Type.Literal('APP87'),
      Type.Literal('APP88'),
      Type.Literal('APP89'),
      Type.Literal('APP90'),
    ]),
  },
  { ref: 'PreviewAppSettingsGetIconPresetForm' },
)

export type PreviewAppSettingsGetIconPresetForm = Static<
  typeof PreviewAppSettingsGetIconPresetFormSchema
>

export const PreviewAppSettingsGetNumberPrecisionSchema = Type.Object(
  {
    roundingMode: Type.Optional(
      Type.Union([Type.Literal('HALF_EVEN'), Type.Literal('UP'), Type.Literal('DOWN')]),
    ),
    decimalPlaces: Type.Optional(Type.String()),
    digits: Type.Optional(Type.String()),
  },
  { ref: 'PreviewAppSettingsGetNumberPrecision' },
)

export type PreviewAppSettingsGetNumberPrecision = Static<
  typeof PreviewAppSettingsGetNumberPrecisionSchema
>

export const PreviewAppSettingsGetTitleFieldSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    selectionMode: Type.Union([Type.Literal('AUTO'), Type.Literal('MANUAL')]),
  },
  { ref: 'PreviewAppSettingsGetTitleField' },
)

export type PreviewAppSettingsGetTitleField = Static<typeof PreviewAppSettingsGetTitleFieldSchema>

export const PreviewAppSettingsPutIconFileFormSchema = Type.Object(
  {
    file: Type.Object(
      {
        size: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        fileKey: Type.String({
          description:
            'The fileKey of the icon.\nTo attach a file, specify the fileKey responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nThe maximum file size limit is 800KB.\nRequired, if the `icon.type` parameter is set as `FILE`.',
        }),
        contentType: Type.Optional(Type.String()),
      },
      {
        description:
          'An object containing information of uploaded icon files.\nRequired, if the `icon.type` parameter is set as `FILE`.',
      },
    ),
    type: Type.Union([Type.Literal('FILE'), Type.Literal('PRESET')], {
      description:
        'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
    }),
  },
  { ref: 'PreviewAppSettingsPutIconFileForm' },
)

export type PreviewAppSettingsPutIconFileForm = Static<
  typeof PreviewAppSettingsPutIconFileFormSchema
>

export const PreviewAppSettingsPutIconPresetFormSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('FILE'), Type.Literal('PRESET')], {
      description:
        'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
    }),
    key: Type.Union(
      [
        Type.Literal('APP1'),
        Type.Literal('APP2'),
        Type.Literal('APP3'),
        Type.Literal('APP4'),
        Type.Literal('APP5'),
        Type.Literal('APP6'),
        Type.Literal('APP7'),
        Type.Literal('APP8'),
        Type.Literal('APP9'),
        Type.Literal('APP10'),
        Type.Literal('APP11'),
        Type.Literal('APP12'),
        Type.Literal('APP13'),
        Type.Literal('APP14'),
        Type.Literal('APP15'),
        Type.Literal('APP16'),
        Type.Literal('APP17'),
        Type.Literal('APP18'),
        Type.Literal('APP19'),
        Type.Literal('APP20'),
        Type.Literal('APP21'),
        Type.Literal('APP22'),
        Type.Literal('APP23'),
        Type.Literal('APP24'),
        Type.Literal('APP25'),
        Type.Literal('APP26'),
        Type.Literal('APP27'),
        Type.Literal('APP28'),
        Type.Literal('APP29'),
        Type.Literal('APP30'),
        Type.Literal('APP31'),
        Type.Literal('APP32'),
        Type.Literal('APP33'),
        Type.Literal('APP34'),
        Type.Literal('APP35'),
        Type.Literal('APP36'),
        Type.Literal('APP37'),
        Type.Literal('APP38'),
        Type.Literal('APP39'),
        Type.Literal('APP40'),
        Type.Literal('APP41'),
        Type.Literal('APP42'),
        Type.Literal('APP43'),
        Type.Literal('APP44'),
        Type.Literal('APP45'),
        Type.Literal('APP46'),
        Type.Literal('APP47'),
        Type.Literal('APP48'),
        Type.Literal('APP49'),
        Type.Literal('APP50'),
        Type.Literal('APP51'),
        Type.Literal('APP52'),
        Type.Literal('APP53'),
        Type.Literal('APP54'),
        Type.Literal('APP55'),
        Type.Literal('APP56'),
        Type.Literal('APP57'),
        Type.Literal('APP58'),
        Type.Literal('APP59'),
        Type.Literal('APP60'),
        Type.Literal('APP61'),
        Type.Literal('APP62'),
        Type.Literal('APP63'),
        Type.Literal('APP64'),
        Type.Literal('APP65'),
        Type.Literal('APP66'),
        Type.Literal('APP67'),
        Type.Literal('APP68'),
        Type.Literal('APP69'),
        Type.Literal('APP70'),
        Type.Literal('APP71'),
        Type.Literal('APP72'),
        Type.Literal('APP73'),
        Type.Literal('APP74'),
        Type.Literal('APP75'),
        Type.Literal('APP76'),
        Type.Literal('APP77'),
        Type.Literal('APP78'),
        Type.Literal('APP79'),
        Type.Literal('APP80'),
        Type.Literal('APP81'),
        Type.Literal('APP82'),
        Type.Literal('APP83'),
        Type.Literal('APP84'),
        Type.Literal('APP85'),
        Type.Literal('APP86'),
        Type.Literal('APP87'),
        Type.Literal('APP88'),
        Type.Literal('APP89'),
        Type.Literal('APP90'),
      ],
      {
        description:
          'The key identifier of the icon.\nRequired, if the `icon.type` parameter is set as `PRESET`.\nPreset icons have key identifiers that can be obtained using the following API:\n[Get General Settings](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-general-settings/)',
      },
    ),
  },
  { ref: 'PreviewAppSettingsPutIconPresetForm' },
)

export type PreviewAppSettingsPutIconPresetForm = Static<
  typeof PreviewAppSettingsPutIconPresetFormSchema
>

export const PreviewAppSettingsPutNumberPrecisionSchema = Type.Object(
  {
    roundingMode: Type.Optional(
      Type.Union([Type.Literal('HALF_EVEN'), Type.Literal('UP'), Type.Literal('DOWN')], {
        description:
          'The **Rounding** setting\n- `HALF_EVEN`: Round to nearest even number\n- `UP`: Round up\n- `DOWN`: Round down',
      }),
    ),
    decimalPlaces: Type.Optional(
      Type.Number({
        description:
          'The **Number of Decimal Places to Round** setting.\nSpecify an integer from 0 to 10.',
      }),
    ),
    digits: Type.Optional(
      Type.Number({
        description: 'The **Total Number of Digits** setting.\nSpecify an integer from 1 to 30.',
      }),
    ),
  },
  { ref: 'PreviewAppSettingsPutNumberPrecision' },
)

export type PreviewAppSettingsPutNumberPrecision = Static<
  typeof PreviewAppSettingsPutNumberPrecisionSchema
>

export const PreviewAppSettingsPutTitleFieldSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description:
          'The field code of the field used as the title of the record. Required, if `MANUAL` is set for the `titleField.selectionMode` parameter.',
      }),
    ),
    selectionMode: Type.Union([Type.Literal('AUTO'), Type.Literal('MANUAL')], {
      description:
        'The option of **The field to be used as the record title** settings.\n- `AUTO`: The **Set automatically** option.\n- `MANUAL`: The **Set manually** option.\nRequired if `titleField` is specified.',
    }),
  },
  { ref: 'PreviewAppSettingsPutTitleField' },
)

export type PreviewAppSettingsPutTitleField = Static<typeof PreviewAppSettingsPutTitleFieldSchema>

export const PreviewAppStatusGetExecutableUserEntityFormSchema = Type.Object(
  {
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'PreviewAppStatusGetExecutableUserEntityForm' },
)

export type PreviewAppStatusGetExecutableUserEntityForm = Static<
  typeof PreviewAppStatusGetExecutableUserEntityFormSchema
>

export const PreviewAppStatusGetActionFormSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    executableUser: Type.Optional(
      Type.Object({
        entities: Type.Optional(Type.Array(PreviewAppStatusGetExecutableUserEntityFormSchema)),
      }),
    ),
    from: Type.Optional(Type.String()),
    to: Type.Optional(Type.String()),
    filterCond: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'PreviewAppStatusGetActionForm' },
)

export type PreviewAppStatusGetActionForm = Static<typeof PreviewAppStatusGetActionFormSchema>

export const PreviewAppStatusGetAssigneeEntityFormSchema = Type.Object(
  {
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
            Type.Literal('CREATOR'),
            Type.Literal('CUSTOM_FIELD'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'PreviewAppStatusGetAssigneeEntityForm' },
)

export type PreviewAppStatusGetAssigneeEntityForm = Static<
  typeof PreviewAppStatusGetAssigneeEntityFormSchema
>

export const PreviewAppStatusGetStateFormSchema = Type.Object(
  {
    instructions: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    assignee: Type.Optional(
      Type.Object({
        entities: Type.Optional(Type.Array(PreviewAppStatusGetAssigneeEntityFormSchema)),
        type: Type.Optional(
          Type.Union([Type.Literal('ONE'), Type.Literal('ALL'), Type.Literal('ANY')]),
        ),
      }),
    ),
  },
  { ref: 'PreviewAppStatusGetStateForm' },
)

export type PreviewAppStatusGetStateForm = Static<typeof PreviewAppStatusGetStateFormSchema>

export const PreviewAppStatusPutExecutableUserEntityFormSchema = Type.Object(
  {
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Object({
      code: Type.Optional(Type.String()),
      type: Type.Union([
        Type.Literal('USER'),
        Type.Literal('GROUP'),
        Type.Literal('ORGANIZATION'),
        Type.Literal('FIELD_ENTITY'),
      ]),
    }),
  },
  { ref: 'PreviewAppStatusPutExecutableUserEntityForm' },
)

export type PreviewAppStatusPutExecutableUserEntityForm = Static<
  typeof PreviewAppStatusPutExecutableUserEntityFormSchema
>

export const PreviewAppStatusPutActionFormSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        'The Action name.\nThe maximum length is 64 characters.\nRequired, if setting the `actions` parameter.',
    }),
    executableUser: Type.Optional(
      Type.Object({ entities: Type.Array(PreviewAppStatusPutExecutableUserEntityFormSchema) }),
    ),
    from: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        'The Status name before taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
    }),
    to: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        'The Status name after taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
    }),
    filterCond: Type.Optional(
      Type.String({
        description:
          'The branch criteria of the action, specified as a query.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
      }),
    ),
    type: Type.Optional(Type.Union([Type.Literal('PRIMARY'), Type.Literal('SECONDARY')])),
  },
  { ref: 'PreviewAppStatusPutActionForm' },
)

export type PreviewAppStatusPutActionForm = Static<typeof PreviewAppStatusPutActionFormSchema>

export const PreviewAppStatusPutAssigneeEntityFormSchema = Type.Object(
  {
    includeSubs: Type.Optional(
      Type.Boolean({
        description:
          'The **Include affiliated departments** settings of the department.\n- `true`: Affiliated departments are included as Assignees\n- `false`: Affiliated departments are not included as Assignees\nIf omitted, this value is false.',
      }),
    ),
    entity: Type.Object(
      {
        code: Type.Optional(
          Type.String({
            description:
              "The code of the Assignee.\nTo specify guest space users, add the string `guest/` before the guest's log in name.\nIf `FIELD_ENTITY` is specified for the `entity.type`, state the field code of the following fields:\n- Created by\n- Updated by\n- User selection\n- Department selection\n- Group selection\nIf `CUSTOM_FIELD` is specified for `entity.type`, state the field code of the Custom Field.\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nIf `CREATOR` is specified for `entity.type`, ignore this parameter.",
          }),
        ),
        type: Type.Union(
          [
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
            Type.Literal('CREATOR'),
            Type.Literal('CUSTOM_FIELD'),
          ],
          {
            description:
              'The entity type of the Assignee.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User/Group/Department selection field\n- `CREATOR`: Created by field\n- `CUSTOM_FIELD`: A Custom Field\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nRequired, for each entity stated.\nDepartments cannot be specified in guest space Apps.',
          },
        ),
      },
      {
        description:
          'An object containing user data of the Assignees.\nRequired, if setting the `entities` parameter.',
      },
    ),
  },
  { ref: 'PreviewAppStatusPutAssigneeEntityForm' },
)

export type PreviewAppStatusPutAssigneeEntityForm = Static<
  typeof PreviewAppStatusPutAssigneeEntityFormSchema
>

export const PreviewAppStatusPutStateFormSchema = Type.Object(
  {
    instructions: Type.Optional(
      Type.String({
        maxLength: 10000,
        description:
          'The assignee instructions of the status.\nThe maximum limit is 10,000 characters.\nIf ignored, the following applies:\n- Updating an existing status: The current instructions are not changed.\n- Adding a new status: An empty string is set.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description:
          'The status name.\nThe maximum length is 64 characters.\nRequired, if stating a new status for `{status_name}`. In this case, state the same value used for `{status_name}`.',
      }),
    ),
    index: Type.Integer({
      description:
        'The display order (ascending from 0) of the Status, when listed with the other statuses. Required, if setting the `{status_name}` parameter.',
    }),
    assignee: Type.Optional(
      Type.Object(
        {
          entities: Type.Array(PreviewAppStatusPutAssigneeEntityFormSchema, {
            description:
              'An array listing data of the Assignees.\nRequired, if setting the `{status_name}.assignee` parameter.',
          }),
          type: Type.Union([Type.Literal('ONE'), Type.Literal('ALL'), Type.Literal('ANY')], {
            description:
              'The Assignee List type of the Status.\n- `ONE` : User chooses one assignee from the list to take action\n- `ALL` : All Assignees in the list must take action\n- `ANY` : One assignee in the list must take action\nRequired, if setting the `{status_name}.assignee` parameter.',
          }),
        },
        { description: 'An object containing data of the Assignee settings.' },
      ),
    ),
  },
  {
    ref: 'PreviewAppStatusPutStateForm',
    description:
      'An object containing the settings of each status.\n- To add a new status, specify a status name that does not exist.\n- To update a status, specify the name of the status to be updated.\n- To delete a status, omit it from `states`.\nA new status cannot be added as the first status. To change the first status, rename the existing one.',
  },
)

export type PreviewAppStatusPutStateForm = Static<typeof PreviewAppStatusPutStateFormSchema>

export const PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema = Type.Object(
  {
    date: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    sort: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('LIST'), Type.Literal('CALENDAR'), Type.Literal('CUSTOM')]),
    ),
    filterCond: Type.Optional(Type.String()),
    builtinType: Type.Optional(Type.Literal('ASSIGNEE')),
  },
  { ref: 'PreviewAppViewsGetBuiltinCalendarViewOutputForm' },
)

export type PreviewAppViewsGetBuiltinCalendarViewOutputForm = Static<
  typeof PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema
>

export const PreviewAppViewsGetBuiltinListViewOutputFormSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    sort: Type.Optional(Type.String()),
    fields: Type.Optional(Type.Array(Type.String())),
    type: Type.Optional(
      Type.Union([Type.Literal('LIST'), Type.Literal('CALENDAR'), Type.Literal('CUSTOM')]),
    ),
    filterCond: Type.Optional(Type.String()),
    builtinType: Type.Optional(Type.Literal('ASSIGNEE')),
  },
  { ref: 'PreviewAppViewsGetBuiltinListViewOutputForm' },
)

export type PreviewAppViewsGetBuiltinListViewOutputForm = Static<
  typeof PreviewAppViewsGetBuiltinListViewOutputFormSchema
>

export const PreviewAppViewsGetCalendarViewOutputFormSchema = Type.Object(
  {
    date: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    sort: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('LIST'), Type.Literal('CALENDAR'), Type.Literal('CUSTOM')]),
    ),
    filterCond: Type.Optional(Type.String()),
  },
  { ref: 'PreviewAppViewsGetCalendarViewOutputForm' },
)

export type PreviewAppViewsGetCalendarViewOutputForm = Static<
  typeof PreviewAppViewsGetCalendarViewOutputFormSchema
>

export const PreviewAppViewsGetCustomViewOutputFormSchema = Type.Object(
  {
    pager: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    html: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    sort: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('LIST'), Type.Literal('CALENDAR'), Type.Literal('CUSTOM')]),
    ),
    filterCond: Type.Optional(Type.String()),
    device: Type.Optional(Type.Union([Type.Literal('DESKTOP'), Type.Literal('ANY')])),
  },
  { ref: 'PreviewAppViewsGetCustomViewOutputForm' },
)

export type PreviewAppViewsGetCustomViewOutputForm = Static<
  typeof PreviewAppViewsGetCustomViewOutputFormSchema
>

export const PreviewAppViewsGetListViewOutputFormSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    sort: Type.Optional(Type.String()),
    fields: Type.Optional(Type.Array(Type.String())),
    type: Type.Optional(
      Type.Union([Type.Literal('LIST'), Type.Literal('CALENDAR'), Type.Literal('CUSTOM')]),
    ),
    filterCond: Type.Optional(Type.String()),
  },
  { ref: 'PreviewAppViewsGetListViewOutputForm' },
)

export type PreviewAppViewsGetListViewOutputForm = Static<
  typeof PreviewAppViewsGetListViewOutputFormSchema
>

export const PreviewAppViewsPutCalendarViewFormSchema = Type.Object(
  {
    date: Type.Optional(
      Type.String({
        description:
          'Used for Calendar Views.\nThe field to be used as the **Date Field** of the Calendar View.\nSpecify a date type field by their field code.\nIf ignored, the Updated datetime field will be set.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
      }),
    ),
    index: Type.Integer({
      description:
        'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    }),
    sort: Type.Optional(
      Type.String({
        description:
          'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Used for Calendar views.\nThe field to be used as the **Title Field** of the Calendar View.\nSpecify a text type field by their field code.\nIf ignored, the Record number field will be set.',
      }),
    ),
    type: Type.Union([Type.Literal('LIST'), Type.Literal('CALENDAR'), Type.Literal('CUSTOM')], {
      description:
        'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    }),
    filterCond: Type.Optional(
      Type.String({
        description:
          'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
      }),
    ),
    builtinType: Type.Optional(Type.Literal('ASSIGNEE')),
  },
  { ref: 'PreviewAppViewsPutCalendarViewForm' },
)

export type PreviewAppViewsPutCalendarViewForm = Static<
  typeof PreviewAppViewsPutCalendarViewFormSchema
>

export const PreviewAppViewsPutCustomViewFormSchema = Type.Object(
  {
    pager: Type.Optional(
      Type.Boolean({
        description:
          'Used for Custom Views.\nThe pagination settings.\nSpecify one of the following:\n- `true`: Enable (default)\n- `false`: Disable',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
      }),
    ),
    index: Type.Integer({
      description:
        'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    }),
    html: Type.Optional(
      Type.String({
        description: 'Used for Custom Views.\nThe HTML code to set for the Custom View.',
      }),
    ),
    sort: Type.Optional(
      Type.String({
        description:
          'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
      }),
    ),
    type: Type.Union([Type.Literal('LIST'), Type.Literal('CALENDAR'), Type.Literal('CUSTOM')], {
      description:
        'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    }),
    filterCond: Type.Optional(
      Type.String({
        description:
          'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
      }),
    ),
    device: Type.Optional(
      Type.Union([Type.Literal('DESKTOP'), Type.Literal('ANY')], {
        description:
          'Used for Custom Views.\nThe scope of where the view is displayed.\nIf this parameter is not specified, the default is `DESKTOP`. If view settings are updated without specifying this parameter, this parameter does not change.\n- `DESKTOP`: Display only on desktop\n- `ANY`: Display on both desktop and mobile',
      }),
    ),
    builtinType: Type.Optional(Type.Literal('ASSIGNEE')),
  },
  { ref: 'PreviewAppViewsPutCustomViewForm' },
)

export type PreviewAppViewsPutCustomViewForm = Static<typeof PreviewAppViewsPutCustomViewFormSchema>

export const PreviewAppViewsPutListViewFormSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
      }),
    ),
    index: Type.Integer({
      description:
        'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    }),
    sort: Type.Optional(
      Type.String({
        description:
          'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
      }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Used for List Views.\nThe list of fields to be displayed in the list. Specify fields by their field codes.\nThis parameter is required, if adding a new List View.',
      }),
    ),
    type: Type.Union([Type.Literal('LIST'), Type.Literal('CALENDAR'), Type.Literal('CUSTOM')], {
      description:
        'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    }),
    filterCond: Type.Optional(
      Type.String({
        description:
          'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
      }),
    ),
    builtinType: Type.Optional(Type.Literal('ASSIGNEE')),
  },
  { ref: 'PreviewAppViewsPutListViewForm' },
)

export type PreviewAppViewsPutListViewForm = Static<typeof PreviewAppViewsPutListViewFormSchema>

export const PreviewAppViewsPutResultSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'PreviewAppViewsPutResult' },
)

export type PreviewAppViewsPutResult = Static<typeof PreviewAppViewsPutResultSchema>

export const PreviewFieldAclGetEntityRightSchema = Type.Object(
  {
    accessibility: Type.Optional(
      Type.Union([Type.Literal('WRITE'), Type.Literal('READ'), Type.Literal('NONE')]),
    ),
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'PreviewFieldAclGetEntityRight' },
)

export type PreviewFieldAclGetEntityRight = Static<typeof PreviewFieldAclGetEntityRightSchema>

export const PreviewFieldAclGetRightSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    entities: Type.Optional(Type.Array(PreviewFieldAclGetEntityRightSchema)),
  },
  { ref: 'PreviewFieldAclGetRight' },
)

export type PreviewFieldAclGetRight = Static<typeof PreviewFieldAclGetRightSchema>

export const PreviewFieldAclPutFieldRightEntitySchema = Type.Object(
  {
    accessibility: Type.Union([Type.Literal('WRITE'), Type.Literal('READ'), Type.Literal('NONE')], {
      description:
        'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
    }),
    includeSubs: Type.Optional(
      Type.Boolean({
        description:
          'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
      }),
    ),
    entity: Type.Object(
      {
        code: Type.Optional(
          Type.String({
            description:
              "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
          }),
        ),
        type: Type.Union(
          [
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ],
          {
            description:
              'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
          },
        ),
      },
      { description: 'An object containing data of the entity the permission is granted to.' },
    ),
  },
  { ref: 'PreviewFieldAclPutFieldRightEntity' },
)

export type PreviewFieldAclPutFieldRightEntity = Static<
  typeof PreviewFieldAclPutFieldRightEntitySchema
>

export const PreviewFieldAclPutRightSchema = Type.Object(
  {
    code: Type.String({ description: 'The field code of the field to set permissions around.' }),
    entities: Type.Array(PreviewFieldAclPutFieldRightEntitySchema, {
      description:
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
  },
  { ref: 'PreviewFieldAclPutRight' },
)

export type PreviewFieldAclPutRight = Static<typeof PreviewFieldAclPutRightSchema>

export const PreviewFormGetBultinPropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
  },
  { ref: 'PreviewFormGetBultinProperties' },
)

export type PreviewFormGetBultinProperties = Static<typeof PreviewFormGetBultinPropertiesSchema>

export const PreviewFormGetCalcSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    unit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expression: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    format: Type.Optional(
      Type.Union([
        Type.Literal('NUMBER'),
        Type.Literal('NUMBER_DIGIT'),
        Type.Literal('DATETIME'),
        Type.Literal('DATE'),
        Type.Literal('TIME'),
        Type.Literal('HOUR_MINUTE'),
        Type.Literal('DAY_HOUR_MINUTE'),
      ]),
    ),
    unitPosition: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    displayScale: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hideExpression: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetCalcSimpleProperties' },
)

export type PreviewFormGetCalcSimpleProperties = Static<
  typeof PreviewFormGetCalcSimplePropertiesSchema
>

export const PreviewFormGetDateSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaultExpression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unique: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetDateSimpleProperties' },
)

export type PreviewFormGetDateSimpleProperties = Static<
  typeof PreviewFormGetDateSimplePropertiesSchema
>

export const PreviewFormGetDatetimeSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaultExpression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unique: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetDatetimeSimpleProperties' },
)

export type PreviewFormGetDatetimeSimpleProperties = Static<
  typeof PreviewFormGetDatetimeSimplePropertiesSchema
>

export const PreviewFormGetDecimalSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    maxValue: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unitPosition: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
    minValue: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unique: Type.Optional(Type.Boolean()),
    displayScale: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    digit: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetDecimalSimpleProperties' },
)

export type PreviewFormGetDecimalSimpleProperties = Static<
  typeof PreviewFormGetDecimalSimplePropertiesSchema
>

export const PreviewFormGetEditorSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetEditorSimpleProperties' },
)

export type PreviewFormGetEditorSimpleProperties = Static<
  typeof PreviewFormGetEditorSimplePropertiesSchema
>

export const PreviewFormGetFileSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetFileSimpleProperties' },
)

export type PreviewFormGetFileSimpleProperties = Static<
  typeof PreviewFormGetFileSimplePropertiesSchema
>

export const PreviewFormGetGroupSelectSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetGroupSelectSimpleProperties' },
)

export type PreviewFormGetGroupSelectSimpleProperties = Static<
  typeof PreviewFormGetGroupSelectSimplePropertiesSchema
>

export const PreviewFormGetLabelPropertiesSchema = Type.Object(
  {
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
  },
  { ref: 'PreviewFormGetLabelProperties' },
)

export type PreviewFormGetLabelProperties = Static<typeof PreviewFormGetLabelPropertiesSchema>

export const PreviewFormGetLayoutPropertiesSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
  },
  { ref: 'PreviewFormGetLayoutProperties' },
)

export type PreviewFormGetLayoutProperties = Static<typeof PreviewFormGetLayoutPropertiesSchema>

export const PreviewFormGetLinkSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    protocol: Type.Optional(
      Type.Union([Type.Literal('WEB'), Type.Literal('CALL'), Type.Literal('MAIL')]),
    ),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minLength: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unique: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    maxLength: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetLinkSimpleProperties' },
)

export type PreviewFormGetLinkSimpleProperties = Static<
  typeof PreviewFormGetLinkSimplePropertiesSchema
>

export const PreviewFormGetLookupSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    relatedApp: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetLookupSimpleProperties' },
)

export type PreviewFormGetLookupSimpleProperties = Static<
  typeof PreviewFormGetLookupSimplePropertiesSchema
>

export const PreviewFormGetMultipleLineTextSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetMultipleLineTextSimpleProperties' },
)

export type PreviewFormGetMultipleLineTextSimpleProperties = Static<
  typeof PreviewFormGetMultipleLineTextSimplePropertiesSchema
>

export const PreviewFormGetMultipleSelectSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    options: Type.Optional(Type.Array(Type.String())),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetMultipleSelectSimpleProperties' },
)

export type PreviewFormGetMultipleSelectSimpleProperties = Static<
  typeof PreviewFormGetMultipleSelectSimplePropertiesSchema
>

export const PreviewFormGetOrganizationSelectSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetOrganizationSelectSimpleProperties' },
)

export type PreviewFormGetOrganizationSelectSimpleProperties = Static<
  typeof PreviewFormGetOrganizationSelectSimplePropertiesSchema
>

export const PreviewFormGetReferenceTableLayoutPropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    relatedApp: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
  },
  { ref: 'PreviewFormGetReferenceTableLayoutProperties' },
)

export type PreviewFormGetReferenceTableLayoutProperties = Static<
  typeof PreviewFormGetReferenceTableLayoutPropertiesSchema
>

export const PreviewFormGetSingleLineTextSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    expression: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minLength: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unique: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    maxLength: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hideExpression: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetSingleLineTextSimpleProperties' },
)

export type PreviewFormGetSingleLineTextSimpleProperties = Static<
  typeof PreviewFormGetSingleLineTextSimplePropertiesSchema
>

export const PreviewFormGetSingleSelectSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    options: Type.Optional(Type.Array(Type.String())),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetSingleSelectSimpleProperties' },
)

export type PreviewFormGetSingleSelectSimpleProperties = Static<
  typeof PreviewFormGetSingleSelectSimplePropertiesSchema
>

export const PreviewFormGetSpacerPropertiesSchema = Type.Object(
  {
    elementId: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
  },
  { ref: 'PreviewFormGetSpacerProperties' },
)

export type PreviewFormGetSpacerProperties = Static<typeof PreviewFormGetSpacerPropertiesSchema>

export const PreviewFormGetTimeSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    defaultValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaultExpression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetTimeSimpleProperties' },
)

export type PreviewFormGetTimeSimpleProperties = Static<
  typeof PreviewFormGetTimeSimplePropertiesSchema
>

export const PreviewFormGetUserSelectSimplePropertiesSchema = Type.Object(
  {
    noLabel: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LABEL'),
        Type.Literal('SPACER'),
        Type.Literal('HR'),
        Type.Literal('CREATED_TIME'),
        Type.Literal('CREATOR'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CALC'),
        Type.Literal('RICH_TEXT'),
        Type.Literal('FILE'),
        Type.Literal('UPDATED_TIME'),
        Type.Literal('MODIFIER'),
        Type.Literal('CHECK_BOX'),
        Type.Literal('MULTI_LINE_TEXT'),
        Type.Literal('MULTI_SELECT'),
        Type.Literal('RECORD_NUMBER'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SINGLE_LINE_TEXT'),
        Type.Literal('DROP_DOWN'),
        Type.Literal('SUBTABLE'),
        Type.Literal('TIME'),
        Type.Literal('USER_SELECT'),
        Type.Literal('ORGANIZATION_SELECT'),
        Type.Literal('GROUP_SELECT'),
        Type.Literal('REFERENCE_TABLE'),
        Type.Literal('LINK'),
      ]),
    ),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreviewFormGetUserSelectSimpleProperties' },
)

export type PreviewFormGetUserSelectSimpleProperties = Static<
  typeof PreviewFormGetUserSelectSimplePropertiesSchema
>

export const PreviewFormGetSubTableLayoutPropertiesSchema = Type.Cyclic(
  {
    PreviewFormGetSubTableLayoutPropertiesSchema: Type.Object({
      noLabel: Type.Optional(Type.Boolean()),
      code: Type.Optional(Type.String()),
      label: Type.Optional(Type.String()),
      fields: Type.Optional(
        Type.Array(
          Type.Union([
            PreviewFormGetLayoutPropertiesSchema,
            PreviewFormGetLabelPropertiesSchema,
            PreviewFormGetBultinPropertiesSchema,
            PreviewFormGetCalcSimplePropertiesSchema,
            PreviewFormGetDateSimplePropertiesSchema,
            PreviewFormGetDatetimeSimplePropertiesSchema,
            PreviewFormGetDecimalSimplePropertiesSchema,
            PreviewFormGetEditorSimplePropertiesSchema,
            PreviewFormGetFileSimplePropertiesSchema,
            PreviewFormGetLinkSimplePropertiesSchema,
            PreviewFormGetMultipleLineTextSimplePropertiesSchema,
            PreviewFormGetMultipleSelectSimplePropertiesSchema,
            PreviewFormGetSingleLineTextSimplePropertiesSchema,
            PreviewFormGetSingleSelectSimplePropertiesSchema,
            PreviewFormGetTimeSimplePropertiesSchema,
            PreviewFormGetUserSelectSimplePropertiesSchema,
            PreviewFormGetOrganizationSelectSimplePropertiesSchema,
            PreviewFormGetGroupSelectSimplePropertiesSchema,
            PreviewFormGetLookupSimplePropertiesSchema,
            PreviewFormGetReferenceTableLayoutPropertiesSchema,
            Type.Ref('PreviewFormGetSubTableLayoutPropertiesSchema'),
            PreviewFormGetSpacerPropertiesSchema,
          ]),
        ),
      ),
      type: Type.Optional(
        Type.Union([
          Type.Literal('LABEL'),
          Type.Literal('SPACER'),
          Type.Literal('HR'),
          Type.Literal('CREATED_TIME'),
          Type.Literal('CREATOR'),
          Type.Literal('DATE'),
          Type.Literal('DATETIME'),
          Type.Literal('NUMBER'),
          Type.Literal('CALC'),
          Type.Literal('RICH_TEXT'),
          Type.Literal('FILE'),
          Type.Literal('UPDATED_TIME'),
          Type.Literal('MODIFIER'),
          Type.Literal('CHECK_BOX'),
          Type.Literal('MULTI_LINE_TEXT'),
          Type.Literal('MULTI_SELECT'),
          Type.Literal('RECORD_NUMBER'),
          Type.Literal('RADIO_BUTTON'),
          Type.Literal('SINGLE_LINE_TEXT'),
          Type.Literal('DROP_DOWN'),
          Type.Literal('SUBTABLE'),
          Type.Literal('TIME'),
          Type.Literal('USER_SELECT'),
          Type.Literal('ORGANIZATION_SELECT'),
          Type.Literal('GROUP_SELECT'),
          Type.Literal('REFERENCE_TABLE'),
          Type.Literal('LINK'),
        ]),
      ),
    }),
  },
  'PreviewFormGetSubTableLayoutPropertiesSchema',
  { ref: 'PreviewFormGetSubTableLayoutProperties' },
)

export type PreviewFormGetSubTableLayoutProperties = Static<
  typeof PreviewFormGetSubTableLayoutPropertiesSchema
>

export const PreviewRecordAclGetEntityRightSchema = Type.Object(
  {
    viewable: Type.Optional(Type.Boolean()),
    editable: Type.Optional(Type.Boolean()),
    deletable: Type.Optional(Type.Boolean()),
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'PreviewRecordAclGetEntityRight' },
)

export type PreviewRecordAclGetEntityRight = Static<typeof PreviewRecordAclGetEntityRightSchema>

export const PreviewRecordAclGetRightSchema = Type.Object(
  {
    entities: Type.Optional(Type.Array(PreviewRecordAclGetEntityRightSchema)),
    filterCond: Type.Optional(Type.String()),
  },
  { ref: 'PreviewRecordAclGetRight' },
)

export type PreviewRecordAclGetRight = Static<typeof PreviewRecordAclGetRightSchema>

export const PreviewRecordAclPutEntityRightFormSchema = Type.Object(
  {
    viewable: Type.Optional(
      Type.Boolean({
        description:
          'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
      }),
    ),
    editable: Type.Optional(
      Type.Boolean({
        description:
          'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
      }),
    ),
    deletable: Type.Optional(
      Type.Boolean({
        description:
          'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
      }),
    ),
    includeSubs: Type.Optional(
      Type.Boolean({
        description:
          'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
      }),
    ),
    entity: Type.Object(
      {
        code: Type.Optional(
          Type.String({
            description:
              'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
          }),
        ),
        type: Type.Union(
          [
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ],
          {
            description:
              'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
          },
        ),
      },
      { description: 'An object containing data of the entity the permissions are granted to.' },
    ),
  },
  { ref: 'PreviewRecordAclPutEntityRightForm' },
)

export type PreviewRecordAclPutEntityRightForm = Static<
  typeof PreviewRecordAclPutEntityRightFormSchema
>

export const PreviewRecordAclPutRightFormSchema = Type.Object(
  {
    entities: Type.Array(PreviewRecordAclPutEntityRightFormSchema, {
      description:
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
    filterCond: Type.Optional(
      Type.String({
        description:
          'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
      }),
    ),
  },
  { ref: 'PreviewRecordAclPutRightForm' },
)

export type PreviewRecordAclPutRightForm = Static<typeof PreviewRecordAclPutRightFormSchema>

export const RadioButtonSimpleValueSchema = Type.Object(
  { type: Type.Literal('RADIO_BUTTON'), value: Type.Optional(Type.String()) },
  {
    ref: 'RadioButtonSimpleValue',
    description: 'Radio button',
    examples: [{ type: 'RADIO_BUTTON', value: 'Choice 3' }],
  },
)

export type RadioButtonSimpleValue = Static<typeof RadioButtonSimpleValueSchema>

export const RawRecordIdSimpleValueSchema = Type.Object(
  { type: Type.Literal('__ID__'), value: Type.Optional(Type.String()) },
  {
    ref: 'RawRecordIdSimpleValue',
    description: 'Record ID',
    examples: [{ type: '__ID__', value: '3' }],
  },
)

export type RawRecordIdSimpleValue = Static<typeof RawRecordIdSimpleValueSchema>

export const RecordAclGetEntityRightSchema = Type.Object(
  {
    viewable: Type.Optional(Type.Boolean()),
    editable: Type.Optional(Type.Boolean()),
    deletable: Type.Optional(Type.Boolean()),
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'RecordAclGetEntityRight' },
)

export type RecordAclGetEntityRight = Static<typeof RecordAclGetEntityRightSchema>

export const RecordAclGetRightSchema = Type.Object(
  {
    entities: Type.Optional(Type.Array(RecordAclGetEntityRightSchema)),
    filterCond: Type.Optional(Type.String()),
  },
  { ref: 'RecordAclGetRight' },
)

export type RecordAclGetRight = Static<typeof RecordAclGetRightSchema>

export const RecordAclPutEntityRightFormSchema = Type.Object(
  {
    viewable: Type.Optional(
      Type.Boolean({
        description:
          'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
      }),
    ),
    editable: Type.Optional(
      Type.Boolean({
        description:
          'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
      }),
    ),
    deletable: Type.Optional(
      Type.Boolean({
        description:
          'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
      }),
    ),
    includeSubs: Type.Optional(
      Type.Boolean({
        description:
          'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
      }),
    ),
    entity: Type.Object(
      {
        code: Type.Optional(
          Type.String({
            description:
              'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
          }),
        ),
        type: Type.Union(
          [
            Type.Literal('USER'),
            Type.Literal('GROUP'),
            Type.Literal('ORGANIZATION'),
            Type.Literal('FIELD_ENTITY'),
          ],
          {
            description:
              'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
          },
        ),
      },
      { description: 'An object containing data of the entity the permissions are granted to.' },
    ),
  },
  { ref: 'RecordAclPutEntityRightForm' },
)

export type RecordAclPutEntityRightForm = Static<typeof RecordAclPutEntityRightFormSchema>

export const RecordAclPutRightFormSchema = Type.Object(
  {
    entities: Type.Array(RecordAclPutEntityRightFormSchema, {
      description:
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
    filterCond: Type.Optional(
      Type.String({
        description:
          'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
      }),
    ),
  },
  { ref: 'RecordAclPutRightForm' },
)

export type RecordAclPutRightForm = Static<typeof RecordAclPutRightFormSchema>

export const RecordCommentPostMentionFormSchema = Type.Object(
  {
    code: Type.String({
      description:
        'The code of the user, group or organization that will be mentioned.\nThe maximum number of mentions is 10.\nMentioned users will be displayed at the start of the comment text when the API succeeds.\nWhen specifying a guest user as the recipient, the `code` parameter must include the prefix `guest/` followed by the login email address.',
    }),
    type: Type.Union([Type.Literal('USER'), Type.Literal('ORGANIZATION'), Type.Literal('GROUP')], {
      description:
        'The type of the mentioned target.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department',
    }),
  },
  { ref: 'RecordCommentPostMentionForm' },
)

export type RecordCommentPostMentionForm = Static<typeof RecordCommentPostMentionFormSchema>

export const RecordCommentsGetMentionOutputFormSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('USER'), Type.Literal('ORGANIZATION'), Type.Literal('GROUP')]),
    ),
  },
  { ref: 'RecordCommentsGetMentionOutputForm' },
)

export type RecordCommentsGetMentionOutputForm = Static<
  typeof RecordCommentsGetMentionOutputFormSchema
>

export const RecordCommentsGetCommentOutputFormSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    creator: Type.Optional(
      Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
    ),
    mentions: Type.Optional(Type.Array(RecordCommentsGetMentionOutputFormSchema)),
    id: Type.Optional(Type.Integer()),
    text: Type.Optional(Type.String()),
  },
  { ref: 'RecordCommentsGetCommentOutputForm' },
)

export type RecordCommentsGetCommentOutputForm = Static<
  typeof RecordCommentsGetCommentOutputFormSchema
>

export const RecordIdSimpleValueSchema = Type.Object(
  { type: Type.Literal('RECORD_NUMBER'), value: Type.Optional(Type.String()) },
  {
    ref: 'RecordIdSimpleValue',
    description: 'Record number',
    examples: [{ type: 'RECORD_NUMBER', value: '7' }],
  },
)

export type RecordIdSimpleValue = Static<typeof RecordIdSimpleValueSchema>

export const RevisionSimpleValueSchema = Type.Object(
  { type: Type.Literal('__REVISION__'), value: Type.Optional(Type.String()) },
  {
    ref: 'RevisionSimpleValue',
    description: 'Revision',
    examples: [{ type: '__REVISION__', value: '9' }],
  },
)

export type RevisionSimpleValue = Static<typeof RevisionSimpleValueSchema>

export const SingleLineTextSimpleValueSchema = Type.Object(
  { type: Type.Literal('SINGLE_LINE_TEXT'), value: Type.Optional(Type.String()) },
  {
    ref: 'SingleLineTextSimpleValue',
    description: 'Text',
    examples: [{ type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone' }],
  },
)

export type SingleLineTextSimpleValue = Static<typeof SingleLineTextSimpleValueSchema>

export const SingleSelectSimpleValueSchema = Type.Object(
  {
    type: Type.Literal('DROP_DOWN'),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'SingleSelectSimpleValue',
    description: 'Drop-down',
    examples: [{ type: 'DROP_DOWN', value: 'Choice 1' }],
  },
)

export type SingleSelectSimpleValue = Static<typeof SingleSelectSimpleValueSchema>

export const StatusAssigneeSimpleValueSchema = Type.Object(
  { type: Type.Literal('STATUS_ASSIGNEE'), value: Type.Array(UserEntitySimpleValueSchema) },
  {
    ref: 'StatusAssigneeSimpleValue',
    description: 'Assignee (Assignee of the process management status)',
    examples: [{ type: 'STATUS_ASSIGNEE', value: [{ code: 'john-d', name: 'John Doe' }] }],
  },
)

export type StatusAssigneeSimpleValue = Static<typeof StatusAssigneeSimpleValueSchema>

export const StatusSimpleValueSchema = Type.Object(
  { type: Type.Literal('STATUS'), value: Type.Optional(Type.String()) },
  {
    ref: 'StatusSimpleValue',
    description: 'Status (Process management status)',
    examples: [{ type: 'STATUS', value: 'Not started' }],
  },
)

export type StatusSimpleValue = Static<typeof StatusSimpleValueSchema>

export const TimeSimpleValueSchema = Type.Object(
  { type: Type.Literal('TIME'), value: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'TimeSimpleValue', description: 'Time', examples: [{ type: 'TIME', value: '09:00' }] },
)

export type TimeSimpleValue = Static<typeof TimeSimpleValueSchema>

export const UserSelectSimpleValueSchema = Type.Object(
  { type: Type.Literal('USER_SELECT'), value: Type.Array(UserEntitySimpleValueSchema) },
  {
    ref: 'UserSelectSimpleValue',
    description: 'User selection',
    examples: [
      {
        type: 'USER_SELECT',
        value: [
          { code: 'john-d', name: 'John Doe' },
          { code: 'jane-r', name: 'Jane Roe' },
        ],
      },
    ],
  },
)

export type UserSelectSimpleValue = Static<typeof UserSelectSimpleValueSchema>

export const RecordObjectSchema = Type.Cyclic(
  {
    SimpleRowValueSchema: Type.Object({
      id: Type.Optional(Type.String()),
      value: Type.Optional(Type.Record(Type.String(), Type.Ref('RecordObjectSchema'))),
    }),
    SimpleTableValueSchema: Type.Object(
      {
        type: Type.Literal('SUBTABLE'),
        value: Type.Optional(Type.Array(Type.Ref('SimpleRowValueSchema'))),
      },
      {
        description: 'Table',
        examples: [
          {
            type: 'SUBTABLE',
            value: [
              {
                id: '48277',
                value: {
                  textfield_0: { type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone 1' },
                  numberfield_0: { type: 'NUMBER', value: '5' },
                  checkboxfield_0: { type: 'CHECK_BOX', value: ['Choice1'] },
                },
              },
              {
                id: '48278',
                value: {
                  textfield_0: { type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone 2' },
                  numberfield_0: { type: 'NUMBER', value: '7' },
                  checkboxfield_0: { type: 'CHECK_BOX', value: ['Choice2'] },
                },
              },
            ],
          },
        ],
      },
    ),
    RecordObjectSchema: Type.Union([
      Type.Intersect([CalcSimpleValueSchema, Type.Object({ type: Type.Literal('CALC') })]),
      Type.Intersect([CategorySimpleValueSchema, Type.Object({ type: Type.Literal('CATEGORY') })]),
      Type.Intersect([CheckBoxSimpleValueSchema, Type.Object({ type: Type.Literal('CHECK_BOX') })]),
      Type.Intersect([
        CreatedTimeSimpleValueSchema,
        Type.Object({ type: Type.Literal('CREATED_TIME') }),
      ]),
      Type.Intersect([CreatorSimpleValueSchema, Type.Object({ type: Type.Literal('CREATOR') })]),
      Type.Intersect([DateSimpleValueSchema, Type.Object({ type: Type.Literal('DATE') })]),
      Type.Intersect([DatetimeSimpleValueSchema, Type.Object({ type: Type.Literal('DATETIME') })]),
      Type.Intersect([DecimalSimpleValueSchema, Type.Object({ type: Type.Literal('NUMBER') })]),
      Type.Intersect([EditorSimpleValueSchema, Type.Object({ type: Type.Literal('RICH_TEXT') })]),
      Type.Intersect([FileSimpleValueSchema, Type.Object({ type: Type.Literal('FILE') })]),
      Type.Intersect([
        GroupSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('GROUP_SELECT') }),
      ]),
      Type.Intersect([LinkSimpleValueSchema, Type.Object({ type: Type.Literal('LINK') })]),
      Type.Intersect([
        ModifiedAtSimpleValueSchema,
        Type.Object({ type: Type.Literal('UPDATED_TIME') }),
      ]),
      Type.Intersect([ModifierSimpleValueSchema, Type.Object({ type: Type.Literal('MODIFIER') })]),
      Type.Intersect([
        MultipleLineTextSimpleValueSchema,
        Type.Object({ type: Type.Literal('MULTI_LINE_TEXT') }),
      ]),
      Type.Intersect([
        MultipleSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('MULTI_SELECT') }),
      ]),
      Type.Intersect([
        OrganizationSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('ORGANIZATION_SELECT') }),
      ]),
      Type.Intersect([
        RadioButtonSimpleValueSchema,
        Type.Object({ type: Type.Literal('RADIO_BUTTON') }),
      ]),
      Type.Intersect([RawRecordIdSimpleValueSchema, Type.Object({ type: Type.Literal('__ID__') })]),
      Type.Intersect([
        RecordIdSimpleValueSchema,
        Type.Object({ type: Type.Literal('RECORD_NUMBER') }),
      ]),
      Type.Intersect([
        RevisionSimpleValueSchema,
        Type.Object({ type: Type.Literal('__REVISION__') }),
      ]),
      Type.Intersect([
        Type.Ref('SimpleTableValueSchema'),
        Type.Object({ type: Type.Literal('SUBTABLE') }),
      ]),
      Type.Intersect([
        SingleLineTextSimpleValueSchema,
        Type.Object({ type: Type.Literal('SINGLE_LINE_TEXT') }),
      ]),
      Type.Intersect([
        SingleSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('DROP_DOWN') }),
      ]),
      Type.Intersect([
        StatusAssigneeSimpleValueSchema,
        Type.Object({ type: Type.Literal('STATUS_ASSIGNEE') }),
      ]),
      Type.Intersect([StatusSimpleValueSchema, Type.Object({ type: Type.Literal('STATUS') })]),
      Type.Intersect([TimeSimpleValueSchema, Type.Object({ type: Type.Literal('TIME') })]),
      Type.Intersect([
        UserSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('USER_SELECT') }),
      ]),
    ]),
  },
  'RecordObjectSchema',
  { ref: 'RecordObject' },
)

export type RecordObject = Static<typeof RecordObjectSchema>

export const SimpleTableValueSchema = Type.Cyclic(
  {
    SimpleRowValueSchema: Type.Object({
      id: Type.Optional(Type.String()),
      value: Type.Optional(Type.Record(Type.String(), Type.Ref('RecordObjectSchema'))),
    }),
    RecordObjectSchema: Type.Union([
      Type.Intersect([CalcSimpleValueSchema, Type.Object({ type: Type.Literal('CALC') })]),
      Type.Intersect([CategorySimpleValueSchema, Type.Object({ type: Type.Literal('CATEGORY') })]),
      Type.Intersect([CheckBoxSimpleValueSchema, Type.Object({ type: Type.Literal('CHECK_BOX') })]),
      Type.Intersect([
        CreatedTimeSimpleValueSchema,
        Type.Object({ type: Type.Literal('CREATED_TIME') }),
      ]),
      Type.Intersect([CreatorSimpleValueSchema, Type.Object({ type: Type.Literal('CREATOR') })]),
      Type.Intersect([DateSimpleValueSchema, Type.Object({ type: Type.Literal('DATE') })]),
      Type.Intersect([DatetimeSimpleValueSchema, Type.Object({ type: Type.Literal('DATETIME') })]),
      Type.Intersect([DecimalSimpleValueSchema, Type.Object({ type: Type.Literal('NUMBER') })]),
      Type.Intersect([EditorSimpleValueSchema, Type.Object({ type: Type.Literal('RICH_TEXT') })]),
      Type.Intersect([FileSimpleValueSchema, Type.Object({ type: Type.Literal('FILE') })]),
      Type.Intersect([
        GroupSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('GROUP_SELECT') }),
      ]),
      Type.Intersect([LinkSimpleValueSchema, Type.Object({ type: Type.Literal('LINK') })]),
      Type.Intersect([
        ModifiedAtSimpleValueSchema,
        Type.Object({ type: Type.Literal('UPDATED_TIME') }),
      ]),
      Type.Intersect([ModifierSimpleValueSchema, Type.Object({ type: Type.Literal('MODIFIER') })]),
      Type.Intersect([
        MultipleLineTextSimpleValueSchema,
        Type.Object({ type: Type.Literal('MULTI_LINE_TEXT') }),
      ]),
      Type.Intersect([
        MultipleSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('MULTI_SELECT') }),
      ]),
      Type.Intersect([
        OrganizationSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('ORGANIZATION_SELECT') }),
      ]),
      Type.Intersect([
        RadioButtonSimpleValueSchema,
        Type.Object({ type: Type.Literal('RADIO_BUTTON') }),
      ]),
      Type.Intersect([RawRecordIdSimpleValueSchema, Type.Object({ type: Type.Literal('__ID__') })]),
      Type.Intersect([
        RecordIdSimpleValueSchema,
        Type.Object({ type: Type.Literal('RECORD_NUMBER') }),
      ]),
      Type.Intersect([
        RevisionSimpleValueSchema,
        Type.Object({ type: Type.Literal('__REVISION__') }),
      ]),
      Type.Intersect([
        Type.Ref('SimpleTableValueSchema'),
        Type.Object({ type: Type.Literal('SUBTABLE') }),
      ]),
      Type.Intersect([
        SingleLineTextSimpleValueSchema,
        Type.Object({ type: Type.Literal('SINGLE_LINE_TEXT') }),
      ]),
      Type.Intersect([
        SingleSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('DROP_DOWN') }),
      ]),
      Type.Intersect([
        StatusAssigneeSimpleValueSchema,
        Type.Object({ type: Type.Literal('STATUS_ASSIGNEE') }),
      ]),
      Type.Intersect([StatusSimpleValueSchema, Type.Object({ type: Type.Literal('STATUS') })]),
      Type.Intersect([TimeSimpleValueSchema, Type.Object({ type: Type.Literal('TIME') })]),
      Type.Intersect([
        UserSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('USER_SELECT') }),
      ]),
    ]),
    SimpleTableValueSchema: Type.Object(
      {
        type: Type.Literal('SUBTABLE'),
        value: Type.Optional(Type.Array(Type.Ref('SimpleRowValueSchema'))),
      },
      {
        description: 'Table',
        examples: [
          {
            type: 'SUBTABLE',
            value: [
              {
                id: '48277',
                value: {
                  textfield_0: { type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone 1' },
                  numberfield_0: { type: 'NUMBER', value: '5' },
                  checkboxfield_0: { type: 'CHECK_BOX', value: ['Choice1'] },
                },
              },
              {
                id: '48278',
                value: {
                  textfield_0: { type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone 2' },
                  numberfield_0: { type: 'NUMBER', value: '7' },
                  checkboxfield_0: { type: 'CHECK_BOX', value: ['Choice2'] },
                },
              },
            ],
          },
        ],
      },
    ),
  },
  'SimpleTableValueSchema',
  { ref: 'SimpleTableValue' },
)

export type SimpleTableValue = Static<typeof SimpleTableValueSchema>

export const SimpleRowValueSchema = Type.Cyclic(
  {
    SimpleTableValueSchema: Type.Object(
      {
        type: Type.Literal('SUBTABLE'),
        value: Type.Optional(Type.Array(Type.Ref('SimpleRowValueSchema'))),
      },
      {
        description: 'Table',
        examples: [
          {
            type: 'SUBTABLE',
            value: [
              {
                id: '48277',
                value: {
                  textfield_0: { type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone 1' },
                  numberfield_0: { type: 'NUMBER', value: '5' },
                  checkboxfield_0: { type: 'CHECK_BOX', value: ['Choice1'] },
                },
              },
              {
                id: '48278',
                value: {
                  textfield_0: { type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone 2' },
                  numberfield_0: { type: 'NUMBER', value: '7' },
                  checkboxfield_0: { type: 'CHECK_BOX', value: ['Choice2'] },
                },
              },
            ],
          },
        ],
      },
    ),
    RecordObjectSchema: Type.Union([
      Type.Intersect([CalcSimpleValueSchema, Type.Object({ type: Type.Literal('CALC') })]),
      Type.Intersect([CategorySimpleValueSchema, Type.Object({ type: Type.Literal('CATEGORY') })]),
      Type.Intersect([CheckBoxSimpleValueSchema, Type.Object({ type: Type.Literal('CHECK_BOX') })]),
      Type.Intersect([
        CreatedTimeSimpleValueSchema,
        Type.Object({ type: Type.Literal('CREATED_TIME') }),
      ]),
      Type.Intersect([CreatorSimpleValueSchema, Type.Object({ type: Type.Literal('CREATOR') })]),
      Type.Intersect([DateSimpleValueSchema, Type.Object({ type: Type.Literal('DATE') })]),
      Type.Intersect([DatetimeSimpleValueSchema, Type.Object({ type: Type.Literal('DATETIME') })]),
      Type.Intersect([DecimalSimpleValueSchema, Type.Object({ type: Type.Literal('NUMBER') })]),
      Type.Intersect([EditorSimpleValueSchema, Type.Object({ type: Type.Literal('RICH_TEXT') })]),
      Type.Intersect([FileSimpleValueSchema, Type.Object({ type: Type.Literal('FILE') })]),
      Type.Intersect([
        GroupSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('GROUP_SELECT') }),
      ]),
      Type.Intersect([LinkSimpleValueSchema, Type.Object({ type: Type.Literal('LINK') })]),
      Type.Intersect([
        ModifiedAtSimpleValueSchema,
        Type.Object({ type: Type.Literal('UPDATED_TIME') }),
      ]),
      Type.Intersect([ModifierSimpleValueSchema, Type.Object({ type: Type.Literal('MODIFIER') })]),
      Type.Intersect([
        MultipleLineTextSimpleValueSchema,
        Type.Object({ type: Type.Literal('MULTI_LINE_TEXT') }),
      ]),
      Type.Intersect([
        MultipleSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('MULTI_SELECT') }),
      ]),
      Type.Intersect([
        OrganizationSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('ORGANIZATION_SELECT') }),
      ]),
      Type.Intersect([
        RadioButtonSimpleValueSchema,
        Type.Object({ type: Type.Literal('RADIO_BUTTON') }),
      ]),
      Type.Intersect([RawRecordIdSimpleValueSchema, Type.Object({ type: Type.Literal('__ID__') })]),
      Type.Intersect([
        RecordIdSimpleValueSchema,
        Type.Object({ type: Type.Literal('RECORD_NUMBER') }),
      ]),
      Type.Intersect([
        RevisionSimpleValueSchema,
        Type.Object({ type: Type.Literal('__REVISION__') }),
      ]),
      Type.Intersect([
        Type.Ref('SimpleTableValueSchema'),
        Type.Object({ type: Type.Literal('SUBTABLE') }),
      ]),
      Type.Intersect([
        SingleLineTextSimpleValueSchema,
        Type.Object({ type: Type.Literal('SINGLE_LINE_TEXT') }),
      ]),
      Type.Intersect([
        SingleSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('DROP_DOWN') }),
      ]),
      Type.Intersect([
        StatusAssigneeSimpleValueSchema,
        Type.Object({ type: Type.Literal('STATUS_ASSIGNEE') }),
      ]),
      Type.Intersect([StatusSimpleValueSchema, Type.Object({ type: Type.Literal('STATUS') })]),
      Type.Intersect([TimeSimpleValueSchema, Type.Object({ type: Type.Literal('TIME') })]),
      Type.Intersect([
        UserSelectSimpleValueSchema,
        Type.Object({ type: Type.Literal('USER_SELECT') }),
      ]),
    ]),
    SimpleRowValueSchema: Type.Object({
      id: Type.Optional(Type.String()),
      value: Type.Optional(Type.Record(Type.String(), Type.Ref('RecordObjectSchema'))),
    }),
  },
  'SimpleRowValueSchema',
  { ref: 'SimpleRowValue' },
)

export type SimpleRowValue = Static<typeof SimpleRowValueSchema>

export const RecordPutUpdateKeySchema = Type.Object(
  {
    field: Type.String({
      description: 'The field code of the unique key.\nRequired, if _updateKey_ will be specified.',
    }),
    value: Type.String({
      maxLength: 64,
      description: 'The value of the unique key.\nRequired, if _updateKey_ will be specified.',
    }),
  },
  { ref: 'RecordPutUpdateKey' },
)

export type RecordPutUpdateKey = Static<typeof RecordPutUpdateKeySchema>

export const RecordsAclEvaluateGetFieldSchema = Type.Object(
  { viewable: Type.Optional(Type.Boolean()), editable: Type.Optional(Type.Boolean()) },
  { ref: 'RecordsAclEvaluateGetField' },
)

export type RecordsAclEvaluateGetField = Static<typeof RecordsAclEvaluateGetFieldSchema>

export const RecordsAclEvaluateGetRightSchema = Type.Object(
  {
    record: Type.Optional(
      Type.Object({
        viewable: Type.Optional(Type.Boolean()),
        editable: Type.Optional(Type.Boolean()),
        deletable: Type.Optional(Type.Boolean()),
      }),
    ),
    id: Type.Optional(Type.Integer()),
    fields: Type.Optional(Type.Record(Type.String(), RecordsAclEvaluateGetFieldSchema)),
  },
  { ref: 'RecordsAclEvaluateGetRight' },
)

export type RecordsAclEvaluateGetRight = Static<typeof RecordsAclEvaluateGetRightSchema>

export const RecordsPutRecordBeanSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), revision: Type.Optional(Type.String()) },
  { ref: 'RecordsPutRecordBean' },
)

export type RecordsPutRecordBean = Static<typeof RecordsPutRecordBeanSchema>

export const RecordsPutUpdateKeySchema = Type.Object(
  {
    field: Type.String({
      description: 'The field code of the unique key. Required, if `updateKey` will be specified.',
    }),
    value: Type.String({
      maxLength: 64,
      description: 'The value of the unique key. Required, if `updateKey` will be specified.',
    }),
  },
  {
    ref: 'RecordsPutUpdateKey',
    description:
      'The unique key of the record to be updated. Required, if `id` will not be specified.\nFields that can be specified:\n- Text fields, with the **Prohibit duplicate values** option turned on\n- Number fields, with the **Prohibit duplicate values** option turned on\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record',
  },
)

export type RecordsPutUpdateKey = Static<typeof RecordsPutUpdateKeySchema>

export const RecordsPutRecordFormSchema = Type.Object(
  {
    updateKey: Type.Optional(RecordsPutUpdateKeySchema),
    record: Type.Optional(
      Type.Record(Type.String(), RecordWritableObjectSchema, {
        description:
          'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'The Record ID of the record to be updated. Required, if `updateKey` will not be specified.\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record. The specified ID will be ignored, and a new ID will be set to the new record.',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({
        description:
          'The expected revision number. If the value does not match, an error will occur and all records will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
      }),
    ),
  },
  { ref: 'RecordsPutRecordForm' },
)

export type RecordsPutRecordForm = Static<typeof RecordsPutRecordFormSchema>

export const RecordsPutUpsertRecordBeanSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    operation: Type.Optional(Type.Union([Type.Literal('INSERT'), Type.Literal('UPDATE')])),
    revision: Type.Optional(Type.String()),
  },
  { ref: 'RecordsPutUpsertRecordBean' },
)

export type RecordsPutUpsertRecordBean = Static<typeof RecordsPutUpsertRecordBeanSchema>

export const RecordsStatusPutRecordsStatusPutFormRecordSchema = Type.Object(
  {
    action: Type.String({
      description:
        'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
    }),
    id: Type.Integer({ description: 'The Record ID.' }),
    assignee: Type.Optional(
      Type.String({ description: "The next Assignee. Specify the Assignee's log in name." }),
    ),
    revision: Type.Optional(
      Type.Integer({
        description:
          'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  },
  { ref: 'RecordsStatusPutRecordsStatusPutFormRecord' },
)

export type RecordsStatusPutRecordsStatusPutFormRecord = Static<
  typeof RecordsStatusPutRecordsStatusPutFormRecordSchema
>

export const RecordsStatusPutRecordsStatusPutOutputFormRecordSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), revision: Type.Optional(Type.String()) },
  { ref: 'RecordsStatusPutRecordsStatusPutOutputFormRecord' },
)

export type RecordsStatusPutRecordsStatusPutOutputFormRecord = Static<
  typeof RecordsStatusPutRecordsStatusPutOutputFormRecordSchema
>

export const SearchPostFieldSchema = Type.Object(
  { code: Type.Optional(Type.String()), label: Type.Optional(Type.String()) },
  { ref: 'SearchPostField' },
)

export type SearchPostField = Static<typeof SearchPostFieldSchema>

export const SearchPostHitSchema = Type.Object(
  {
    messageComment: Type.Optional(
      Type.Object({
        createdAt: Type.Optional(Type.String({ format: 'date-time' })),
        creator: Type.Optional(
          Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
        ),
        recipient: Type.Optional(
          Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
        ),
        commentId: Type.Optional(Type.String()),
      }),
    ),
    attachment: Type.Optional(
      Type.Object({
        createdAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        creator: Type.Optional(
          Type.Union([
            Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
            Type.Null(),
          ]),
        ),
        name: Type.Optional(Type.String()),
        fileKey: Type.Optional(Type.String()),
        attachedTo: Type.Optional(
          Type.Union([
            Type.Literal('RECORD'),
            Type.Literal('SPACE'),
            Type.Literal('THREAD'),
            Type.Literal('THREAD_COMMENT'),
            Type.Literal('PEOPLE_COMMENT'),
            Type.Literal('MESSAGE_COMMENT'),
          ]),
        ),
      }),
    ),
    snippets: Type.Optional(Type.Array(Type.String())),
    record: Type.Optional(
      Type.Object({
        recordId: Type.Optional(Type.String()),
        spaceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        recordTitle: Type.Optional(Type.String()),
        createdAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        spaceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        creator: Type.Optional(
          Type.Union([
            Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
            Type.Null(),
          ]),
        ),
        matchedFields: Type.Optional(Type.Array(SearchPostFieldSchema)),
        appName: Type.Optional(Type.String()),
        appId: Type.Optional(Type.String()),
      }),
    ),
    threadComment: Type.Optional(
      Type.Object({
        spaceName: Type.Optional(Type.String()),
        threadId: Type.Optional(Type.String()),
        spaceId: Type.Optional(Type.String()),
        createdAt: Type.Optional(Type.String({ format: 'date-time' })),
        creator: Type.Optional(
          Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
        ),
        replyId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        commentId: Type.Optional(Type.String()),
        threadName: Type.Optional(Type.String()),
      }),
    ),
    peopleComment: Type.Optional(
      Type.Object({
        owner: Type.Optional(
          Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
        ),
        createdAt: Type.Optional(Type.String({ format: 'date-time' })),
        creator: Type.Optional(
          Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
        ),
        replyId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        commentId: Type.Optional(Type.String()),
      }),
    ),
    recordComment: Type.Optional(
      Type.Object({
        recordId: Type.Optional(Type.String()),
        spaceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        recordTitle: Type.Optional(Type.String()),
        createdAt: Type.Optional(Type.String({ format: 'date-time' })),
        spaceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        creator: Type.Optional(
          Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
        ),
        appName: Type.Optional(Type.String()),
        appId: Type.Optional(Type.String()),
        commentId: Type.Optional(Type.String()),
      }),
    ),
    thread: Type.Optional(
      Type.Object({
        spaceName: Type.Optional(Type.String()),
        threadId: Type.Optional(Type.String()),
        spaceId: Type.Optional(Type.String()),
        createdAt: Type.Optional(Type.String({ format: 'date-time' })),
        creator: Type.Optional(
          Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
        ),
        threadName: Type.Optional(Type.String()),
      }),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('RECORD'),
        Type.Literal('RECORD_COMMENT'),
        Type.Literal('SPACE'),
        Type.Literal('THREAD'),
        Type.Literal('THREAD_COMMENT'),
        Type.Literal('PEOPLE_COMMENT'),
        Type.Literal('MESSAGE_COMMENT'),
        Type.Literal('ATTACHMENT'),
      ]),
    ),
    url: Type.Optional(Type.String()),
    space: Type.Optional(
      Type.Object({
        spaceName: Type.Optional(Type.String()),
        spaceId: Type.Optional(Type.String()),
        createdAt: Type.Optional(Type.String({ format: 'date-time' })),
        creator: Type.Optional(
          Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
        ),
      }),
    ),
  },
  { ref: 'SearchPostHit' },
)

export type SearchPostHit = Static<typeof SearchPostHitSchema>

export const SearchPostQueryFormSchema = Type.Object(
  {
    keywords: Type.Array(Type.String(), {
      description:
        'An array of keywords.\nSpecify between 1 and 20 keywords.\nEach keyword must be between 1 and 50 characters.\nThe maximum limit is 20 keywords across the entire `query`. The request will fail if this limit is exceeded.',
    }),
    operator: Type.Union([Type.Literal('AND'), Type.Literal('OR'), Type.Literal('NOT')], {
      description:
        'How the search condition is evaluated.\nSpecify one of the following values:\n- `AND`: Returns data that contains all keywords.\n- `OR`: Returns data that contains any of the keywords.\n- `NOT`: Returns data that does not contain the keywords.\nThe search result will be empty if `query` contains no conditions that use `AND` or `OR`.',
    }),
  },
  { ref: 'SearchPostQueryForm' },
)

export type SearchPostQueryForm = Static<typeof SearchPostQueryFormSchema>

export const SearchPostScopeFormSchema = Type.Object(
  {
    codes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The log in names of users.\nThe maximum limit is 20 log in names.\nIf `scopes[].scope` is `PEOPLE` or `MESSAGE`, specify the log in names of People owners or Message partners. This limits the search scope to those People or Messages. If ignored, all People or all Messages are searched.\nThis parameter cannot be specified if `scopes[].scope` is `APP` or `SPACE`.',
      }),
    ),
    scope: Type.Union(
      [Type.Literal('SPACE'), Type.Literal('APP'), Type.Literal('PEOPLE'), Type.Literal('MESSAGE')],
      {
        description:
          'The type of search scope.\nSpecify one of the following values:\n- `APP`: Apps\n- `SPACE`: Spaces\n- `PEOPLE`: People\n- `MESSAGE`: Messages\nRequired if `scopes` is specified.',
      },
    ),
    ids: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The App IDs or Space IDs.\nThe maximum limit is 20 IDs.\nIf `scopes[].scope` is `APP` or `SPACE`, specify App IDs or Space IDs to limit the search scope to those Apps or Spaces. If ignored, all Apps or all Spaces are searched.\nThis parameter cannot be specified if `scopes[].scope` is `PEOPLE` or `MESSAGE`.',
      }),
    ),
  },
  { ref: 'SearchPostScopeForm' },
)

export type SearchPostScopeForm = Static<typeof SearchPostScopeFormSchema>

export const SpaceGetAttachedAppSchema = Type.Object(
  {
    threadId: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    creator: Type.Optional(
      Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
    ),
    code: Type.Optional(Type.String()),
    modifiedAt: Type.Optional(Type.String({ format: 'date-time' })),
    appId: Type.Optional(Type.String()),
    modifier: Type.Optional(
      Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
    ),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
  },
  { ref: 'SpaceGetAttachedApp' },
)

export type SpaceGetAttachedApp = Static<typeof SpaceGetAttachedAppSchema>

export const SpaceMembersGetGroupBeanSchema = Type.Object(
  {
    isAdmin: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({ code: Type.Optional(Type.String()), type: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'SpaceMembersGetGroupBean' },
)

export type SpaceMembersGetGroupBean = Static<typeof SpaceMembersGetGroupBeanSchema>

export const SpaceMembersGetOrganizationBeanSchema = Type.Object(
  {
    isAdmin: Type.Optional(Type.Boolean()),
    includeSubs: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({ code: Type.Optional(Type.String()), type: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'SpaceMembersGetOrganizationBean' },
)

export type SpaceMembersGetOrganizationBean = Static<typeof SpaceMembersGetOrganizationBeanSchema>

export const SpaceMembersGetUserBeanSchema = Type.Object(
  {
    isImplicit: Type.Optional(Type.Boolean()),
    isAdmin: Type.Optional(Type.Boolean()),
    entity: Type.Optional(
      Type.Object({ code: Type.Optional(Type.String()), type: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'SpaceMembersGetUserBean' },
)

export type SpaceMembersGetUserBean = Static<typeof SpaceMembersGetUserBeanSchema>

export const SpaceMembersPutMemberFormSchema = Type.Object(
  {
    isAdmin: Type.Optional(
      Type.Boolean({
        description:
          'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is false.',
      }),
    ),
    includeSubs: Type.Optional(
      Type.Boolean({
        description:
          'The "Include Affiliated Departments" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is false.',
      }),
    ),
    entity: Type.Object(
      {
        code: Type.String({ description: 'The code of the entity.' }),
        type: Type.Union(
          [Type.Literal('USER'), Type.Literal('GROUP'), Type.Literal('ORGANIZATION')],
          {
            description:
              'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
          },
        ),
      },
      {
        description:
          'The entity information of the Space member.\nGuest users cannot be specified.',
      },
    ),
  },
  { ref: 'SpaceMembersPutMemberForm' },
)

export type SpaceMembersPutMemberForm = Static<typeof SpaceMembersPutMemberFormSchema>

export const SpacesStatisticsGetSpaceFormSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    creator: Type.Optional(
      Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
    ),
    isGuest: Type.Optional(Type.Boolean()),
    modifiedAt: Type.Optional(Type.String({ format: 'date-time' })),
    memberCount: Type.Optional(Type.Integer()),
    modifier: Type.Optional(
      Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
    ),
    name: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    isPrivate: Type.Optional(Type.Boolean()),
    administratorCount: Type.Optional(Type.Integer()),
  },
  { ref: 'SpacesStatisticsGetSpaceForm' },
)

export type SpacesStatisticsGetSpaceForm = Static<typeof SpacesStatisticsGetSpaceFormSchema>

export const SpaceThreadCommentPostFileFormSchema = Type.Object(
  {
    width: Type.Optional(
      Type.String({
        description:
          'A width can be specified if the attachment file is an image.\nThe minimum is 100, and the maximum is 750.\nIf this parameter is ignored, the original width will be set (this width is the same size as the size when "Original" is chosen when adding an image to a thread via GUI). This parameter is ignored if the file is not an image.',
      }),
    ),
    fileKey: Type.String({
      description:
        'The fileKey of the attachment file.\nfileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.',
    }),
  },
  { ref: 'SpaceThreadCommentPostFileForm' },
)

export type SpaceThreadCommentPostFileForm = Static<typeof SpaceThreadCommentPostFileFormSchema>

export const SpaceThreadCommentPostMentionFormSchema = Type.Object(
  {
    code: Type.String({
      description:
        'The code of the user, group or department that will be mentioned.\nThe maximum number of mentions is 10.\nThe mentioned users will be placed in front of the comment text in the output.',
    }),
    type: Type.Union([Type.Literal('USER'), Type.Literal('ORGANIZATION'), Type.Literal('GROUP')], {
      description:
        'The entity type of the mentioned target.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department',
    }),
  },
  { ref: 'SpaceThreadCommentPostMentionForm' },
)

export type SpaceThreadCommentPostMentionForm = Static<
  typeof SpaceThreadCommentPostMentionFormSchema
>

export const TemplateSpacePostMemberFormSchema = Type.Object(
  {
    isAdmin: Type.Optional(
      Type.Boolean({
        description:
          'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is `false`.',
      }),
    ),
    includeSubs: Type.Optional(
      Type.Boolean({
        description:
          'The "**Include Affiliated Departments**" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is `false`.',
      }),
    ),
    entity: Type.Object(
      {
        code: Type.String({ description: 'The code of the entity.' }),
        type: Type.Union(
          [Type.Literal('USER'), Type.Literal('GROUP'), Type.Literal('ORGANIZATION')],
          {
            description:
              'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
          },
        ),
      },
      {
        description:
          'The entity information of the Space member.\nGuest users cannot be specified.',
      },
    ),
  },
  { ref: 'TemplateSpacePostMemberForm' },
)

export type TemplateSpacePostMemberForm = Static<typeof TemplateSpacePostMemberFormSchema>

export const ApiTokenSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'X-Cybozu-API-Token',
  description:
    'API token authentication (recommended). Specify a token generated in the app settings in the X-Cybozu-API-Token header. To target multiple apps, list tokens separated by commas. Because tokens are scoped per app, some APIs such as user/organization/group management (User API) and space administration require password authentication.',
}
export const PasswordAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'X-Cybozu-Authorization',
  description:
    'Password authentication. Specify the Base64-encoded value of `login-name:password` in the X-Cybozu-Authorization header. Use it for APIs that cannot be executed with an API token (User API, space administration, etc.). Intended for server-side use; do not enter credentials into a shared or public Try console.',
}
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description:
    'OAuth2 authentication (authorization code flow). Used when a user delegates permissions to a third-party app. Requires prior OAuth client registration (client ID/secret); the required scopes are specified per operation in `security`. Use exactly one method; it is not combined with token/password authentication.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://{subdomain}.cybozu.com/oauth2/authorization',
      tokenUrl: 'https://{subdomain}.cybozu.com/oauth2/token',
      scopes: {
        'k:app_record:read': 'Read records.',
        'k:app_record:write': 'Add, update, and delete records.',
        'k:app_settings:read': 'Read app settings.',
        'k:app_settings:write': 'Change app settings.',
        'k:file:read': 'Download files.',
        'k:file:write': 'Upload files.',
      },
    },
  },
}

export const ErrorResponse = {
  description:
    'Error response. When a request fails, an HTTP status code other than 2xx is returned together with an error object containing id / code / message.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(KintoneErrorSchema)),
      example: { id: '1505999166-897850006', code: 'CB_IJ01', message: 'Invalid JSON string.' },
    },
  },
}
