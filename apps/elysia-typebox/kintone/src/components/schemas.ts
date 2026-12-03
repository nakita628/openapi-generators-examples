import { t } from 'elysia'

export const AppAclGetRightSchema = t.Object({
  recordImportable: t.Optional(t.Boolean()),
  appEditable: t.Optional(t.Boolean()),
  recordExportable: t.Optional(t.Boolean()),
  recordAddable: t.Optional(t.Boolean()),
  recordViewable: t.Optional(t.Boolean()),
  recordEditable: t.Optional(t.Boolean()),
  includeSubs: t.Optional(t.Boolean()),
  recordDeletable: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.Union([t.String(), t.Null()])),
      type: t.Optional(
        t.UnionEnum(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR'], { default: undefined }),
      ),
    }),
  ),
})

export const AppAclPutRightSchema = t.Object({
  recordImportable: t.Optional(
    t.Boolean({
      description:
        'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
    }),
  ),
  appEditable: t.Optional(
    t.Boolean({
      description:
        "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
    }),
  ),
  recordExportable: t.Optional(
    t.Boolean({
      description:
        'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
    }),
  ),
  recordAddable: t.Optional(
    t.Boolean({
      description:
        'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
    }),
  ),
  recordViewable: t.Optional(
    t.Boolean({
      description:
        'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
    }),
  ),
  recordEditable: t.Optional(
    t.Boolean({
      description:
        'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
    }),
  ),
  recordDeletable: t.Optional(
    t.Boolean({
      description:
        'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
    }),
  ),
  includeSubs: t.Optional(
    t.Boolean({
      description:
        'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
    }),
  ),
  entity: t.Object(
    {
      code: t.Optional(
        t.String({
          description:
            'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
        }),
      ),
      type: t.UnionEnum(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR'], {
        description:
          'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
        default: undefined,
      }),
    },
    { description: 'An object containing data of the entity the permission is granted to.' },
  ),
})

export const AppActionsGetUrlMappingSchema = t.Object({
  destField: t.Optional(t.String()),
  srcType: t.Optional(t.Literal('RECORD_URL')),
})

export const AppActionsGetFieldMappingSchema = t.Object({
  destField: t.Optional(t.String()),
  srcType: t.Optional(t.Literal('FIELD')),
  srcField: t.Optional(t.String()),
})

export const AppActionsGetEntitySchema = t.Object({
  code: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION'], { default: undefined })),
})

export const AppActionsGetActionSchema = t.Object({
  mappings: t.Optional(
    t.Array(t.Union([AppActionsGetUrlMappingSchema, AppActionsGetFieldMappingSchema])),
  ),
  entities: t.Optional(t.Array(AppActionsGetEntitySchema)),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  filterCond: t.Optional(t.String()),
  destApp: t.Optional(
    t.Object({
      app: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      code: t.Optional(t.String()),
    }),
  ),
})

export const AppCustomizeGetFileContentFormSchema = t.Object({
  file: t.Object({
    size: t.Optional(t.String()),
    name: t.Optional(t.String()),
    fileKey: t.String(),
    contentType: t.Optional(t.String()),
  }),
  type: t.UnionEnum(['URL', 'FILE'], { default: undefined }),
})

export const AppCustomizeGetUrlContentFormSchema = t.Object({
  type: t.UnionEnum(['URL', 'FILE'], { default: undefined }),
  url: t.String(),
})

export const AppFormFieldsGetCalcFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  unit: t.Optional(t.String({ maxLength: 128 })),
  expression: t.Optional(t.String()),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  format: t.Optional(
    t.UnionEnum(
      ['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'],
      { default: undefined },
    ),
  ),
  unitPosition: t.Optional(t.UnionEnum(['BEFORE', 'AFTER'], { default: undefined })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  displayScale: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  hideExpression: t.Optional(t.Boolean({ format: 'boolean' })),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetCategoryFieldFormSchema = t.Object({
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  enabled: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetDateFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  unique: t.Optional(t.Boolean({ format: 'boolean' })),
  defaultNowValue: t.Optional(t.Boolean({ format: 'boolean' })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetDatetimeFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  unique: t.Optional(t.Boolean({ format: 'boolean' })),
  defaultNowValue: t.Optional(t.Boolean({ format: 'boolean' })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetDecimalFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  maxValue: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  defaultValue: t.Optional(t.String({ maxLength: 1000 })),
  unitPosition: t.Optional(t.UnionEnum(['BEFORE', 'AFTER'], { default: undefined })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
  minValue: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  unit: t.Optional(t.String({ maxLength: 128 })),
  unique: t.Optional(t.Boolean({ format: 'boolean' })),
  displayScale: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  digit: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetEditorFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetEntityFormSchema = t.Object({
  code: t.String(),
  type: t.UnionEnum(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION'], { default: undefined }),
})

export const AppFormFieldsGetFieldMappingFormSchema = t.Object({
  relatedField: t.Optional(t.String()),
  field: t.Optional(t.String()),
})

export const AppFormFieldsGetFileFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  thumbnailSize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetGroupFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  openGroup: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetGroupSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  entities: t.Optional(t.Array(AppFormFieldsGetEntityFormSchema)),
  defaultValue: t.Optional(t.Array(AppFormFieldsGetEntityFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetLinkFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  protocol: t.Optional(t.UnionEnum(['WEB', 'CALL', 'MAIL'], { default: undefined })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  minLength: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  unique: t.Optional(t.Boolean({ format: 'boolean' })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  maxLength: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetLookupFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  lookup: t.Optional(
    t.Union([
      t.Object({
        lookupPickerFields: t.Optional(t.Array(t.String())),
        relatedKeyField: t.Optional(t.String()),
        relatedApp: t.Optional(
          t.Object({
            app: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
            code: t.Optional(t.String()),
          }),
        ),
        fieldMappings: t.Optional(t.Array(AppFormFieldsGetFieldMappingFormSchema)),
        sort: t.Optional(t.String()),
        filterCond: t.Optional(t.String()),
      }),
      t.Null(),
    ]),
  ),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetModifiedAtFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormFieldsGetModifierFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormFieldsGetOptionFormSchema = t.Object({
  index: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
})

export const AppFormFieldsGetMultipleCheckFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.Array(t.String())),
  options: t.Optional(t.Record(t.String(), AppFormFieldsGetOptionFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  align: t.Optional(t.UnionEnum(['HORIZONTAL', 'VERTICAL'], { default: undefined })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetMultipleLineTextFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetMultipleSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.Array(t.String())),
  options: t.Optional(t.Record(t.String(), AppFormFieldsGetOptionFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetOrganizationSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  entities: t.Optional(t.Array(AppFormFieldsGetEntityFormSchema)),
  defaultValue: t.Optional(t.Array(AppFormFieldsGetEntityFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetRecordIdFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormFieldsGetReferenceTableFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  referenceTable: t.Optional(
    t.Union([
      t.Object({
        condition: t.Optional(
          t.Object({ relatedField: t.Optional(t.String()), field: t.Optional(t.String()) }),
        ),
        size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        relatedApp: t.Optional(
          t.Object({
            app: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
            code: t.Optional(t.String()),
          }),
        ),
        sort: t.Optional(t.String()),
        filterCond: t.Optional(t.String()),
        displayFields: t.Optional(t.Array(t.String())),
      }),
      t.Null(),
    ]),
  ),
})

export const AppFormFieldsGetSingleCheckFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  options: t.Optional(t.Record(t.String(), AppFormFieldsGetOptionFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  align: t.Optional(t.UnionEnum(['HORIZONTAL', 'VERTICAL'], { default: undefined })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetSingleLineTextFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  expression: t.Optional(t.String()),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  minLength: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  unique: t.Optional(t.Boolean({ format: 'boolean' })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  maxLength: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  hideExpression: t.Optional(t.Boolean({ format: 'boolean' })),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetSingleSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String({ maxLength: 128 })),
  options: t.Optional(t.Record(t.String(), AppFormFieldsGetOptionFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetStatusAssigneeFieldFormSchema = t.Object({
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  enabled: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetStatusFieldFormSchema = t.Object({
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  enabled: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetTimeFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  defaultNowValue: t.Optional(t.Boolean({ format: 'boolean' })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetUserSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  entities: t.Optional(t.Array(AppFormFieldsGetEntityFormSchema)),
  defaultValue: t.Optional(t.Array(AppFormFieldsGetEntityFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const AppFormFieldsGetTableFormSchema = t.Recursive((Self) =>
  t.Object({
    noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
    code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    fields: t.Optional(
      t.Record(
        t.String(),
        t.Union([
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
          Self,
          AppFormFieldsGetTimeFieldFormSchema,
          AppFormFieldsGetUserSelectFieldFormSchema,
        ]),
      ),
    ),
    type: t.UnionEnum(
      [
        'CALC',
        'CATEGORY',
        'CHECK_BOX',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'DROP_DOWN',
        'FILE',
        'GROUP',
        'GROUP_SELECT',
        'LINK',
        'MODIFIER',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'NUMBER',
        'ORGANIZATION_SELECT',
        'RADIO_BUTTON',
        'RECORD_NUMBER',
        'REFERENCE_TABLE',
        'RICH_TEXT',
        'SINGLE_LINE_TEXT',
        'STATUS',
        'STATUS_ASSIGNEE',
        'SUBTABLE',
        'TIME',
        'UPDATED_TIME',
        'USER_SELECT',
      ],
      { default: undefined },
    ),
  }),
)

export const AppFormLayoutGetCalcFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetCreatedAtFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetCreatorFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetDateFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetDatetimeFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetDecimalFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetEditorFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({
      innerHeight: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetFileFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetLabelFieldSchema = t.Object({
  elementId: t.Optional(t.String({ maxLength: 64 })),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  label: t.Optional(t.String()),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetSingleLineTextFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetMultipleLineTextFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({
      innerHeight: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetMultipleCheckFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetSingleCheckFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetSingleSelectFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetMultipleSelectFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetTimeFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetUserSelectFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetLinkFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetLookupFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetReferenceTableFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetSpacerFieldSchema = t.Object({
  elementId: t.Optional(t.String({ maxLength: 64 })),
  size: t.Optional(
    t.Object({
      width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      height: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetHrFieldSchema = t.Object({
  elementId: t.Optional(t.String({ maxLength: 64 })),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetRecordIdFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetModifierFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetModifiedAtFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const AppFormLayoutGetRowSchema = t.Object({
  fields: t.Array(
    t.Union([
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
  type: t.UnionEnum(['ROW', 'SUBTABLE', 'GROUP'], { default: undefined }),
})

export const AppFormLayoutGetGroupRowSchema = t.Object({
  layout: t.Optional(t.Array(AppFormLayoutGetRowSchema)),
  code: t.String({ maxLength: 128 }),
  type: t.UnionEnum(['ROW', 'SUBTABLE', 'GROUP'], { default: undefined }),
})

export const AppFormLayoutGetSubtableRowSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  fields: t.Array(
    t.Union([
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
  type: t.UnionEnum(['ROW', 'SUBTABLE', 'GROUP'], { default: undefined }),
})

export const AppNotificationsGeneralGetNotificationSchema = t.Object({
  recordEdited: t.Optional(t.Boolean()),
  recordAdded: t.Optional(t.Boolean()),
  statusChanged: t.Optional(t.Boolean()),
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.String()),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], { default: undefined }),
      ),
    }),
  ),
  fileImported: t.Optional(t.Boolean()),
  commentAdded: t.Optional(t.Boolean()),
})

export const AppNotificationsPerRecordGetTargetSchema = t.Object({
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.String()),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], { default: undefined }),
      ),
    }),
  ),
})

export const AppNotificationsPerRecordGetNotificationSchema = t.Object({
  filterCond: t.Optional(t.String()),
  title: t.Optional(t.String()),
  targets: t.Optional(t.Array(AppNotificationsPerRecordGetTargetSchema)),
})

export const AppNotificationsReminderGetTimingRelativeSchema = t.Object({
  hoursLater: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  code: t.Optional(t.String()),
  daysLater: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const AppNotificationsReminderGetTimingAbsoluteSchema = t.Object({
  code: t.Optional(t.String()),
  time: t.Optional(t.String()),
  daysLater: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const AppNotificationsReminderGetTargetSchema = t.Object({
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.String()),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], { default: undefined }),
      ),
    }),
  ),
})

export const AppNotificationsReminderGetNotificationSchema = t.Object({
  timing: t.Optional(
    t.Union([
      AppNotificationsReminderGetTimingRelativeSchema,
      AppNotificationsReminderGetTimingAbsoluteSchema,
    ]),
  ),
  filterCond: t.Optional(t.String()),
  title: t.Optional(t.String()),
  targets: t.Optional(t.Array(AppNotificationsReminderGetTargetSchema)),
})

export const AppPluginsGetPluginFormSchema = t.Object({
  name: t.Optional(t.String()),
  id: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
})

export const AppReportsGetFieldAggregationSchema = t.Object({
  code: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['SUM', 'AVERAGE', 'MAX', 'MIN'], { default: undefined })),
})

export const AppReportsGetGroupSchema = t.Object({ code: t.Optional(t.String()) })

export const AppReportsGetGroupDateSchema = t.Object({
  code: t.Optional(t.String()),
  per: t.Optional(t.UnionEnum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY'], { default: undefined })),
})

export const AppReportsGetGroupDateTimeSchema = t.Object({
  code: t.Optional(t.String()),
  per: t.Optional(
    t.UnionEnum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE'], {
      default: undefined,
    }),
  ),
})

export const AppReportsGetGroupTimeSchema = t.Object({
  code: t.Optional(t.String()),
  per: t.Optional(t.UnionEnum(['HOUR', 'MINUTE'], { default: undefined })),
})

export const AppReportsGetPeriodDaySchema = t.Object({
  time: t.Optional(t.String()),
  every: t.Optional(t.Literal('DAY')),
})

export const AppReportsGetPeriodHourSchema = t.Object({
  every: t.Optional(t.Literal('HOUR')),
  minute: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const AppReportsGetPeriodMonthSchema = t.Object({
  dayOfMonth: t.Optional(t.String()),
  time: t.Optional(t.String()),
  every: t.Optional(t.Literal('MONTH')),
})

export const AppReportsGetPeriodQuarterSchema = t.Object({
  dayOfMonth: t.Optional(t.String()),
  pattern: t.Optional(
    t.UnionEnum(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC'], { default: undefined }),
  ),
  time: t.Optional(t.String()),
  every: t.Optional(t.Literal('QUARTER')),
})

export const AppReportsGetPeriodWeekSchema = t.Object({
  dayOfWeek: t.Optional(
    t.UnionEnum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'], {
      default: undefined,
    }),
  ),
  time: t.Optional(t.String()),
  every: t.Optional(t.Literal('WEEK')),
})

export const AppReportsGetPeriodYearSchema = t.Object({
  month: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  dayOfMonth: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  time: t.Optional(t.String()),
  every: t.Optional(t.Literal('YEAR')),
})

export const AppReportsGetRecordAggregationSchema = t.Object({
  type: t.Optional(t.Literal('COUNT')),
})

export const AppReportsGetSortSchema = t.Object({
  by: t.Optional(t.UnionEnum(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3'], { default: undefined })),
  order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
})

export const AppReportsGetReportSchema = t.Object({
  periodicReport: t.Optional(
    t.Union([
      t.Object({
        period: t.Optional(
          t.Union([
            AppReportsGetPeriodYearSchema,
            AppReportsGetPeriodQuarterSchema,
            AppReportsGetPeriodMonthSchema,
            AppReportsGetPeriodWeekSchema,
            AppReportsGetPeriodDaySchema,
            AppReportsGetPeriodHourSchema,
          ]),
        ),
        active: t.Optional(t.Boolean()),
      }),
      t.Null(),
    ]),
  ),
  chartType: t.Optional(
    t.UnionEnum(
      ['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'],
      { default: undefined },
    ),
  ),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  groups: t.Optional(
    t.Array(
      t.Union([
        AppReportsGetGroupSchema,
        AppReportsGetGroupDateTimeSchema,
        AppReportsGetGroupDateSchema,
        AppReportsGetGroupTimeSchema,
      ]),
    ),
  ),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  filterCond: t.Optional(t.String()),
  aggregations: t.Optional(
    t.Array(t.Union([AppReportsGetRecordAggregationSchema, AppReportsGetFieldAggregationSchema])),
  ),
  sorts: t.Optional(t.Array(AppReportsGetSortSchema)),
})

export const AppReportsGetReportWithChartModeSchema = t.Object({
  periodicReport: t.Optional(
    t.Union([
      t.Object({
        period: t.Optional(
          t.Union([
            AppReportsGetPeriodYearSchema,
            AppReportsGetPeriodQuarterSchema,
            AppReportsGetPeriodMonthSchema,
            AppReportsGetPeriodWeekSchema,
            AppReportsGetPeriodDaySchema,
            AppReportsGetPeriodHourSchema,
          ]),
        ),
        active: t.Optional(t.Boolean()),
      }),
      t.Null(),
    ]),
  ),
  chartType: t.Optional(
    t.UnionEnum(
      ['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'],
      { default: undefined },
    ),
  ),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  groups: t.Optional(
    t.Array(
      t.Union([
        AppReportsGetGroupSchema,
        AppReportsGetGroupDateTimeSchema,
        AppReportsGetGroupDateSchema,
        AppReportsGetGroupTimeSchema,
      ]),
    ),
  ),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  chartMode: t.Optional(t.UnionEnum(['NORMAL', 'STACKED', 'PERCENTAGE'], { default: undefined })),
  filterCond: t.Optional(t.String()),
  aggregations: t.Optional(
    t.Array(t.Union([AppReportsGetRecordAggregationSchema, AppReportsGetFieldAggregationSchema])),
  ),
  sorts: t.Optional(t.Array(AppReportsGetSortSchema)),
})

export const AppSettingsGetIconFileFormSchema = t.Object({
  file: t.Object({
    size: t.Optional(t.String()),
    name: t.Optional(t.String()),
    fileKey: t.String(),
    contentType: t.Optional(t.String()),
  }),
  type: t.UnionEnum(['FILE', 'PRESET'], { default: undefined }),
})

export const AppSettingsGetIconPresetFormSchema = t.Object({
  type: t.UnionEnum(['FILE', 'PRESET'], { default: undefined }),
  key: t.UnionEnum(
    [
      'APP1',
      'APP2',
      'APP3',
      'APP4',
      'APP5',
      'APP6',
      'APP7',
      'APP8',
      'APP9',
      'APP10',
      'APP11',
      'APP12',
      'APP13',
      'APP14',
      'APP15',
      'APP16',
      'APP17',
      'APP18',
      'APP19',
      'APP20',
      'APP21',
      'APP22',
      'APP23',
      'APP24',
      'APP25',
      'APP26',
      'APP27',
      'APP28',
      'APP29',
      'APP30',
      'APP31',
      'APP32',
      'APP33',
      'APP34',
      'APP35',
      'APP36',
      'APP37',
      'APP38',
      'APP39',
      'APP40',
      'APP41',
      'APP42',
      'APP43',
      'APP44',
      'APP45',
      'APP46',
      'APP47',
      'APP48',
      'APP49',
      'APP50',
      'APP51',
      'APP52',
      'APP53',
      'APP54',
      'APP55',
      'APP56',
      'APP57',
      'APP58',
      'APP59',
      'APP60',
      'APP61',
      'APP62',
      'APP63',
      'APP64',
      'APP65',
      'APP66',
      'APP67',
      'APP68',
      'APP69',
      'APP70',
      'APP71',
      'APP72',
      'APP73',
      'APP74',
      'APP75',
      'APP76',
      'APP77',
      'APP78',
      'APP79',
      'APP80',
      'APP81',
      'APP82',
      'APP83',
      'APP84',
      'APP85',
      'APP86',
      'APP87',
      'APP88',
      'APP89',
      'APP90',
    ],
    { default: undefined },
  ),
})

export const AppSettingsGetNumberPrecisionSchema = t.Object({
  roundingMode: t.Optional(t.UnionEnum(['HALF_EVEN', 'UP', 'DOWN'], { default: undefined })),
  decimalPlaces: t.Optional(t.String()),
  digits: t.Optional(t.String()),
})

export const AppSettingsGetTitleFieldSchema = t.Object({
  code: t.Optional(t.String()),
  selectionMode: t.UnionEnum(['AUTO', 'MANUAL'], { default: undefined }),
})

export const AppsGetAppWithSpaceIdFormSchema = t.Object({
  threadId: t.Optional(t.Union([t.String(), t.Null()])),
  spaceId: t.Optional(t.Union([t.String(), t.Null()])),
  createdAt: t.Optional(t.Date()),
  creator: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
  code: t.Optional(t.String()),
  modifiedAt: t.Optional(t.Date()),
  appId: t.Optional(t.String()),
  modifier: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
})

export const AppsStatisticsGetAppFormSchema = t.Object({
  fieldCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  creator: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
  customized: t.Optional(t.Boolean()),
  modifiedAt: t.Optional(t.Date()),
  recordCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  modifier: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
  apiTokenCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  space: t.Optional(
    t.Object({
      name: t.Optional(t.String()),
      id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    }),
  ),
  recordUpdatedAt: t.Optional(t.Date()),
  createdAt: t.Optional(t.Date()),
  webhookCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  dailyRequestCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  appGroup: t.Optional(t.String()),
  storageUsage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: t.Optional(
    t.UnionEnum(['NOT_ACTIVATED', 'ACTIVATED', 'CHANGED'], { default: undefined }),
  ),
})

export const AppStatusGetExecutableUserEntityFormSchema = t.Object({
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.String()),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], { default: undefined }),
      ),
    }),
  ),
})

export const AppStatusGetActionFormSchema = t.Object({
  name: t.Optional(t.String()),
  executableUser: t.Optional(
    t.Object({ entities: t.Optional(t.Array(AppStatusGetExecutableUserEntityFormSchema)) }),
  ),
  from: t.Optional(t.String()),
  to: t.Optional(t.String()),
  filterCond: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const AppStatusGetAssigneeEntityFormSchema = t.Object({
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.Union([t.String(), t.Null()])),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY', 'CREATOR', 'CUSTOM_FIELD'], {
          default: undefined,
        }),
      ),
    }),
  ),
})

export const AppStatusGetStateFormSchema = t.Object({
  instructions: t.Optional(t.String()),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  assignee: t.Optional(
    t.Object({
      entities: t.Optional(t.Array(AppStatusGetAssigneeEntityFormSchema)),
      type: t.Optional(t.UnionEnum(['ONE', 'ALL', 'ANY'], { default: undefined })),
    }),
  ),
})

export const AppViewsGetBuiltinCalendarViewOutputFormSchema = t.Object({
  date: t.Optional(t.String()),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sort: t.Optional(t.String()),
  title: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['LIST', 'CALENDAR', 'CUSTOM'], { default: undefined })),
  filterCond: t.Optional(t.String()),
  builtinType: t.Optional(t.Literal('ASSIGNEE')),
})

export const AppViewsGetBuiltinListViewOutputFormSchema = t.Object({
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sort: t.Optional(t.String()),
  fields: t.Optional(t.Array(t.String())),
  type: t.Optional(t.UnionEnum(['LIST', 'CALENDAR', 'CUSTOM'], { default: undefined })),
  filterCond: t.Optional(t.String()),
  builtinType: t.Optional(t.Literal('ASSIGNEE')),
})

export const AppViewsGetCalendarViewOutputFormSchema = t.Object({
  date: t.Optional(t.String()),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sort: t.Optional(t.String()),
  title: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['LIST', 'CALENDAR', 'CUSTOM'], { default: undefined })),
  filterCond: t.Optional(t.String()),
})

export const AppViewsGetCustomViewOutputFormSchema = t.Object({
  pager: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  html: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sort: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['LIST', 'CALENDAR', 'CUSTOM'], { default: undefined })),
  filterCond: t.Optional(t.String()),
  device: t.Optional(t.UnionEnum(['DESKTOP', 'ANY'], { default: undefined })),
})

export const AppViewsGetListViewOutputFormSchema = t.Object({
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sort: t.Optional(t.String()),
  fields: t.Optional(t.Array(t.String())),
  type: t.Optional(t.UnionEnum(['LIST', 'CALENDAR', 'CUSTOM'], { default: undefined })),
  filterCond: t.Optional(t.String()),
})

export const BulkRequestPostRecordAssigneesPutFormSchema = t.Object({
  app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  assignees: t.Array(t.String()),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  revision: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const BulkRequestPostRecordAssigneesPutOutputFormSchema = t.Object({
  revision: t.Optional(t.String()),
})

export const BulkRequestPostRecordBeanSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  revision: t.Optional(t.String()),
})

export const BulkRequestPostUpdateKeySchema = t.Object({
  field: t.String(),
  value: t.String({ maxLength: 64 }),
})

export const SingleFileSimpleValueSchema = t.Object({
  size: t.Optional(t.String()),
  name: t.Optional(t.String()),
  fileKey: t.String(),
  contentType: t.Optional(t.String()),
})

export const GroupEntitySimpleValueSchema = t.Object({
  code: t.String(),
  name: t.Optional(t.String()),
})

export const OrganizationEntitySimpleValueSchema = t.Object({
  code: t.String(),
  name: t.Optional(t.String()),
})

export const UserEntitySimpleValueSchema = t.Object({
  code: t.String(),
  name: t.Optional(t.String()),
})

export const RecordWritableObjectSchema = t.Recursive((Self) =>
  t.Union(
    [
      t.Object(
        { type: t.Optional(t.Literal('CHECK_BOX')), value: t.Array(t.String()) },
        { description: 'Check box' },
      ),
      t.Object(
        { type: t.Optional(t.Literal('DATE')), value: t.Optional(t.Union([t.Date(), t.Null()])) },
        { description: 'Date' },
      ),
      t.Object(
        {
          type: t.Optional(t.Literal('DATETIME')),
          value: t.Optional(t.Union([t.Date(), t.Null()])),
        },
        { description: 'Date and time' },
      ),
      t.Object(
        { type: t.Optional(t.Literal('NUMBER')), value: t.Optional(t.String()) },
        { description: 'Number' },
      ),
      t.Object(
        { type: t.Optional(t.Literal('RICH_TEXT')), value: t.Optional(t.String()) },
        { description: 'Rich text' },
      ),
      t.Object(
        { type: t.Optional(t.Literal('FILE')), value: t.Array(SingleFileSimpleValueSchema) },
        { description: 'Attachment' },
      ),
      t.Object(
        {
          type: t.Optional(t.Literal('GROUP_SELECT')),
          value: t.Array(GroupEntitySimpleValueSchema),
        },
        { description: 'Group Selection' },
      ),
      t.Object(
        { type: t.Optional(t.Literal('LINK')), value: t.Optional(t.String()) },
        { description: 'Link' },
      ),
      t.Object(
        { type: t.Optional(t.Literal('MULTI_LINE_TEXT')), value: t.Optional(t.String()) },
        { description: 'Text area' },
      ),
      t.Object(
        { type: t.Optional(t.Literal('MULTI_SELECT')), value: t.Array(t.String()) },
        { description: 'Multi-choice' },
      ),
      t.Object(
        {
          type: t.Optional(t.Literal('ORGANIZATION_SELECT')),
          value: t.Array(OrganizationEntitySimpleValueSchema),
        },
        { description: 'Department Selection' },
      ),
      t.Object(
        { type: t.Optional(t.Literal('RADIO_BUTTON')), value: t.Optional(t.String()) },
        { description: 'Radio button' },
      ),
      t.Object(
        {
          type: t.Optional(t.Literal('SUBTABLE')),
          value: t.Optional(
            t.Array(
              t.Object(
                { id: t.Optional(t.String()), value: t.Optional(t.Record(t.String(), Self)) },
                {
                  description:
                    'One row of a table when writing a record.\n\nInclude the `id` of an existing row to keep that row; omit `id` to add a new row. Rows the request does not list are deleted.\n\n`value` is keyed by the field codes inside the table, and each cell follows the same `{"value": ...}` rule as a top-level field.',
                },
              ),
            ),
          ),
        },
        { description: 'Table' },
      ),
      t.Object(
        { type: t.Optional(t.Literal('SINGLE_LINE_TEXT')), value: t.Optional(t.String()) },
        { description: 'Text' },
      ),
      t.Object(
        {
          type: t.Optional(t.Literal('DROP_DOWN')),
          value: t.Optional(t.Union([t.String(), t.Null()])),
        },
        { description: 'Drop-down' },
      ),
      t.Object(
        { type: t.Optional(t.Literal('TIME')), value: t.Optional(t.Union([t.String(), t.Null()])) },
        { description: 'Time' },
      ),
      t.Object(
        { type: t.Optional(t.Literal('USER_SELECT')), value: t.Array(UserEntitySimpleValueSchema) },
        { description: 'User selection' },
      ),
    ],
    {
      description:
        'The value of a single field when writing a record.\n\n**Always an object with a `value` property, never a bare value.**\n\n```\ncorrect: { "fieldCode": { "value": "ABC" } }\nwrong:   { "fieldCode": "ABC" }\n```\n\nSending a bare value returns HTTP 400. `type` is optional; when omitted, the App\'s field settings are used.\n\nThe shape of `value` depends on the field type, which `GET /k/v1/app/form/fields.json` reports:\n\n| Field type | shape of `value` |\n|---|---|\n| Single-line text, Multi-line text, Rich text, Link, Number, Date, Time, Date and time, Drop-down, Radio button | string — numbers and dates are strings too, e.g. `"1200000"`, `"2026-08-31"` |\n| Check box, Multi-choice | array of strings, each matching one of the App\'s choices exactly |\n| User selection, Department selection, Group selection | array of `{ "code": "..." }` |\n| Attachment | array of `{ "fileKey": "..." }` — upload the file first to obtain a key |\n| Table | array of `{ "id": "...", "value": { "<fieldCode>": { "value": ... } } }` |\n\nTo clear a field, send an empty string for the text-like types, or an empty array for the array types.\n\n**A field code that does not exist in the App is silently ignored.** The request still returns HTTP 200 and a new revision, so a typo looks like success even though nothing changed. Copy the codes from `GET /k/v1/app/form/fields.json` exactly.\n\n**Table and Attachment fields are replaced, not merged.** When updating an existing record, every table row and every `fileKey` the request does not list is deleted. To change one cell of a table, send the whole table including the `id` of each row to keep. Fields left out of the request entirely are untouched.',
    },
  ),
)

export const SimpleRowWritableValueSchema = t.Object(
  {
    id: t.Optional(t.String()),
    value: t.Optional(t.Record(t.String(), RecordWritableObjectSchema)),
  },
  {
    description:
      'One row of a table when writing a record.\n\nInclude the `id` of an existing row to keep that row; omit `id` to add a new row. Rows the request does not list are deleted.\n\n`value` is keyed by the field codes inside the table, and each cell follows the same `{"value": ...}` rule as a top-level field.',
  },
)

export const BulkRequestPostRecordFormSchema = t.Object({
  updateKey: t.Optional(BulkRequestPostUpdateKeySchema),
  record: t.Optional(t.Record(t.String(), RecordWritableObjectSchema)),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  revision: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const BulkRequestPostRecordPostFormSchema = t.Object({
  app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  record: t.Record(t.String(), RecordWritableObjectSchema),
})

export const BulkRequestPostRecordPostOutputFormSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  revision: t.Optional(t.String()),
})

export const BulkRequestPostRecordPutFormSchema = t.Object({
  app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  updateKey: t.Optional(BulkRequestPostUpdateKeySchema),
  record: t.Optional(t.Record(t.String(), RecordWritableObjectSchema)),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  revision: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const BulkRequestPostRecordPutOutputFormSchema = t.Object({
  revision: t.Optional(t.String()),
})

export const BulkRequestPostRecordsDeleteFormSchema = t.Object({
  app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  revisions: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const BulkRequestPostRecordsDeleteOutputFormSchema = t.Unknown()

export const BulkRequestPostRecordsPostFormSchema = t.Object({
  app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  records: t.Array(t.Record(t.String(), RecordWritableObjectSchema)),
})

export const BulkRequestPostRecordsPostOutputFormSchema = t.Object({
  ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  revisions: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const BulkRequestPostRecordsPutFormSchema = t.Object({
  app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  records: t.Array(BulkRequestPostRecordFormSchema),
  upsert: t.Optional(t.Boolean()),
})

export const BulkRequestPostUpsertRecordBeanSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  operation: t.Optional(t.UnionEnum(['INSERT', 'UPDATE'], { default: undefined })),
  revision: t.Optional(t.String()),
})

export const BulkRequestPostRecordsPutOutputFormSchema = t.Object({
  records: t.Optional(
    t.Union([
      t.Array(BulkRequestPostRecordBeanSchema),
      t.Array(BulkRequestPostUpsertRecordBeanSchema),
    ]),
  ),
})

export const BulkRequestPostRecordsStatusPutFormRecordSchema = t.Object({
  action: t.String(),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  assignee: t.Optional(t.String()),
  revision: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const BulkRequestPostRecordsStatusPutFormSchema = t.Object({
  app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  records: t.Array(BulkRequestPostRecordsStatusPutFormRecordSchema),
})

export const BulkRequestPostRecordsStatusPutOutputFormRecordSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  revision: t.Optional(t.String()),
})

export const BulkRequestPostRecordsStatusPutOutputFormSchema = t.Object({
  records: t.Optional(t.Array(BulkRequestPostRecordsStatusPutOutputFormRecordSchema)),
})

export const BulkRequestPostRecordStatusPutFormSchema = t.Object({
  app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  action: t.String(),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  assignee: t.Optional(t.String()),
  revision: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const BulkRequestPostRecordStatusPutOutputFormSchema = t.Object({
  revision: t.Optional(t.String()),
})

export const BulkRequestPostRequestFormSchema = t.Object({
  method: t.String({ description: 'The API method for the request.' }),
  payload: t.Union(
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
  api: t.String({ description: 'The path of the API for the request.' }),
})

export const CalcSimpleValueSchema = t.Object(
  { type: t.Literal('CALC'), value: t.Optional(t.String()) },
  { example: { type: 'CALC', value: '777888999' }, description: 'Calculated' },
)

export const CategorySimpleValueSchema = t.Object(
  { type: t.Literal('CATEGORY'), value: t.Optional(t.Array(t.String())) },
  { example: { type: 'CATEGORY', value: ['category1', 'category2'] }, description: 'Categories' },
)

export const CheckBoxSimpleValueSchema = t.Object(
  { type: t.Literal('CHECK_BOX'), value: t.Array(t.String()) },
  { example: { type: 'CHECK_BOX', value: ['Choice 1', 'Choice 2'] }, description: 'Check box' },
)

export const CreatedTimeSimpleValueSchema = t.Object(
  { type: t.Literal('CREATED_TIME'), value: t.Date() },
  {
    example: { type: 'CREATED_TIME', value: '2015-01-22T15:07:00Z' },
    description: 'Created datetime',
  },
)

export const CreatorSimpleValueSchema = t.Object(
  { type: t.Literal('CREATOR'), value: UserEntitySimpleValueSchema },
  {
    example: { type: 'CREATOR', value: { code: 'john-d', name: 'John Doe' } },
    description: 'Created by',
  },
)

export const DateSimpleValueSchema = t.Object(
  { type: t.Literal('DATE'), value: t.Optional(t.Union([t.Date(), t.Null()])) },
  { example: { type: 'DATE', value: '2015-04-15' }, description: 'Date' },
)

export const DatetimeSimpleValueSchema = t.Object(
  { type: t.Literal('DATETIME'), value: t.Optional(t.Union([t.Date(), t.Null()])) },
  { example: { type: 'DATETIME', value: '2015-03-17T10:20:00Z' }, description: 'Date and time' },
)

export const DecimalSimpleValueSchema = t.Object(
  { type: t.Literal('NUMBER'), value: t.Optional(t.String()) },
  { example: { type: 'NUMBER', value: '777' }, description: 'Number' },
)

export const EditorSimpleValueSchema = t.Object(
  { type: t.Literal('RICH_TEXT'), value: t.Optional(t.String()) },
  { description: 'Rich text' },
)

export const FieldAclGetEntityRightSchema = t.Object({
  accessibility: t.Optional(t.UnionEnum(['WRITE', 'READ', 'NONE'], { default: undefined })),
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.String()),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], { default: undefined }),
      ),
    }),
  ),
})

export const FieldAclGetRightSchema = t.Object({
  code: t.Optional(t.String()),
  entities: t.Optional(t.Array(FieldAclGetEntityRightSchema)),
})

export const FieldAclPutFieldRightEntitySchema = t.Object({
  accessibility: t.UnionEnum(['WRITE', 'READ', 'NONE'], {
    description:
      'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
    default: undefined,
  }),
  includeSubs: t.Optional(
    t.Boolean({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    }),
  ),
  entity: t.Object(
    {
      code: t.Optional(
        t.String({
          description:
            "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
        }),
      ),
      type: t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], {
        description:
          'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
        default: undefined,
      }),
    },
    { description: 'An object containing data of the entity the permission is granted to.' },
  ),
})

export const FieldAclPutRightSchema = t.Object({
  code: t.String({ description: 'The field code of the field to set permissions around.' }),
  entities: t.Array(FieldAclPutFieldRightEntitySchema, {
    description:
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
  }),
})

export const FileSimpleValueSchema = t.Object(
  { type: t.Literal('FILE'), value: t.Array(SingleFileSimpleValueSchema) },
  {
    example: {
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
    description: 'Attachment',
  },
)

export const FormGetBultinPropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
})

export const FormGetCalcSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  unit: t.Optional(t.Union([t.String(), t.Null()])),
  expression: t.Optional(t.String()),
  code: t.Optional(t.String()),
  format: t.Optional(
    t.UnionEnum(
      ['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'],
      { default: undefined },
    ),
  ),
  unitPosition: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  displayScale: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  hideExpression: t.Optional(t.Boolean()),
  required: t.Optional(t.Boolean()),
})

export const FormGetDateSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  defaultExpression: t.Optional(t.Union([t.String(), t.Null()])),
  unique: t.Optional(t.Boolean()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const FormGetDatetimeSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  defaultExpression: t.Optional(t.Union([t.String(), t.Null()])),
  unique: t.Optional(t.Boolean()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const FormGetDecimalSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  maxValue: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  unitPosition: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
  minValue: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  unit: t.Optional(t.Union([t.String(), t.Null()])),
  unique: t.Optional(t.Boolean()),
  displayScale: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  digit: t.Optional(t.Boolean()),
})

export const FormGetEditorSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const FormGetFileSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const FormGetGroupSelectSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const FormGetLabelPropertiesSchema = t.Object({
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
})

export const FormGetLayoutPropertiesSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
})

export const FormGetLinkSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  protocol: t.Optional(t.UnionEnum(['WEB', 'CALL', 'MAIL'], { default: undefined })),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  minLength: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  unique: t.Optional(t.Boolean()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  maxLength: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  required: t.Optional(t.Boolean()),
})

export const FormGetLookupSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  relatedApp: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const FormGetMultipleLineTextSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const FormGetMultipleSelectSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  options: t.Optional(t.Array(t.String())),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const FormGetOrganizationSelectSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const FormGetReferenceTableLayoutPropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  relatedApp: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
})

export const FormGetSingleLineTextSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  expression: t.Optional(t.String()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  minLength: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  unique: t.Optional(t.Boolean()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  maxLength: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  hideExpression: t.Optional(t.Boolean()),
  required: t.Optional(t.Boolean()),
})

export const FormGetSingleSelectSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  options: t.Optional(t.Array(t.String())),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const FormGetSpacerPropertiesSchema = t.Object({
  elementId: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
})

export const FormGetTimeSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  defaultExpression: t.Optional(t.Union([t.String(), t.Null()])),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const FormGetUserSelectSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const FormGetSubTableLayoutPropertiesSchema = t.Recursive((Self) =>
  t.Object({
    noLabel: t.Optional(t.Boolean()),
    code: t.Optional(t.String()),
    label: t.Optional(t.String()),
    fields: t.Optional(
      t.Array(
        t.Union([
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
          Self,
          FormGetSpacerPropertiesSchema,
        ]),
      ),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'LABEL',
          'SPACER',
          'HR',
          'CREATED_TIME',
          'CREATOR',
          'DATE',
          'DATETIME',
          'NUMBER',
          'CALC',
          'RICH_TEXT',
          'FILE',
          'UPDATED_TIME',
          'MODIFIER',
          'CHECK_BOX',
          'MULTI_LINE_TEXT',
          'MULTI_SELECT',
          'RECORD_NUMBER',
          'RADIO_BUTTON',
          'SINGLE_LINE_TEXT',
          'DROP_DOWN',
          'SUBTABLE',
          'TIME',
          'USER_SELECT',
          'ORGANIZATION_SELECT',
          'GROUP_SELECT',
          'REFERENCE_TABLE',
          'LINK',
        ],
        { default: undefined },
      ),
    ),
  }),
)

export const GroupSelectSimpleValueSchema = t.Object(
  { type: t.Literal('GROUP_SELECT'), value: t.Array(GroupEntitySimpleValueSchema) },
  {
    example: {
      type: 'GROUP_SELECT',
      value: [
        { code: 'project_manager', name: 'Project Manager' },
        { code: 'team_leader', name: 'Team Leader' },
      ],
    },
    description: 'Group Selection',
  },
)

export const GuestsPostGuestUserFormSchema = t.Object({
  division: t.Optional(
    t.String({
      maxLength: 100,
      description:
        "The Department name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    }),
  ),
  callto: t.Optional(
    t.String({
      maxLength: 256,
      description: 'The Skype Name of the Guest user.\nThe maximum limit is 256 characters.',
    }),
  ),
  image: t.Optional(
    t.String({
      description:
        'The profile image of the Guest user.\nSpecify a fileKey of an uploaded file. fileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.\nIf ignored, a default image will be set.',
    }),
  ),
  password: t.String({
    minLength: 3,
    maxLength: 64,
    description: 'The log in password of the Guest user.',
  }),
  code: t.String({
    format: 'email',
    description: 'The email address (log in name) of the Guest user.',
  }),
  phone: t.Optional(
    t.String({
      maxLength: 100,
      description:
        "The Phone number to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    }),
  ),
  timezone: t.String({ description: 'The timezone of the Guest user.' }),
  name: t.String({
    minLength: 1,
    maxLength: 128,
    description: 'The display name of the user.\nMust be between 1 - 128 characters.',
  }),
  surNameReading: t.Optional(
    t.String({
      maxLength: 64,
      description:
        'The Phonetic Surname settings of the Guest User. The maximum limit is 64 characters.',
    }),
  ),
  company: t.Optional(
    t.String({
      maxLength: 100,
      description:
        "The Company name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    }),
  ),
  locale: t.Optional(t.String()),
  givenNameReading: t.Optional(
    t.String({
      maxLength: 64,
      description:
        'The Phonetic Given Name settings of the Guest User. The maximum limit is 64 characters.',
    }),
  ),
})

export const KintoneErrorSchema = t.Object(
  {
    id: t.String({ description: 'Error ID. Provide this when contacting support.' }),
    code: t.String({
      description: 'A code that represents the type of error (e.g. CB_IJ01, GAIA_IL26).',
    }),
    message: t.String({
      description:
        'Error message. The output language depends on the display-language setting of the user who executed the API.',
    }),
  },
  { description: 'Common error response of the Kintone REST API (shared body across all APIs).' },
)

export const LinkSimpleValueSchema = t.Object(
  { type: t.Literal('LINK'), value: t.Optional(t.String()) },
  { example: { type: 'LINK', value: 'https://www.kintone.com/' }, description: 'Link' },
)

export const ModifiedAtSimpleValueSchema = t.Object(
  { type: t.Literal('UPDATED_TIME'), value: t.Optional(t.Date()) },
  {
    example: { type: 'UPDATED_TIME', value: '2015-01-22T15:07:00Z' },
    description: 'Updated datetime',
  },
)

export const ModifierSimpleValueSchema = t.Object(
  {
    type: t.Literal('MODIFIER'),
    value: t.Object({ code: t.String(), name: t.Optional(t.String()) }),
  },
  {
    example: { type: 'MODIFIER', value: { code: 'john-d', name: 'John Doe' } },
    description: 'Updated by',
  },
)

export const MultipleLineTextSimpleValueSchema = t.Object(
  { type: t.Literal('MULTI_LINE_TEXT'), value: t.Optional(t.String()) },
  { example: { type: 'MULTI_LINE_TEXT', value: 'Hello\\nKintone' }, description: 'Text area' },
)

export const MultipleSelectSimpleValueSchema = t.Object(
  { type: t.Literal('MULTI_SELECT'), value: t.Array(t.String()) },
  {
    example: { type: 'MULTI_SELECT', value: ['Choice 1', 'Choice 2'] },
    description: 'Multi-choice',
  },
)

export const OrganizationSelectSimpleValueSchema = t.Object(
  { type: t.Literal('ORGANIZATION_SELECT'), value: t.Array(OrganizationEntitySimpleValueSchema) },
  {
    example: {
      type: 'ORGANIZATION_SELECT',
      value: [
        { code: 'human_resources', name: 'Human Resources' },
        { code: 'sales', name: 'Sales' },
      ],
    },
    description: 'Department Selection',
  },
)

export const PluginAppsGetAppDtoSchema = t.Object({
  name: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const PluginsGetPluginDtoSchema = t.Object({
  isMarketPlugin: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  version: t.Optional(t.String()),
})

export const PluginsRequiredGetPluginDtoSchema = t.Object({
  isMarketPlugin: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const PreviewAppAclGetRightSchema = t.Object({
  recordImportable: t.Optional(t.Boolean()),
  appEditable: t.Optional(t.Boolean()),
  recordExportable: t.Optional(t.Boolean()),
  recordAddable: t.Optional(t.Boolean()),
  recordViewable: t.Optional(t.Boolean()),
  recordEditable: t.Optional(t.Boolean()),
  includeSubs: t.Optional(t.Boolean()),
  recordDeletable: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.Union([t.String(), t.Null()])),
      type: t.Optional(
        t.UnionEnum(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR'], { default: undefined }),
      ),
    }),
  ),
})

export const PreviewAppAclPutRightSchema = t.Object({
  recordImportable: t.Optional(
    t.Boolean({
      description:
        'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
    }),
  ),
  appEditable: t.Optional(
    t.Boolean({
      description:
        "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
    }),
  ),
  recordExportable: t.Optional(
    t.Boolean({
      description:
        'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
    }),
  ),
  recordAddable: t.Optional(
    t.Boolean({
      description:
        'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
    }),
  ),
  recordViewable: t.Optional(
    t.Boolean({
      description:
        'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
    }),
  ),
  recordEditable: t.Optional(
    t.Boolean({
      description:
        'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
    }),
  ),
  recordDeletable: t.Optional(
    t.Boolean({
      description:
        'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
    }),
  ),
  includeSubs: t.Optional(
    t.Boolean({
      description:
        'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
    }),
  ),
  entity: t.Object(
    {
      code: t.Optional(
        t.String({
          description:
            'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
        }),
      ),
      type: t.UnionEnum(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR'], {
        description:
          'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
        default: undefined,
      }),
    },
    { description: 'An object containing data of the entity the permission is granted to.' },
  ),
})

export const PreviewAppActionsGetUrlMappingSchema = t.Object({
  destField: t.Optional(t.String()),
  srcType: t.Optional(t.Literal('RECORD_URL')),
})

export const PreviewAppActionsGetFieldMappingSchema = t.Object({
  destField: t.Optional(t.String()),
  srcType: t.Optional(t.Literal('FIELD')),
  srcField: t.Optional(t.String()),
})

export const PreviewAppActionsGetEntitySchema = t.Object({
  code: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION'], { default: undefined })),
})

export const PreviewAppActionsGetActionSchema = t.Object({
  mappings: t.Optional(
    t.Array(
      t.Union([PreviewAppActionsGetUrlMappingSchema, PreviewAppActionsGetFieldMappingSchema]),
    ),
  ),
  entities: t.Optional(t.Array(PreviewAppActionsGetEntitySchema)),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  filterCond: t.Optional(t.String()),
  destApp: t.Optional(
    t.Object({
      app: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      code: t.Optional(t.String()),
    }),
  ),
})

export const PreviewAppActionsPutFieldMappingSchema = t.Object({
  destField: t.String({
    description:
      'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
  }),
  srcType: t.Literal('FIELD', {
    description:
      "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
  }),
  srcField: t.String({
    description:
      'The field code of the field specified in the **Field Mappings** options as the source.\nRequired when the `actions.{actionname}.mappings[].srcType` is set to `FIELD`.',
  }),
})

export const PreviewAppActionsPutUrlMappingSchema = t.Object({
  destField: t.String({
    description:
      'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
  }),
  srcType: t.Literal('RECORD_URL', {
    description:
      "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
  }),
})

export const PreviewAppActionsPutEntitySchema = t.Object({
  code: t.String({
    description:
      'The code of the entity the `Action` is granted to.\nFor guest users, add `guest/` before the login name.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
  }),
  type: t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION'], {
    description:
      'The type of the entity the `Action` is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
    default: undefined,
  }),
})

export const PreviewAppActionsPutActionSchema = t.Object(
  {
    mappings: t.Optional(
      t.Array(
        t.Union([PreviewAppActionsPutFieldMappingSchema, PreviewAppActionsPutUrlMappingSchema]),
        {
          description:
            'An array of objects containing the **Field Mappings** options.\nIf the array is empty, the `Action` will not have **Field Mappings** options set.\nRequired when specifying the `actions.{actionname}.destApp` parameter, or creating a new `Action`.',
        },
      ),
    ),
    entities: t.Optional(
      t.Array(PreviewAppActionsPutEntitySchema, {
        description:
          'An array of objects containing the entities the `Action` is granted to.\nThis reflects the **Available To** options.\nIf the array is empty, the `Action` will not be available to any users/departments/groups.\nRequired when creating a new `Action`.',
      }),
    ),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 32,
        description:
          "The name of the `Action`.\n1 to 32 characters can be specified.\nWhen creating a new `Action`, the request will fail if this parameter's value is not the same as `actions.{actionname}`.\nRequired when updating an existing `Action`, or creating a new `Action`.",
      }),
    ),
    index: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The order of the `Actions`.\nThe `Action` is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing `Action`, or creating a new `Action`.',
    }),
    filterCond: t.Optional(
      t.String({
        description:
          'The query string that App Action can be used.\nIf ignored, the condition will not be changed.\nIf an empty string is specified when creating or updating the `Action`, the condition will be set as `All records`.\nFor more information on query string, refer to the [Query string](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
      }),
    ),
    destApp: t.Optional(
      t.Object(
        {
          app: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The App ID of the copy destination App.\nRequired if the `actions.{actionname}.destApp.code` is not specified.',
            }),
          ),
          code: t.Optional(
            t.String({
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
    description:
      'An object listing `Action` information of 1 `Action`.\nIf _actionname_ is equal to the name of an existing `Action`, the `Action` will be updated with the values in the object.\nIf _actionname_ is not equal to a name of an existing `Action`, a new `Action` will be created with the values in the object.\nAny existing `Action` that is not set for this parameter will be deleted.',
  },
)

export const PreviewAppActionsPutActionResultSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PreviewAppCustomizeGetFileContentFormSchema = t.Object({
  file: t.Object({
    size: t.Optional(t.String()),
    name: t.Optional(t.String()),
    fileKey: t.String(),
    contentType: t.Optional(t.String()),
  }),
  type: t.UnionEnum(['URL', 'FILE'], { default: undefined }),
})

export const PreviewAppCustomizeGetUrlContentFormSchema = t.Object({
  type: t.UnionEnum(['URL', 'FILE'], { default: undefined }),
  url: t.String(),
})

export const PreviewAppCustomizePutFileContentFormSchema = t.Object({
  file: t.Object(
    {
      size: t.Optional(t.String()),
      name: t.Optional(t.String()),
      fileKey: t.String({
        description:
          'The fileKey of the CSS file.\nTo attach a file, specify the fileKey that is responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nTo keep the current CSS files that are attached to the App, specify the fileKeys that are responded when using the following API:\n[Get Customization](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-customization/)',
      }),
      contentType: t.Optional(t.String()),
    },
    {
      description:
        'An Object containing data of CSS file uploads.\nSpecify, if `FILE` is selected for `desktop.css[].type` . Along with `desktop.css[].url`, up to 30 may be specified.',
    },
  ),
  type: t.UnionEnum(['URL', 'FILE'], {
    description:
      'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
    default: undefined,
  }),
})

export const PreviewAppCustomizePutUrlContentFormSchema = t.Object({
  type: t.UnionEnum(['URL', 'FILE'], {
    description:
      'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
    default: undefined,
  }),
  url: t.String({
    description:
      'The URL of the CSS file.\nSpecify, if `URL` is selected for `desktop.css[].type` . Along with `desktop.css[].file`, up to 30 may be specified.',
  }),
})

export const PreviewAppDeployGetAppFormSchema = t.Object({
  app: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: t.Optional(
    t.UnionEnum(['PROCESSING', 'SUCCESS', 'FAIL', 'CANCEL'], { default: undefined }),
  ),
})

export const PreviewAppDeployPostAppFormSchema = t.Object({
  app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
  revision: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
    }),
  ),
})

export const PreviewAppFormFieldsGetCalcFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  unit: t.Optional(t.String({ maxLength: 128 })),
  expression: t.Optional(t.String()),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  format: t.Optional(
    t.UnionEnum(
      ['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'],
      { default: undefined },
    ),
  ),
  unitPosition: t.Optional(t.UnionEnum(['BEFORE', 'AFTER'], { default: undefined })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  displayScale: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  hideExpression: t.Optional(t.Boolean({ format: 'boolean' })),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetCategoryFieldFormSchema = t.Object({
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  enabled: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetDateFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  unique: t.Optional(t.Boolean({ format: 'boolean' })),
  defaultNowValue: t.Optional(t.Boolean({ format: 'boolean' })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetDatetimeFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  unique: t.Optional(t.Boolean({ format: 'boolean' })),
  defaultNowValue: t.Optional(t.Boolean({ format: 'boolean' })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetDecimalFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  maxValue: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  defaultValue: t.Optional(t.String({ maxLength: 1000 })),
  unitPosition: t.Optional(t.UnionEnum(['BEFORE', 'AFTER'], { default: undefined })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
  minValue: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  unit: t.Optional(t.String({ maxLength: 128 })),
  unique: t.Optional(t.Boolean({ format: 'boolean' })),
  displayScale: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  digit: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetEditorFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetEntityFormSchema = t.Object({
  code: t.String(),
  type: t.UnionEnum(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION'], { default: undefined }),
})

export const PreviewAppFormFieldsGetFieldMappingFormSchema = t.Object({
  relatedField: t.Optional(t.String()),
  field: t.Optional(t.String()),
})

export const PreviewAppFormFieldsGetFileFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  thumbnailSize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetGroupFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  openGroup: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetGroupSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  entities: t.Optional(t.Array(PreviewAppFormFieldsGetEntityFormSchema)),
  defaultValue: t.Optional(t.Array(PreviewAppFormFieldsGetEntityFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetLinkFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  protocol: t.Optional(t.UnionEnum(['WEB', 'CALL', 'MAIL'], { default: undefined })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  minLength: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  unique: t.Optional(t.Boolean({ format: 'boolean' })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  maxLength: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetLookupFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  lookup: t.Optional(
    t.Union([
      t.Object({
        lookupPickerFields: t.Optional(t.Array(t.String())),
        relatedKeyField: t.Optional(t.String()),
        relatedApp: t.Optional(
          t.Object({
            app: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
            code: t.Optional(t.String()),
          }),
        ),
        fieldMappings: t.Optional(t.Array(PreviewAppFormFieldsGetFieldMappingFormSchema)),
        sort: t.Optional(t.String()),
        filterCond: t.Optional(t.String()),
      }),
      t.Null(),
    ]),
  ),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetModifiedAtFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormFieldsGetModifierFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormFieldsGetOptionFormSchema = t.Object({
  index: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
})

export const PreviewAppFormFieldsGetMultipleCheckFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.Array(t.String())),
  options: t.Optional(t.Record(t.String(), PreviewAppFormFieldsGetOptionFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  align: t.Optional(t.UnionEnum(['HORIZONTAL', 'VERTICAL'], { default: undefined })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetMultipleSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.Array(t.String())),
  options: t.Optional(t.Record(t.String(), PreviewAppFormFieldsGetOptionFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  entities: t.Optional(t.Array(PreviewAppFormFieldsGetEntityFormSchema)),
  defaultValue: t.Optional(t.Array(PreviewAppFormFieldsGetEntityFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetRecordIdFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormFieldsGetReferenceTableFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  referenceTable: t.Optional(
    t.Union([
      t.Object({
        condition: t.Optional(
          t.Object({ relatedField: t.Optional(t.String()), field: t.Optional(t.String()) }),
        ),
        size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        relatedApp: t.Optional(
          t.Object({
            app: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
            code: t.Optional(t.String()),
          }),
        ),
        sort: t.Optional(t.String()),
        filterCond: t.Optional(t.String()),
        displayFields: t.Optional(t.Array(t.String())),
      }),
      t.Null(),
    ]),
  ),
})

export const PreviewAppFormFieldsGetSingleCheckFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  options: t.Optional(t.Record(t.String(), PreviewAppFormFieldsGetOptionFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  align: t.Optional(t.UnionEnum(['HORIZONTAL', 'VERTICAL'], { default: undefined })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetSingleLineTextFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  expression: t.Optional(t.String()),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  minLength: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  unique: t.Optional(t.Boolean({ format: 'boolean' })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  maxLength: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  hideExpression: t.Optional(t.Boolean({ format: 'boolean' })),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetSingleSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String({ maxLength: 128 })),
  options: t.Optional(t.Record(t.String(), PreviewAppFormFieldsGetOptionFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema = t.Object({
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  enabled: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetStatusFieldFormSchema = t.Object({
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  enabled: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetTimeFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  defaultValue: t.Optional(t.String()),
  defaultNowValue: t.Optional(t.Boolean({ format: 'boolean' })),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetUserSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
  code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  entities: t.Optional(t.Array(PreviewAppFormFieldsGetEntityFormSchema)),
  defaultValue: t.Optional(t.Array(PreviewAppFormFieldsGetEntityFormSchema)),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    { default: undefined },
  ),
  required: t.Optional(t.Boolean({ format: 'boolean' })),
})

export const PreviewAppFormFieldsGetTableFormSchema = t.Recursive((Self) =>
  t.Object({
    noLabel: t.Optional(t.Boolean({ format: 'boolean' })),
    code: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    label: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    fields: t.Optional(
      t.Record(
        t.String(),
        t.Union([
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
          Self,
          PreviewAppFormFieldsGetTimeFieldFormSchema,
          PreviewAppFormFieldsGetUserSelectFieldFormSchema,
        ]),
      ),
    ),
    type: t.UnionEnum(
      [
        'CALC',
        'CATEGORY',
        'CHECK_BOX',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'DROP_DOWN',
        'FILE',
        'GROUP',
        'GROUP_SELECT',
        'LINK',
        'MODIFIER',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'NUMBER',
        'ORGANIZATION_SELECT',
        'RADIO_BUTTON',
        'RECORD_NUMBER',
        'REFERENCE_TABLE',
        'RICH_TEXT',
        'SINGLE_LINE_TEXT',
        'STATUS',
        'STATUS_ASSIGNEE',
        'SUBTABLE',
        'TIME',
        'UPDATED_TIME',
        'USER_SELECT',
      ],
      { default: undefined },
    ),
  }),
)

export const PreviewAppFormFieldsPostCalcFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  unit: t.Optional(
    t.String({ maxLength: 128, description: 'The Currency settings of the field.' }),
  ),
  expression: t.Optional(
    t.String({
      description: 'The formula expression used in the field.\nRequired in the Calculated field.',
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  format: t.Optional(
    t.UnionEnum(
      ['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'],
      {
        description:
          'The display format for fields with calculations:\n- `NUMBER`: Number (e.g.: 1000)\n- `NUMBER_DIGIT`: Number with thousands separator (e.g.: 1,000)\n- `DATETIME`: Date & time (e.g.: Aug 06, 2012 2:03 PM)\n- `DATE`: Date (e.g.: Aug 06, 2012)\n- `TIME`: Time (e.g.: 2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (e.g.: 29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (e.g.: 1 day 5 hours 47 minutes)\nIf ignored, `NUMBER` will be set.',
        default: undefined,
      },
    ),
  ),
  unitPosition: t.Optional(
    t.UnionEnum(['BEFORE', 'AFTER'], {
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
      default: undefined,
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  displayScale: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of decimal places to display for the field.',
    }),
  ),
  hideExpression: t.Optional(
    t.Boolean({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
    }),
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostCategoryFieldFormSchema = t.Object({
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  enabled: t.Optional(t.Boolean()),
})

export const PreviewAppFormFieldsPostDateFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  unique: t.Optional(
    t.Boolean({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    }),
  ),
  defaultNowValue: t.Optional(
    t.Boolean({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostDatetimeFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  unique: t.Optional(
    t.Boolean({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    }),
  ),
  defaultNowValue: t.Optional(
    t.Boolean({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostDecimalFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  maxValue: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The maximum number of characters for the field.',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      maxLength: 1000,
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  unitPosition: t.Optional(
    t.UnionEnum(['BEFORE', 'AFTER'], {
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
      default: undefined,
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
  minValue: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The minimum number of characters for the field.',
    }),
  ),
  unit: t.Optional(
    t.String({ maxLength: 128, description: 'The Currency settings of the field.' }),
  ),
  unique: t.Optional(
    t.Boolean({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    }),
  ),
  displayScale: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of decimal places to display for the field.',
    }),
  ),
  digit: t.Optional(
    t.Boolean({
      description:
        'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostEditorFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostEntityFormSchema = t.Object({
  code: t.String({
    description:
      'The code for the default value of User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- For User selection field, one of the following values can be specified:\n- User code (log-in name)\n- Group code\n- Department code\n- Function name `LOGINUSER()`\nDepartments cannot be specified for Apps in Guest spaces.\n- For Group selection field, a Group code can be specified.\n- For Department selection field, one of the following values can be specified:\n- Department code\n- Function name `PRIMARY_ORGANIZATION()`\nDeleted or inactive User/Group/Department cannot be specified.',
  }),
  type: t.UnionEnum(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION'], {
    description:
      'The type of the default value of the User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
    default: undefined,
  }),
})

export const PreviewAppFormFieldsPostFieldMappingFormSchema = t.Object({
  relatedField: t.Optional(
    t.String({
      description:
        'The field code of the field set for the mapping source.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
    }),
  ),
  field: t.Optional(
    t.String({
      description:
        'The field code of the field set for the mapping endpoint.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
    }),
  ),
})

export const PreviewAppFormFieldsPostFileFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  thumbnailSize: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The size of the image thumbnail in pixels.\nSpecify one of the following:\n- `50`\n- `150`\n- `250`\n- `500`',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostGroupFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  openGroup: t.Optional(
    t.Boolean({
      description:
        'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostGroupSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  entities: t.Optional(
    t.Array(PreviewAppFormFieldsPostEntityFormSchema, {
      description:
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    }),
  ),
  defaultValue: t.Optional(
    t.Array(PreviewAppFormFieldsPostEntityFormSchema, {
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostLinkFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  protocol: t.Optional(
    t.UnionEnum(['WEB', 'CALL', 'MAIL'], {
      description:
        'The Link type settings for the field.\nRequired in the Link field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
      default: undefined,
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  minLength: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The minimum number of digits for the field.',
    }),
  ),
  unique: t.Optional(
    t.Boolean({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  maxLength: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The maximum number of digits for the field.',
    }),
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostLookupFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  lookup: t.Optional(
    t.Object(
      {
        lookupPickerFields: t.Optional(
          t.Array(t.String(), {
            description:
              'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
          }),
        ),
        relatedKeyField: t.Optional(
          t.String({
            description:
              'The field code of the **Lookup** field.\nRequired if setting the `lookup` parameter.',
          }),
        ),
        relatedApp: t.Optional(
          t.Object(
            {
              app: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The App ID of the related App of the **Lookup** field.\nEither this parameter or the `lookup.relatedApp.code` parameter is required if setting the `lookup` parameter. If both parameters are set, the `lookup.relatedApp.code` parameter takes priority.',
                }),
              ),
              code: t.Optional(
                t.String({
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
        fieldMappings: t.Optional(
          t.Array(PreviewAppFormFieldsPostFieldMappingFormSchema, {
            description: 'A list of data set for the **Field Mappings** setting.',
          }),
        ),
        sort: t.Optional(
          t.String({
            description:
              'The default sort order for the **Filter** setting.\nSpecify in query format. For more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
          }),
        ),
        filterCond: t.Optional(
          t.String({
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
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostModifiedAtFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormFieldsPostModifierFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormFieldsPostOptionFormSchema = t.Object(
  {
    index: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The display order (ascending) of the option, when listed with the other options.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
    }),
    label: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The display name of the option.\nSpecify the same value as `{optionname}`.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
      }),
    ),
  },
  {
    description:
      'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nRequired if setting the `properties.{fieldcode}.options` parameter.\nIf a new option is specified for this parameter, it will be treated as a new option.',
  },
)

export const PreviewAppFormFieldsPostMultipleCheckFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: t.Optional(
    t.Array(t.String(), {
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  options: t.Optional(
    t.Record(t.String(), PreviewAppFormFieldsPostOptionFormSchema, {
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  align: t.Optional(
    t.UnionEnum(['HORIZONTAL', 'VERTICAL'], {
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
      default: undefined,
    }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostMultipleSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: t.Optional(
    t.Array(t.String(), {
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  options: t.Optional(
    t.Record(t.String(), PreviewAppFormFieldsPostOptionFormSchema, {
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  entities: t.Optional(
    t.Array(PreviewAppFormFieldsPostEntityFormSchema, {
      description:
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    }),
  ),
  defaultValue: t.Optional(
    t.Array(PreviewAppFormFieldsPostEntityFormSchema, {
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostRecordIdFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormFieldsPostReferenceTableFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  referenceTable: t.Optional(
    t.Object(
      {
        condition: t.Optional(
          t.Object(
            {
              relatedField: t.Optional(
                t.String({
                  description:
                    'The field code of the field selected for **Field in datasource app**.\nRequired if setting the `referenceTable` parameter.',
                }),
              ),
              field: t.Optional(
                t.String({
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
        size: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The **Max Records to Display at a Time** setting.\nSpecify one of the following:\n- `1`\n- `3`\n- `5`\n- `10`\n- `20`\n- `30`\n- `40`\n- `50`\nIf ignored, `5` will be set.',
          }),
        ),
        relatedApp: t.Optional(
          t.Object(
            {
              app: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The App ID of the **Datasource App**.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
                }),
              ),
              code: t.Optional(
                t.String({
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
        sort: t.Optional(
          t.String({
            description:
              'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
          }),
        ),
        filterCond: t.Optional(
          t.String({
            description:
              'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
          }),
        ),
        displayFields: t.Optional(
          t.Array(t.String(), {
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
})

export const PreviewAppFormFieldsPostSingleCheckFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  options: t.Optional(
    t.Record(t.String(), PreviewAppFormFieldsPostOptionFormSchema, {
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  align: t.Optional(
    t.UnionEnum(['HORIZONTAL', 'VERTICAL'], {
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
      default: undefined,
    }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostSingleLineTextFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  expression: t.Optional(
    t.String({
      description: 'The formula expression used in the field.\nRequired in the Calculated field.',
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  minLength: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The minimum number of digits for the field.',
    }),
  ),
  unique: t.Optional(
    t.Boolean({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  maxLength: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The maximum number of digits for the field.',
    }),
  ),
  hideExpression: t.Optional(
    t.Boolean({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
    }),
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostSingleSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      maxLength: 128,
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  options: t.Optional(
    t.Record(t.String(), PreviewAppFormFieldsPostOptionFormSchema, {
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema = t.Object({
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  enabled: t.Optional(t.Boolean()),
})

export const PreviewAppFormFieldsPostStatusFieldFormSchema = t.Object({
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  enabled: t.Optional(t.Boolean()),
})

export const PreviewAppFormFieldsPostTimeFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  defaultNowValue: t.Optional(
    t.Boolean({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostUserSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  entities: t.Optional(
    t.Array(PreviewAppFormFieldsPostEntityFormSchema, {
      description:
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    }),
  ),
  defaultValue: t.Optional(
    t.Array(PreviewAppFormFieldsPostEntityFormSchema, {
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export const PreviewAppFormFieldsPostTableFormSchema = t.Recursive((Self) =>
  t.Object({
    noLabel: t.Optional(
      t.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      }),
    ),
    code: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      }),
    ),
    label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
    fields: t.Optional(
      t.Record(
        t.String(),
        t.Union([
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
          Self,
          PreviewAppFormFieldsPostTimeFieldFormSchema,
          PreviewAppFormFieldsPostUserSelectFieldFormSchema,
        ]),
        {
          description:
            'An object containing data of fields in a table.\nThe parameters of this object are the same as the `properties` parameter.\nRequired when adding a table.',
        },
      ),
    ),
    type: t.UnionEnum(
      [
        'CALC',
        'CATEGORY',
        'CHECK_BOX',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'DROP_DOWN',
        'FILE',
        'GROUP',
        'GROUP_SELECT',
        'LINK',
        'MODIFIER',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'NUMBER',
        'ORGANIZATION_SELECT',
        'RADIO_BUTTON',
        'RECORD_NUMBER',
        'REFERENCE_TABLE',
        'RICH_TEXT',
        'SINGLE_LINE_TEXT',
        'STATUS',
        'STATUS_ASSIGNEE',
        'SUBTABLE',
        'TIME',
        'UPDATED_TIME',
        'USER_SELECT',
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
        default: undefined,
      },
    ),
  }),
)

export const PreviewAppFormFieldsPutCalcFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  unit: t.Optional(
    t.String({ maxLength: 128, description: 'The Currency settings of the field.' }),
  ),
  expression: t.Optional(t.String({ description: 'The formula expression used in the field.' })),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  format: t.Optional(
    t.UnionEnum(
      ['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'],
      {
        description:
          'The display format for fields with calculations:\n- `NUMBER`: Number (1000)\n- `NUMBER_DIGIT`: Number with thousands separator (1,000)\n- `DATETIME`: Date & time (Aug 06, 2012 2:03 PM)\n- `DATE`: Date (Aug 06, 2012)\n- `TIME`: Time (2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (1 day 5 hours 47 minutes)',
        default: undefined,
      },
    ),
  ),
  unitPosition: t.Optional(
    t.UnionEnum(['BEFORE', 'AFTER'], {
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
      default: undefined,
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  displayScale: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of decimal places to display for the field.',
    }),
  ),
  hideExpression: t.Optional(
    t.Boolean({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
    }),
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutCategoryFieldFormSchema = t.Object({
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  enabled: t.Optional(t.Boolean()),
})

export const PreviewAppFormFieldsPutDateFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  unique: t.Optional(
    t.Boolean({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    }),
  ),
  defaultNowValue: t.Optional(
    t.Boolean({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutDatetimeFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  unique: t.Optional(
    t.Boolean({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    }),
  ),
  defaultNowValue: t.Optional(
    t.Boolean({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutDecimalFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  maxValue: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The maximum number of characters for the field.',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      maxLength: 1000,
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  unitPosition: t.Optional(
    t.UnionEnum(['BEFORE', 'AFTER'], {
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
      default: undefined,
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
  minValue: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The minimum number of characters for the field.',
    }),
  ),
  unit: t.Optional(
    t.String({ maxLength: 128, description: 'The Currency settings of the field.' }),
  ),
  unique: t.Optional(
    t.Boolean({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    }),
  ),
  displayScale: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of decimal places to display for the field.',
    }),
  ),
  digit: t.Optional(
    t.Boolean({
      description:
        'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.',
    }),
  ),
})

export const PreviewAppFormFieldsPutEditorFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutEntityFormSchema = t.Object({
  code: t.String({
    description:
      'The code of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- For User selection fields, specify one of:\n- User login name\n- Group code\n- Department code\n- Function name (`LOGINUSER()` only)\nFor Apps in Guest Spaces, only User, Group, and Function can be specified.\n- For Group selection fields, specify the Group code.\n- For Department selection fields, specify one of:\n- Department code\n- Function name (`PRIMARY_ORGANIZATION()` only)\nDeleted or disabled Users/Groups/Departments cannot be specified.',
  }),
  type: t.UnionEnum(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION'], {
    description:
      'The type of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
    default: undefined,
  }),
})

export const PreviewAppFormFieldsPutFieldMappingFormSchema = t.Object({
  relatedField: t.Optional(
    t.String({
      description:
        'The field code of the field set for the mapping source.\nRequired, if setting the `lookup` parameter.',
    }),
  ),
  field: t.Optional(
    t.String({
      description:
        'The field code of the field set for the mapping endpoint. Required, if setting the `lookup` parameter.',
    }),
  ),
})

export const PreviewAppFormFieldsPutFileFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  thumbnailSize: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The size of the image thumbnail in pixels.\nSpecify one of the following: 50, 150, 250, 500',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutGroupFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  openGroup: t.Optional(
    t.Boolean({
      description:
        'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.',
    }),
  ),
})

export const PreviewAppFormFieldsPutGroupSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  entities: t.Optional(
    t.Array(PreviewAppFormFieldsPutEntityFormSchema, {
      description: 'An array listing the preset users for the field.',
    }),
  ),
  defaultValue: t.Optional(
    t.Array(PreviewAppFormFieldsPutEntityFormSchema, {
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutLinkFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  protocol: t.Optional(
    t.UnionEnum(['WEB', 'CALL', 'MAIL'], {
      description:
        'The Link type settings for the field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
      default: undefined,
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  minLength: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The minimum number of digits for the field.',
    }),
  ),
  unique: t.Optional(
    t.Boolean({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  maxLength: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The maximum number of digits for the field.',
    }),
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutLookupFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  lookup: t.Optional(
    t.Object(
      {
        lookupPickerFields: t.Optional(
          t.Array(t.String(), {
            description:
              'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
          }),
        ),
        relatedKeyField: t.Optional(t.String()),
        relatedApp: t.Optional(
          t.Object({
            app: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
            code: t.Optional(t.String()),
          }),
        ),
        fieldMappings: t.Optional(
          t.Array(PreviewAppFormFieldsPutFieldMappingFormSchema, {
            description: 'A list of data set for the **Field Mappings** setting.',
          }),
        ),
        sort: t.Optional(
          t.String({
            description:
              'The default sort order for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
          }),
        ),
        filterCond: t.Optional(
          t.String({
            description:
              'The default filter query for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
          }),
        ),
      },
      { description: 'An object containing the settings of the Lookup field.' },
    ),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutModifiedAtFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormFieldsPutModifierFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormFieldsPutOptionFormSchema = t.Object(
  {
    index: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The display order (ascending) of the option, when listed with the other options.\nRequired, if setting the `properties.{fieldcode}.options` parameter.',
    }),
    label: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The display name of the option.\nIf a new option is specified for `properties.{fieldcode}.options.{optionname}`, specify the same value for this parameter.',
      }),
    ),
  },
  {
    description:
      'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nIf a new option is specified for this parameter, it will be treated as a new option.',
  },
)

export const PreviewAppFormFieldsPutMultipleCheckFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: t.Optional(
    t.Array(t.String(), {
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  options: t.Optional(
    t.Record(t.String(), PreviewAppFormFieldsPutOptionFormSchema, {
      description: "An object including data of the field's options.",
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  align: t.Optional(
    t.UnionEnum(['HORIZONTAL', 'VERTICAL'], {
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
      default: undefined,
    }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutMultipleSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: t.Optional(
    t.Array(t.String(), {
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  options: t.Optional(
    t.Record(t.String(), PreviewAppFormFieldsPutOptionFormSchema, {
      description: "An object including data of the field's options.",
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  entities: t.Optional(
    t.Array(PreviewAppFormFieldsPutEntityFormSchema, {
      description: 'An array listing the preset users for the field.',
    }),
  ),
  defaultValue: t.Optional(
    t.Array(PreviewAppFormFieldsPutEntityFormSchema, {
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutRecordIdFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormFieldsPutReferenceTableFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  referenceTable: t.Optional(
    t.Object(
      {
        condition: t.Optional(
          t.Object(
            {
              relatedField: t.Optional(
                t.String({
                  description:
                    'The field code of the field selected for **Field in datasource app**.',
                }),
              ),
              field: t.Optional(
                t.String({
                  description: 'The field code of the field selected for **Field in this app**.',
                }),
              ),
            },
            { description: 'An object containing data of the **Fetch Criteria** setting.' },
          ),
        ),
        size: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The **Max Records to Display at a Time** setting.\nSpecify one of the following: 1, 3, 5, 10, 20, 30, 40, 50',
          }),
        ),
        relatedApp: t.Optional(
          t.Object(
            {
              app: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'The App ID of the Datasource App. If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
                }),
              ),
              code: t.Optional(
                t.String({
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
        sort: t.Optional(
          t.String({
            description:
              'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
          }),
        ),
        filterCond: t.Optional(
          t.String({
            description:
              'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
          }),
        ),
        displayFields: t.Optional(
          t.Array(t.String(), {
            description:
              'A list of field codes of fields specified in the **Datasource App Fields to Display** setting.',
          }),
        ),
      },
      { description: 'An object containing the settings of the Related Records field.' },
    ),
  ),
})

export const PreviewAppFormFieldsPutSingleCheckFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  options: t.Optional(
    t.Record(t.String(), PreviewAppFormFieldsPutOptionFormSchema, {
      description: "An object including data of the field's options.",
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  align: t.Optional(
    t.UnionEnum(['HORIZONTAL', 'VERTICAL'], {
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
      default: undefined,
    }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutSingleLineTextFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  expression: t.Optional(t.String({ description: 'The formula expression used in the field.' })),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  minLength: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The minimum number of digits for the field.',
    }),
  ),
  unique: t.Optional(
    t.Boolean({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  maxLength: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The maximum number of digits for the field.',
    }),
  ),
  hideExpression: t.Optional(
    t.Boolean({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
    }),
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutSingleSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      maxLength: 128,
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  options: t.Optional(
    t.Record(t.String(), PreviewAppFormFieldsPutOptionFormSchema, {
      description: "An object including data of the field's options.",
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema = t.Object({
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  enabled: t.Optional(t.Boolean()),
})

export const PreviewAppFormFieldsPutStatusFieldFormSchema = t.Object({
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  enabled: t.Optional(t.Boolean()),
})

export const PreviewAppFormFieldsPutTimeFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: t.Optional(
    t.String({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  defaultNowValue: t.Optional(
    t.Boolean({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutUserSelectFieldFormSchema = t.Object({
  noLabel: t.Optional(
    t.Boolean({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  entities: t.Optional(
    t.Array(PreviewAppFormFieldsPutEntityFormSchema, {
      description: 'An array listing the preset users for the field.',
    }),
  ),
  defaultValue: t.Optional(
    t.Array(PreviewAppFormFieldsPutEntityFormSchema, {
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
  type: t.UnionEnum(
    [
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ],
    {
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
  required: t.Optional(
    t.Boolean({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export const PreviewAppFormFieldsPutTableFormSchema = t.Recursive((Self) =>
  t.Object({
    noLabel: t.Optional(
      t.Boolean({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      }),
    ),
    code: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      }),
    ),
    label: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'The field name.' })),
    fields: t.Optional(
      t.Record(
        t.String(),
        t.Union([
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
          Self,
          PreviewAppFormFieldsPutTimeFieldFormSchema,
          PreviewAppFormFieldsPutUserSelectFieldFormSchema,
        ]),
        {
          description:
            'An object containing data of fields in a table.\nThe parameters of this object are the same as the properties parameter.',
        },
      ),
    ),
    type: t.UnionEnum(
      [
        'CALC',
        'CATEGORY',
        'CHECK_BOX',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'DROP_DOWN',
        'FILE',
        'GROUP',
        'GROUP_SELECT',
        'LINK',
        'MODIFIER',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'NUMBER',
        'ORGANIZATION_SELECT',
        'RADIO_BUTTON',
        'RECORD_NUMBER',
        'REFERENCE_TABLE',
        'RICH_TEXT',
        'SINGLE_LINE_TEXT',
        'STATUS',
        'STATUS_ASSIGNEE',
        'SUBTABLE',
        'TIME',
        'UPDATED_TIME',
        'USER_SELECT',
      ],
      {
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
        default: undefined,
      },
    ),
  }),
)

export const PreviewAppFormLayoutGetCalcFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetCreatedAtFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetCreatorFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetDateFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetDatetimeFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetDecimalFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetEditorFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({
      innerHeight: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetFileFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetLabelFieldSchema = t.Object({
  elementId: t.Optional(t.String({ maxLength: 64 })),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  label: t.Optional(t.String()),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetSingleLineTextFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetMultipleLineTextFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({
      innerHeight: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetMultipleCheckFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetSingleCheckFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetSingleSelectFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetMultipleSelectFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetTimeFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetUserSelectFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetLinkFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetLookupFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetReferenceTableFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetSpacerFieldSchema = t.Object({
  elementId: t.Optional(t.String({ maxLength: 64 })),
  size: t.Optional(
    t.Object({
      width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      height: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetHrFieldSchema = t.Object({
  elementId: t.Optional(t.String({ maxLength: 64 })),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetRecordIdFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetModifierFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetModifiedAtFieldSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  size: t.Optional(
    t.Object({ width: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    { default: undefined },
  ),
})

export const PreviewAppFormLayoutGetRowSchema = t.Object({
  fields: t.Array(
    t.Union([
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
  type: t.UnionEnum(['ROW', 'SUBTABLE', 'GROUP'], { default: undefined }),
})

export const PreviewAppFormLayoutGetGroupRowSchema = t.Object({
  layout: t.Optional(t.Array(PreviewAppFormLayoutGetRowSchema)),
  code: t.String({ maxLength: 128 }),
  type: t.UnionEnum(['ROW', 'SUBTABLE', 'GROUP'], { default: undefined }),
})

export const PreviewAppFormLayoutGetSubtableRowSchema = t.Object({
  code: t.String({ maxLength: 128 }),
  fields: t.Array(
    t.Union([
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
  type: t.UnionEnum(['ROW', 'SUBTABLE', 'GROUP'], { default: undefined }),
})

export const PreviewAppFormLayoutPutCalcFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutCreatedAtFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutCreatorFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutDateFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutDatetimeFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutDecimalFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutEditorFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        innerHeight: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
          }),
        ),
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutFileFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutLabelFieldSchema = t.Object({
  elementId: t.Optional(
    t.String({
      maxLength: 64,
      description:
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    }),
  ),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  label: t.Optional(
    t.String({
      description:
        'The text to set into the Label field.\nOnly specify for Label fields. If ignored, an empty string is set.',
    }),
  ),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutSingleLineTextFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutMultipleLineTextFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        innerHeight: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
          }),
        ),
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutMultipleCheckFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutSingleCheckFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutSingleSelectFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutMultipleSelectFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutTimeFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutUserSelectFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutLinkFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutLookupFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutReferenceTableFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutSpacerFieldSchema = t.Object({
  elementId: t.Optional(
    t.String({
      maxLength: 64,
      description:
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    }),
  ),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
        ),
        height: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutHrFieldSchema = t.Object({
  elementId: t.Optional(
    t.String({
      maxLength: 64,
      description:
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    }),
  ),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutRecordIdFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutModifierFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutModifiedAtFieldSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: t.Optional(
    t.Object(
      {
        width: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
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
  type: t.UnionEnum(
    [
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ],
    {
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      default: undefined,
    },
  ),
})

export const PreviewAppFormLayoutPutRowSchema = t.Object({
  fields: t.Array(
    t.Union([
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
  type: t.UnionEnum(['ROW', 'SUBTABLE', 'GROUP'], {
    description:
      'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    default: undefined,
  }),
})

export const PreviewAppFormLayoutPutGroupRowSchema = t.Object({
  layout: t.Optional(
    t.Array(PreviewAppFormLayoutPutRowSchema, {
      description:
        'A list of field layouts for each row inside a Group field.\nThe parameters for this are the same for the `layout` property.',
    }),
  ),
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
  }),
  type: t.UnionEnum(['ROW', 'SUBTABLE', 'GROUP'], {
    description:
      'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    default: undefined,
  }),
})

export const PreviewAppFormLayoutPutSubtableRowSchema = t.Object({
  code: t.String({
    maxLength: 128,
    description:
      'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
  }),
  fields: t.Array(
    t.Union([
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
  type: t.UnionEnum(['ROW', 'SUBTABLE', 'GROUP'], {
    description:
      'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    default: undefined,
  }),
})

export const PreviewAppNotificationsGeneralGetNotificationSchema = t.Object({
  recordEdited: t.Optional(t.Boolean()),
  recordAdded: t.Optional(t.Boolean()),
  statusChanged: t.Optional(t.Boolean()),
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.String()),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], { default: undefined }),
      ),
    }),
  ),
  fileImported: t.Optional(t.Boolean()),
  commentAdded: t.Optional(t.Boolean()),
})

export const PreviewAppNotificationsGeneralPutNotificationSchema = t.Object({
  recordEdited: t.Optional(
    t.Boolean({
      description:
        'Option to notify the entity when a record is edited.\n- `true`: Notify when a record is edited\n- `false`: Do not notify when a record is edited\nIf ignored, this value is false.',
    }),
  ),
  recordAdded: t.Optional(
    t.Boolean({
      description:
        'Option to notify the entity when a record is added.\n- `true`: Notify when a record is added\n- `false`: Do not notify when a record is added\nIf ignored, this value is false.',
    }),
  ),
  statusChanged: t.Optional(
    t.Boolean({
      description:
        'Option to notify the entity when a status is changed.\n- `true`: Notify when a status is changed\n- `false`: Do not notify when a status is changed\nIf ignored, this value is false.',
    }),
  ),
  includeSubs: t.Optional(
    t.Boolean({
      description:
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the General Notification settings\n- `false`: Affiliated departments do not inherit the General Notification settings\nIf ignored, this value is false.',
    }),
  ),
  entity: t.Object(
    {
      code: t.String({
        description:
          'The code of the entity the General Notification settings are configured to.\nSpecify the field code if the **notifications[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
      }),
      type: t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], {
        description:
          'The type of the entity the General Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
        default: undefined,
      }),
    },
    {
      description:
        'An object containing data of the entity the General Notification settings are configured to.\nRequired when specifying the **notifications** parameter.',
    },
  ),
  fileImported: t.Optional(
    t.Boolean({
      description:
        'Option to notify the entity when a file is imported.\n- `true`: Notify when a file is imported\n- `false`: Do not notify when a file is imported\nIf ignored, this value is false.',
    }),
  ),
  commentAdded: t.Optional(
    t.Boolean({
      description:
        'Option to notify the entity when a comment is posted.\n- `true`: Notify when a comment is posted\n- `false`: Do not notify when a comment is posted\nIf ignored, this value is false.',
    }),
  ),
})

export const PreviewAppNotificationsPerRecordGetTargetSchema = t.Object({
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.String()),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], { default: undefined }),
      ),
    }),
  ),
})

export const PreviewAppNotificationsPerRecordGetNotificationSchema = t.Object({
  filterCond: t.Optional(t.String()),
  title: t.Optional(t.String()),
  targets: t.Optional(t.Array(PreviewAppNotificationsPerRecordGetTargetSchema)),
})

export const PreviewAppNotificationsPerRecordPutTargetSchema = t.Object({
  includeSubs: t.Optional(
    t.Boolean({
      description:
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Per Record Notification settings\n- `false`: Affiliated departments do not inherit the Per Record Notification settings\nIf ignored, this value is false.',
    }),
  ),
  entity: t.Object(
    {
      code: t.String({
        description:
          'The code of the entity the Per Record Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
      }),
      type: t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], {
        description:
          'The type of the entity the Per Record Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
        default: undefined,
      }),
    },
    {
      description:
        'An object containing entity details per recipient of the Per Record Notification.\nRequired when specifying the **notifications** parameter.',
    },
  ),
})

export const PreviewAppNotificationsPerRecordPutNotificationSchema = t.Object({
  filterCond: t.String({
    description:
      "The record's filter condition in query string format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nRequired when specifying the **notifications** parameter.",
  }),
  title: t.Optional(
    t.String({
      maxLength: 100,
      description:
        'The notification subject saved under "Summary".\nIf ignored, the notification subject will be an empty string.',
    }),
  ),
  targets: t.Array(PreviewAppNotificationsPerRecordPutTargetSchema, {
    description:
      'An array of objects containing the recipients of the Per Record Notification.\nIf the array is empty, the Per Record Notification will not have a recipient.\nRequired when specifying the **notifications** parameter.',
  }),
})

export const PreviewAppNotificationsReminderGetTimingRelativeSchema = t.Object({
  hoursLater: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  code: t.Optional(t.String()),
  daysLater: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PreviewAppNotificationsReminderGetTimingAbsoluteSchema = t.Object({
  code: t.Optional(t.String()),
  time: t.Optional(t.String()),
  daysLater: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PreviewAppNotificationsReminderGetTargetSchema = t.Object({
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.String()),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], { default: undefined }),
      ),
    }),
  ),
})

export const PreviewAppNotificationsReminderGetNotificationSchema = t.Object({
  timing: t.Optional(
    t.Union([
      PreviewAppNotificationsReminderGetTimingRelativeSchema,
      PreviewAppNotificationsReminderGetTimingAbsoluteSchema,
    ]),
  ),
  filterCond: t.Optional(t.String()),
  title: t.Optional(t.String()),
  targets: t.Optional(t.Array(PreviewAppNotificationsReminderGetTargetSchema)),
})

export const PreviewAppNotificationsReminderPutTimingRelativeSchema = t.Object({
  hoursLater: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The number of hours after the **notifications[].timing.code** datetime shifted by **daysLater** when the Reminder notification is sent.\nInput a negative value for the number of hours before the **notifications[].timing.code** datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.time** parameter.',
  }),
  code: t.String({
    description:
      "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
  }),
  daysLater: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
  }),
})

export const PreviewAppNotificationsReminderPutTimingAbsoluteSchema = t.Object({
  code: t.String({
    description:
      "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
  }),
  time: t.String({
    description:
      'The time when the Reminder notification is sent.\nInput the time in **HH:MM** format.\nMM must be "00", "10", "20", "30", "40" or "50".\nExamples: "09:00", "14:30", or "23:50"\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.hoursLater** parameter.',
  }),
  daysLater: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
  }),
})

export const PreviewAppNotificationsReminderPutTargetSchema = t.Object({
  includeSubs: t.Optional(
    t.Boolean({
      description:
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Reminder Notification settings\n- `false`: Affiliated departments do not inherit the Reminder Notification settings\nIf ignored, this value is false.',
    }),
  ),
  entity: t.Object(
    {
      code: t.String({
        description:
          'The code of the entity the Reminder Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, the login name is preceded by **guest/**.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
      }),
      type: t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], {
        description:
          'The type of the entity the Reminder Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
        default: undefined,
      }),
    },
    {
      description:
        'An object containing entity details per recipient of the Reminder Notification.\nRequired when specifying the **notifications[].targets** parameter.',
    },
  ),
})

export const PreviewAppNotificationsReminderPutNotificationSchema = t.Object({
  timing: t.Union(
    [
      PreviewAppNotificationsReminderPutTimingRelativeSchema,
      PreviewAppNotificationsReminderPutTimingAbsoluteSchema,
    ],
    {
      description:
        "An object containing the Reminder notification's timing.\nRequired when specifying the **notifications** parameter.",
    },
  ),
  filterCond: t.Optional(
    t.String({
      description:
        'The record\'s filter condition in query string format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nThe following cases will have the same result:\n- "All records" is specified.\n- "null" is specified.\n- An empty string is specified.\n- The parameter is ignored.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
    }),
  ),
  title: t.Optional(
    t.String({
      maxLength: 100,
      description:
        'The notification subject that is saved under "Summary".\nThe maximum limit is 100 characters.\nIf ignored, the notification subject will be an empty string.',
    }),
  ),
  targets: t.Array(PreviewAppNotificationsReminderPutTargetSchema, {
    description:
      'An array of objects containing the recipients of the Reminder Notification.\nRequired when specifying the **notifications** parameter.',
  }),
})

export const PreviewAppPluginsGetPluginFormSchema = t.Object({
  name: t.Optional(t.String()),
  id: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
})

export const PreviewAppReportsGetFieldAggregationSchema = t.Object({
  code: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['SUM', 'AVERAGE', 'MAX', 'MIN'], { default: undefined })),
})

export const PreviewAppReportsGetGroupSchema = t.Object({ code: t.Optional(t.String()) })

export const PreviewAppReportsGetGroupDateSchema = t.Object({
  code: t.Optional(t.String()),
  per: t.Optional(t.UnionEnum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY'], { default: undefined })),
})

export const PreviewAppReportsGetGroupDateTimeSchema = t.Object({
  code: t.Optional(t.String()),
  per: t.Optional(
    t.UnionEnum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE'], {
      default: undefined,
    }),
  ),
})

export const PreviewAppReportsGetGroupTimeSchema = t.Object({
  code: t.Optional(t.String()),
  per: t.Optional(t.UnionEnum(['HOUR', 'MINUTE'], { default: undefined })),
})

export const PreviewAppReportsGetPeriodDaySchema = t.Object({
  time: t.Optional(t.String()),
  every: t.Optional(t.Literal('DAY')),
})

export const PreviewAppReportsGetPeriodHourSchema = t.Object({
  every: t.Optional(t.Literal('HOUR')),
  minute: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PreviewAppReportsGetPeriodMonthSchema = t.Object({
  dayOfMonth: t.Optional(t.String()),
  time: t.Optional(t.String()),
  every: t.Optional(t.Literal('MONTH')),
})

export const PreviewAppReportsGetPeriodQuarterSchema = t.Object({
  dayOfMonth: t.Optional(t.String()),
  pattern: t.Optional(
    t.UnionEnum(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC'], { default: undefined }),
  ),
  time: t.Optional(t.String()),
  every: t.Optional(t.Literal('QUARTER')),
})

export const PreviewAppReportsGetPeriodWeekSchema = t.Object({
  dayOfWeek: t.Optional(
    t.UnionEnum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'], {
      default: undefined,
    }),
  ),
  time: t.Optional(t.String()),
  every: t.Optional(t.Literal('WEEK')),
})

export const PreviewAppReportsGetPeriodYearSchema = t.Object({
  month: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  dayOfMonth: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  time: t.Optional(t.String()),
  every: t.Optional(t.Literal('YEAR')),
})

export const PreviewAppReportsGetRecordAggregationSchema = t.Object({
  type: t.Optional(t.Literal('COUNT')),
})

export const PreviewAppReportsGetSortSchema = t.Object({
  by: t.Optional(t.UnionEnum(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3'], { default: undefined })),
  order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
})

export const PreviewAppReportsGetReportSchema = t.Object({
  periodicReport: t.Optional(
    t.Union([
      t.Object({
        period: t.Optional(
          t.Union([
            PreviewAppReportsGetPeriodYearSchema,
            PreviewAppReportsGetPeriodQuarterSchema,
            PreviewAppReportsGetPeriodMonthSchema,
            PreviewAppReportsGetPeriodWeekSchema,
            PreviewAppReportsGetPeriodDaySchema,
            PreviewAppReportsGetPeriodHourSchema,
          ]),
        ),
        active: t.Optional(t.Boolean()),
      }),
      t.Null(),
    ]),
  ),
  chartType: t.Optional(
    t.UnionEnum(
      ['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'],
      { default: undefined },
    ),
  ),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  groups: t.Optional(
    t.Array(
      t.Union([
        PreviewAppReportsGetGroupSchema,
        PreviewAppReportsGetGroupDateTimeSchema,
        PreviewAppReportsGetGroupDateSchema,
        PreviewAppReportsGetGroupTimeSchema,
      ]),
    ),
  ),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  filterCond: t.Optional(t.String()),
  aggregations: t.Optional(
    t.Array(
      t.Union([
        PreviewAppReportsGetRecordAggregationSchema,
        PreviewAppReportsGetFieldAggregationSchema,
      ]),
    ),
  ),
  sorts: t.Optional(t.Array(PreviewAppReportsGetSortSchema)),
})

export const PreviewAppReportsGetReportWithChartModeSchema = t.Object({
  periodicReport: t.Optional(
    t.Union([
      t.Object({
        period: t.Optional(
          t.Union([
            PreviewAppReportsGetPeriodYearSchema,
            PreviewAppReportsGetPeriodQuarterSchema,
            PreviewAppReportsGetPeriodMonthSchema,
            PreviewAppReportsGetPeriodWeekSchema,
            PreviewAppReportsGetPeriodDaySchema,
            PreviewAppReportsGetPeriodHourSchema,
          ]),
        ),
        active: t.Optional(t.Boolean()),
      }),
      t.Null(),
    ]),
  ),
  chartType: t.Optional(
    t.UnionEnum(
      ['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'],
      { default: undefined },
    ),
  ),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  groups: t.Optional(
    t.Array(
      t.Union([
        PreviewAppReportsGetGroupSchema,
        PreviewAppReportsGetGroupDateTimeSchema,
        PreviewAppReportsGetGroupDateSchema,
        PreviewAppReportsGetGroupTimeSchema,
      ]),
    ),
  ),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  chartMode: t.Optional(t.UnionEnum(['NORMAL', 'STACKED', 'PERCENTAGE'], { default: undefined })),
  filterCond: t.Optional(t.String()),
  aggregations: t.Optional(
    t.Array(
      t.Union([
        PreviewAppReportsGetRecordAggregationSchema,
        PreviewAppReportsGetFieldAggregationSchema,
      ]),
    ),
  ),
  sorts: t.Optional(t.Array(PreviewAppReportsGetSortSchema)),
})

export const PreviewAppReportsPutFieldAggregationSchema = t.Object({
  code: t.String({
    description:
      'The field code of the field to be used in the "Function" option.\nElements with **type** set to **SUM** or **AVERAGE** can specify the following fields:\n- **Number** fields\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nElements with **type** set to **MAX** or **MIN** can specify the following fields:\n- **Number** field\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Date & time) within tables\n- **Calculated** fields (Date) within tables\n- **Calculated** fields (Time) within tables\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Date** fields within tables\n- **Date and time** fields within tables\n- **Time** fields within tables\n- **Created datetime** fields within tables\n- **Updated datetime** fields within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nRequired for each element of the **reports.{graphname}.aggregations** parameter, except for elements with **type** set to **COUNT**.',
  }),
  type: t.UnionEnum(['SUM', 'AVERAGE', 'MAX', 'MIN'], {
    description:
      'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
    default: undefined,
  }),
})

export const PreviewAppReportsPutGroupSchema = t.Object({
  code: t.String({
    description:
      'The field code of the field used to determine the "Group by" option.\nRequired when specifying the **reports.{graphname}.groups** parameter.',
  }),
  per: t.Optional(
    t.UnionEnum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE'], {
      description:
        'The time unit used for the "Group by" option.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\n- **MINUTE**: by the minute\nThe following time units ​​can be specified for each field type set to **reports.{graphname}.groups[].code**:\n- Created datetime: All values\n- Updated datetime: All values\n- Date and time: All values\n- Date: **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**\n- Time: **HOUR** or **MINUTE**\nRequired if one of the fields above is specified in **reports.{graphname}.groups[].code**.',
      default: undefined,
    }),
  ),
})

export const PreviewAppReportsPutPeriodDaySchema = t.Object({
  time: t.String({
    description:
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  }),
  every: t.UnionEnum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'], {
    description:
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    default: undefined,
  }),
})

export const PreviewAppReportsPutPeriodHourSchema = t.Object({
  every: t.UnionEnum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'], {
    description:
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    default: undefined,
  }),
  minute: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The minute when the hourly Periodic Report will be generated.\nSet as "0", "10", "20", "30", "40" or "50".\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **HOUR**.',
  }),
})

export const PreviewAppReportsPutPeriodYearSchema = t.Object({
  month: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The month when the Periodic Report will be generated.\nSpecify the month as an integer, ranging from 1 (January) to 12 (December).\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**.',
  }),
  dayOfMonth: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
  }),
  time: t.String({
    description:
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  }),
  every: t.UnionEnum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'], {
    description:
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    default: undefined,
  }),
})

export const PreviewAppReportsPutPeriodQuarterSchema = t.Object({
  dayOfMonth: t.String({
    description:
      'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
  }),
  pattern: t.UnionEnum(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC'], {
    description:
      'The months when the quarterly Periodic Report will be generated.\n- **JAN_APR_JUL_OCT**: January, April, July, October\n- **FEB_MAY_AUG_NOV**: February, May, August, November\n- **MAR_JUN_SEP_DEC**: March, June, September, December\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER**.',
    default: undefined,
  }),
  time: t.String({
    description:
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  }),
  every: t.UnionEnum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'], {
    description:
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    default: undefined,
  }),
})

export const PreviewAppReportsPutPeriodMonthSchema = t.Object({
  dayOfMonth: t.String({
    description:
      'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
  }),
  time: t.String({
    description:
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  }),
  every: t.UnionEnum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'], {
    description:
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    default: undefined,
  }),
})

export const PreviewAppReportsPutPeriodWeekSchema = t.Object({
  dayOfWeek: t.UnionEnum(
    ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'],
    {
      description:
        'The day of the week when the Periodic Report will be generated.\n- **SUNDAY**\n- **MONDAY**\n- **TUESDAY**\n- **WEDNESDAY**\n- **THURSDAY**\n- **FRIDAY**\n- **SATURDAY**\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **WEEK**.',
      default: undefined,
    },
  ),
  time: t.String({
    description:
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  }),
  every: t.UnionEnum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'], {
    description:
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    default: undefined,
  }),
})

export const PreviewAppReportsPutPeriodicReportSchema = t.Object(
  {
    period: t.Optional(
      t.Union(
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
    active: t.Optional(
      t.Boolean({
        description:
          'The activation status of the "Periodic Reports" option.\n- `true`: Active\n- `false`: Inactive\nIf this parameter is ignored when creating a new Periodic Report, this value is set to true.\nIf this parameter is ignored when updating an existing Periodic Report, this value is not updated.',
      }),
    ),
  },
  {
    description:
      'An object containing the "Periodic Reports" options.\nIf the "Periodic Reports" option is active, no graph settings can be updated except for the following:\n- **reports.{graphname}.name**\n- **reports.{graphname}.index**\n- **reports.{graphname}.periodicReport.active**\nIf this parameter is ignored, no changes will be made to the "Periodic Reports" options.',
  },
)

export const PreviewAppReportsPutRecordAggregationSchema = t.Object({
  type: t.Literal('COUNT', {
    description:
      'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
  }),
})

export const PreviewAppReportsPutSortSchema = t.Object({
  by: t.UnionEnum(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3'], {
    description:
      'How the graph is sorted.\n- **TOTAL**: Total\n- **GROUP1**: Level 1\n- **GROUP2**: Level 2\n- **GROUP3**: Level 3\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
    default: undefined,
  }),
  order: t.UnionEnum(['ASC', 'DESC'], {
    description:
      'The order of sorting.\n- **ASC**: Ascending order\n- **DESC**: Descending order\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
    default: undefined,
  }),
})

export const PreviewAppReportsPutReportSchema = t.Object({
  periodicReport: t.Optional(PreviewAppReportsPutPeriodicReportSchema),
  chartType: t.UnionEnum(
    ['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'],
    {
      description:
        'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
      default: undefined,
    },
  ),
  name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 64,
      description:
        'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
    }),
  ),
  index: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
  }),
  groups: t.Optional(
    t.Array(PreviewAppReportsPutGroupSchema, {
      description:
        'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
    }),
  ),
  filterCond: t.Optional(
    t.String({
      description:
        'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
    }),
  ),
  aggregations: t.Optional(
    t.Array(
      t.Union([
        PreviewAppReportsPutRecordAggregationSchema,
        PreviewAppReportsPutFieldAggregationSchema,
      ]),
      {
        description:
          'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
      },
    ),
  ),
  sorts: t.Optional(
    t.Array(PreviewAppReportsPutSortSchema, {
      description:
        'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
    }),
  ),
})

export const PreviewAppReportsPutReportResultSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PreviewAppReportsPutReportWithChartModeSchema = t.Object({
  periodicReport: t.Optional(PreviewAppReportsPutPeriodicReportSchema),
  chartType: t.UnionEnum(
    ['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'],
    {
      description:
        'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
      default: undefined,
    },
  ),
  name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 64,
      description:
        'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
    }),
  ),
  index: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
  }),
  groups: t.Optional(
    t.Array(PreviewAppReportsPutGroupSchema, {
      description:
        'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
    }),
  ),
  chartMode: t.UnionEnum(['NORMAL', 'STACKED', 'PERCENTAGE'], {
    description:
      'The display mode of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **NORMAL**: Clustered graph or Non-stacked graph\n- **STACKED**: Stacked graph\n- **PERCENTAGE**: 100% stacked graph\nIf the **reports.{graphname}.chartType** parameter is set to **BAR** or **COLUMN**, **NORMAL** refers to "Clustered graph" display mode.\nIf the **reports.{graphname}.chartType** parameter is set to **AREA** or **SPLINE_AREA**, **NORMAL** refers to "Non-stacked graph" display mode.\nRequired when the **reports.{graphname}.chartType** parameter is set to **BAR**, **COLUMN**, **AREA**, or **SPLINE_AREA**.',
    default: undefined,
  }),
  filterCond: t.Optional(
    t.String({
      description:
        'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
    }),
  ),
  aggregations: t.Optional(
    t.Array(
      t.Union([
        PreviewAppReportsPutRecordAggregationSchema,
        PreviewAppReportsPutFieldAggregationSchema,
      ]),
      {
        description:
          'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
      },
    ),
  ),
  sorts: t.Optional(
    t.Array(PreviewAppReportsPutSortSchema, {
      description:
        'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
    }),
  ),
})

export const PreviewAppSettingsGetIconFileFormSchema = t.Object({
  file: t.Object({
    size: t.Optional(t.String()),
    name: t.Optional(t.String()),
    fileKey: t.String(),
    contentType: t.Optional(t.String()),
  }),
  type: t.UnionEnum(['FILE', 'PRESET'], { default: undefined }),
})

export const PreviewAppSettingsGetIconPresetFormSchema = t.Object({
  type: t.UnionEnum(['FILE', 'PRESET'], { default: undefined }),
  key: t.UnionEnum(
    [
      'APP1',
      'APP2',
      'APP3',
      'APP4',
      'APP5',
      'APP6',
      'APP7',
      'APP8',
      'APP9',
      'APP10',
      'APP11',
      'APP12',
      'APP13',
      'APP14',
      'APP15',
      'APP16',
      'APP17',
      'APP18',
      'APP19',
      'APP20',
      'APP21',
      'APP22',
      'APP23',
      'APP24',
      'APP25',
      'APP26',
      'APP27',
      'APP28',
      'APP29',
      'APP30',
      'APP31',
      'APP32',
      'APP33',
      'APP34',
      'APP35',
      'APP36',
      'APP37',
      'APP38',
      'APP39',
      'APP40',
      'APP41',
      'APP42',
      'APP43',
      'APP44',
      'APP45',
      'APP46',
      'APP47',
      'APP48',
      'APP49',
      'APP50',
      'APP51',
      'APP52',
      'APP53',
      'APP54',
      'APP55',
      'APP56',
      'APP57',
      'APP58',
      'APP59',
      'APP60',
      'APP61',
      'APP62',
      'APP63',
      'APP64',
      'APP65',
      'APP66',
      'APP67',
      'APP68',
      'APP69',
      'APP70',
      'APP71',
      'APP72',
      'APP73',
      'APP74',
      'APP75',
      'APP76',
      'APP77',
      'APP78',
      'APP79',
      'APP80',
      'APP81',
      'APP82',
      'APP83',
      'APP84',
      'APP85',
      'APP86',
      'APP87',
      'APP88',
      'APP89',
      'APP90',
    ],
    { default: undefined },
  ),
})

export const PreviewAppSettingsGetNumberPrecisionSchema = t.Object({
  roundingMode: t.Optional(t.UnionEnum(['HALF_EVEN', 'UP', 'DOWN'], { default: undefined })),
  decimalPlaces: t.Optional(t.String()),
  digits: t.Optional(t.String()),
})

export const PreviewAppSettingsGetTitleFieldSchema = t.Object({
  code: t.Optional(t.String()),
  selectionMode: t.UnionEnum(['AUTO', 'MANUAL'], { default: undefined }),
})

export const PreviewAppSettingsPutIconFileFormSchema = t.Object({
  file: t.Object(
    {
      size: t.Optional(t.String()),
      name: t.Optional(t.String()),
      fileKey: t.String({
        description:
          'The fileKey of the icon.\nTo attach a file, specify the fileKey responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nThe maximum file size limit is 800KB.\nRequired, if the `icon.type` parameter is set as `FILE`.',
      }),
      contentType: t.Optional(t.String()),
    },
    {
      description:
        'An object containing information of uploaded icon files.\nRequired, if the `icon.type` parameter is set as `FILE`.',
    },
  ),
  type: t.UnionEnum(['FILE', 'PRESET'], {
    description:
      'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
    default: undefined,
  }),
})

export const PreviewAppSettingsPutIconPresetFormSchema = t.Object({
  type: t.UnionEnum(['FILE', 'PRESET'], {
    description:
      'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
    default: undefined,
  }),
  key: t.UnionEnum(
    [
      'APP1',
      'APP2',
      'APP3',
      'APP4',
      'APP5',
      'APP6',
      'APP7',
      'APP8',
      'APP9',
      'APP10',
      'APP11',
      'APP12',
      'APP13',
      'APP14',
      'APP15',
      'APP16',
      'APP17',
      'APP18',
      'APP19',
      'APP20',
      'APP21',
      'APP22',
      'APP23',
      'APP24',
      'APP25',
      'APP26',
      'APP27',
      'APP28',
      'APP29',
      'APP30',
      'APP31',
      'APP32',
      'APP33',
      'APP34',
      'APP35',
      'APP36',
      'APP37',
      'APP38',
      'APP39',
      'APP40',
      'APP41',
      'APP42',
      'APP43',
      'APP44',
      'APP45',
      'APP46',
      'APP47',
      'APP48',
      'APP49',
      'APP50',
      'APP51',
      'APP52',
      'APP53',
      'APP54',
      'APP55',
      'APP56',
      'APP57',
      'APP58',
      'APP59',
      'APP60',
      'APP61',
      'APP62',
      'APP63',
      'APP64',
      'APP65',
      'APP66',
      'APP67',
      'APP68',
      'APP69',
      'APP70',
      'APP71',
      'APP72',
      'APP73',
      'APP74',
      'APP75',
      'APP76',
      'APP77',
      'APP78',
      'APP79',
      'APP80',
      'APP81',
      'APP82',
      'APP83',
      'APP84',
      'APP85',
      'APP86',
      'APP87',
      'APP88',
      'APP89',
      'APP90',
    ],
    {
      description:
        'The key identifier of the icon.\nRequired, if the `icon.type` parameter is set as `PRESET`.\nPreset icons have key identifiers that can be obtained using the following API:\n[Get General Settings](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-general-settings/)',
      default: undefined,
    },
  ),
})

export const PreviewAppSettingsPutNumberPrecisionSchema = t.Object({
  roundingMode: t.Optional(
    t.UnionEnum(['HALF_EVEN', 'UP', 'DOWN'], {
      description:
        'The **Rounding** setting\n- `HALF_EVEN`: Round to nearest even number\n- `UP`: Round up\n- `DOWN`: Round down',
      default: undefined,
    }),
  ),
  decimalPlaces: t.Optional(
    t.Number({
      description:
        'The **Number of Decimal Places to Round** setting.\nSpecify an integer from 0 to 10.',
    }),
  ),
  digits: t.Optional(
    t.Number({
      description: 'The **Total Number of Digits** setting.\nSpecify an integer from 1 to 30.',
    }),
  ),
})

export const PreviewAppSettingsPutTitleFieldSchema = t.Object({
  code: t.Optional(
    t.String({
      description:
        'The field code of the field used as the title of the record. Required, if `MANUAL` is set for the `titleField.selectionMode` parameter.',
    }),
  ),
  selectionMode: t.UnionEnum(['AUTO', 'MANUAL'], {
    description:
      'The option of **The field to be used as the record title** settings.\n- `AUTO`: The **Set automatically** option.\n- `MANUAL`: The **Set manually** option.\nRequired if `titleField` is specified.',
    default: undefined,
  }),
})

export const PreviewAppStatusGetExecutableUserEntityFormSchema = t.Object({
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.String()),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], { default: undefined }),
      ),
    }),
  ),
})

export const PreviewAppStatusGetActionFormSchema = t.Object({
  name: t.Optional(t.String()),
  executableUser: t.Optional(
    t.Object({ entities: t.Optional(t.Array(PreviewAppStatusGetExecutableUserEntityFormSchema)) }),
  ),
  from: t.Optional(t.String()),
  to: t.Optional(t.String()),
  filterCond: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const PreviewAppStatusGetAssigneeEntityFormSchema = t.Object({
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.Union([t.String(), t.Null()])),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY', 'CREATOR', 'CUSTOM_FIELD'], {
          default: undefined,
        }),
      ),
    }),
  ),
})

export const PreviewAppStatusGetStateFormSchema = t.Object({
  instructions: t.Optional(t.String()),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  assignee: t.Optional(
    t.Object({
      entities: t.Optional(t.Array(PreviewAppStatusGetAssigneeEntityFormSchema)),
      type: t.Optional(t.UnionEnum(['ONE', 'ALL', 'ANY'], { default: undefined })),
    }),
  ),
})

export const PreviewAppStatusPutExecutableUserEntityFormSchema = t.Object({
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Object({
    code: t.Optional(t.String()),
    type: t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], { default: undefined }),
  }),
})

export const PreviewAppStatusPutActionFormSchema = t.Object({
  name: t.String({
    minLength: 1,
    maxLength: 64,
    description:
      'The Action name.\nThe maximum length is 64 characters.\nRequired, if setting the `actions` parameter.',
  }),
  executableUser: t.Optional(
    t.Object({ entities: t.Array(PreviewAppStatusPutExecutableUserEntityFormSchema) }),
  ),
  from: t.String({
    minLength: 1,
    maxLength: 64,
    description:
      'The Status name before taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
  }),
  to: t.String({
    minLength: 1,
    maxLength: 64,
    description:
      'The Status name after taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
  }),
  filterCond: t.Optional(
    t.String({
      description:
        'The branch criteria of the action, specified as a query.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
    }),
  ),
  type: t.Optional(t.UnionEnum(['PRIMARY', 'SECONDARY'], { default: undefined })),
})

export const PreviewAppStatusPutAssigneeEntityFormSchema = t.Object({
  includeSubs: t.Optional(
    t.Boolean({
      description:
        'The **Include affiliated departments** settings of the department.\n- `true`: Affiliated departments are included as Assignees\n- `false`: Affiliated departments are not included as Assignees\nIf omitted, this value is false.',
    }),
  ),
  entity: t.Object(
    {
      code: t.Optional(
        t.String({
          description:
            "The code of the Assignee.\nTo specify guest space users, add the string `guest/` before the guest's log in name.\nIf `FIELD_ENTITY` is specified for the `entity.type`, state the field code of the following fields:\n- Created by\n- Updated by\n- User selection\n- Department selection\n- Group selection\nIf `CUSTOM_FIELD` is specified for `entity.type`, state the field code of the Custom Field.\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nIf `CREATOR` is specified for `entity.type`, ignore this parameter.",
        }),
      ),
      type: t.UnionEnum(
        ['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY', 'CREATOR', 'CUSTOM_FIELD'],
        {
          description:
            'The entity type of the Assignee.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User/Group/Department selection field\n- `CREATOR`: Created by field\n- `CUSTOM_FIELD`: A Custom Field\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nRequired, for each entity stated.\nDepartments cannot be specified in guest space Apps.',
          default: undefined,
        },
      ),
    },
    {
      description:
        'An object containing user data of the Assignees.\nRequired, if setting the `entities` parameter.',
    },
  ),
})

export const PreviewAppStatusPutStateFormSchema = t.Object(
  {
    instructions: t.Optional(
      t.String({
        maxLength: 10000,
        description:
          'The assignee instructions of the status.\nThe maximum limit is 10,000 characters.\nIf ignored, the following applies:\n- Updating an existing status: The current instructions are not changed.\n- Adding a new status: An empty string is set.',
      }),
    ),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description:
          'The status name.\nThe maximum length is 64 characters.\nRequired, if stating a new status for `{status_name}`. In this case, state the same value used for `{status_name}`.',
      }),
    ),
    index: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The display order (ascending from 0) of the Status, when listed with the other statuses. Required, if setting the `{status_name}` parameter.',
    }),
    assignee: t.Optional(
      t.Object(
        {
          entities: t.Array(PreviewAppStatusPutAssigneeEntityFormSchema, {
            description:
              'An array listing data of the Assignees.\nRequired, if setting the `{status_name}.assignee` parameter.',
          }),
          type: t.UnionEnum(['ONE', 'ALL', 'ANY'], {
            description:
              'The Assignee List type of the Status.\n- `ONE` : User chooses one assignee from the list to take action\n- `ALL` : All Assignees in the list must take action\n- `ANY` : One assignee in the list must take action\nRequired, if setting the `{status_name}.assignee` parameter.',
            default: undefined,
          }),
        },
        { description: 'An object containing data of the Assignee settings.' },
      ),
    ),
  },
  {
    description:
      'An object containing the settings of each status.\n- To add a new status, specify a status name that does not exist.\n- To update a status, specify the name of the status to be updated.\n- To delete a status, omit it from `states`.\nA new status cannot be added as the first status. To change the first status, rename the existing one.',
  },
)

export const PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema = t.Object({
  date: t.Optional(t.String()),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sort: t.Optional(t.String()),
  title: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['LIST', 'CALENDAR', 'CUSTOM'], { default: undefined })),
  filterCond: t.Optional(t.String()),
  builtinType: t.Optional(t.Literal('ASSIGNEE')),
})

export const PreviewAppViewsGetBuiltinListViewOutputFormSchema = t.Object({
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sort: t.Optional(t.String()),
  fields: t.Optional(t.Array(t.String())),
  type: t.Optional(t.UnionEnum(['LIST', 'CALENDAR', 'CUSTOM'], { default: undefined })),
  filterCond: t.Optional(t.String()),
  builtinType: t.Optional(t.Literal('ASSIGNEE')),
})

export const PreviewAppViewsGetCalendarViewOutputFormSchema = t.Object({
  date: t.Optional(t.String()),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sort: t.Optional(t.String()),
  title: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['LIST', 'CALENDAR', 'CUSTOM'], { default: undefined })),
  filterCond: t.Optional(t.String()),
})

export const PreviewAppViewsGetCustomViewOutputFormSchema = t.Object({
  pager: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  html: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sort: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['LIST', 'CALENDAR', 'CUSTOM'], { default: undefined })),
  filterCond: t.Optional(t.String()),
  device: t.Optional(t.UnionEnum(['DESKTOP', 'ANY'], { default: undefined })),
})

export const PreviewAppViewsGetListViewOutputFormSchema = t.Object({
  name: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sort: t.Optional(t.String()),
  fields: t.Optional(t.Array(t.String())),
  type: t.Optional(t.UnionEnum(['LIST', 'CALENDAR', 'CUSTOM'], { default: undefined })),
  filterCond: t.Optional(t.String()),
})

export const PreviewAppViewsPutCalendarViewFormSchema = t.Object({
  date: t.Optional(
    t.String({
      description:
        'Used for Calendar Views.\nThe field to be used as the **Date Field** of the Calendar View.\nSpecify a date type field by their field code.\nIf ignored, the Updated datetime field will be set.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
    }),
  ),
  index: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
  }),
  sort: t.Optional(
    t.String({
      description:
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    }),
  ),
  title: t.Optional(
    t.String({
      description:
        'Used for Calendar views.\nThe field to be used as the **Title Field** of the Calendar View.\nSpecify a text type field by their field code.\nIf ignored, the Record number field will be set.',
    }),
  ),
  type: t.UnionEnum(['LIST', 'CALENDAR', 'CUSTOM'], {
    description:
      'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    default: undefined,
  }),
  filterCond: t.Optional(
    t.String({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
    }),
  ),
  builtinType: t.Optional(t.Literal('ASSIGNEE')),
})

export const PreviewAppViewsPutCustomViewFormSchema = t.Object({
  pager: t.Optional(
    t.Boolean({
      description:
        'Used for Custom Views.\nThe pagination settings.\nSpecify one of the following:\n- `true`: Enable (default)\n- `false`: Disable',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
    }),
  ),
  index: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
  }),
  html: t.Optional(
    t.String({ description: 'Used for Custom Views.\nThe HTML code to set for the Custom View.' }),
  ),
  sort: t.Optional(
    t.String({
      description:
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    }),
  ),
  type: t.UnionEnum(['LIST', 'CALENDAR', 'CUSTOM'], {
    description:
      'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    default: undefined,
  }),
  filterCond: t.Optional(
    t.String({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
    }),
  ),
  device: t.Optional(
    t.UnionEnum(['DESKTOP', 'ANY'], {
      description:
        'Used for Custom Views.\nThe scope of where the view is displayed.\nIf this parameter is not specified, the default is `DESKTOP`. If view settings are updated without specifying this parameter, this parameter does not change.\n- `DESKTOP`: Display only on desktop\n- `ANY`: Display on both desktop and mobile',
      default: undefined,
    }),
  ),
  builtinType: t.Optional(t.Literal('ASSIGNEE')),
})

export const PreviewAppViewsPutListViewFormSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
    }),
  ),
  index: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
  }),
  sort: t.Optional(
    t.String({
      description:
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    }),
  ),
  fields: t.Optional(
    t.Array(t.String(), {
      description:
        'Used for List Views.\nThe list of fields to be displayed in the list. Specify fields by their field codes.\nThis parameter is required, if adding a new List View.',
    }),
  ),
  type: t.UnionEnum(['LIST', 'CALENDAR', 'CUSTOM'], {
    description:
      'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    default: undefined,
  }),
  filterCond: t.Optional(
    t.String({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
    }),
  ),
  builtinType: t.Optional(t.Literal('ASSIGNEE')),
})

export const PreviewAppViewsPutResultSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PreviewFieldAclGetEntityRightSchema = t.Object({
  accessibility: t.Optional(t.UnionEnum(['WRITE', 'READ', 'NONE'], { default: undefined })),
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.String()),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], { default: undefined }),
      ),
    }),
  ),
})

export const PreviewFieldAclGetRightSchema = t.Object({
  code: t.Optional(t.String()),
  entities: t.Optional(t.Array(PreviewFieldAclGetEntityRightSchema)),
})

export const PreviewFieldAclPutFieldRightEntitySchema = t.Object({
  accessibility: t.UnionEnum(['WRITE', 'READ', 'NONE'], {
    description:
      'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
    default: undefined,
  }),
  includeSubs: t.Optional(
    t.Boolean({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    }),
  ),
  entity: t.Object(
    {
      code: t.Optional(
        t.String({
          description:
            "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
        }),
      ),
      type: t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], {
        description:
          'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
        default: undefined,
      }),
    },
    { description: 'An object containing data of the entity the permission is granted to.' },
  ),
})

export const PreviewFieldAclPutRightSchema = t.Object({
  code: t.String({ description: 'The field code of the field to set permissions around.' }),
  entities: t.Array(PreviewFieldAclPutFieldRightEntitySchema, {
    description:
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
  }),
})

export const PreviewFormGetBultinPropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
})

export const PreviewFormGetCalcSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  unit: t.Optional(t.Union([t.String(), t.Null()])),
  expression: t.Optional(t.String()),
  code: t.Optional(t.String()),
  format: t.Optional(
    t.UnionEnum(
      ['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'],
      { default: undefined },
    ),
  ),
  unitPosition: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  displayScale: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  hideExpression: t.Optional(t.Boolean()),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetDateSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  defaultExpression: t.Optional(t.Union([t.String(), t.Null()])),
  unique: t.Optional(t.Boolean()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetDatetimeSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  defaultExpression: t.Optional(t.Union([t.String(), t.Null()])),
  unique: t.Optional(t.Boolean()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetDecimalSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  maxValue: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  unitPosition: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
  minValue: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  unit: t.Optional(t.Union([t.String(), t.Null()])),
  unique: t.Optional(t.Boolean()),
  displayScale: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  digit: t.Optional(t.Boolean()),
})

export const PreviewFormGetEditorSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetFileSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetGroupSelectSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetLabelPropertiesSchema = t.Object({
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
})

export const PreviewFormGetLayoutPropertiesSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
})

export const PreviewFormGetLinkSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  protocol: t.Optional(t.UnionEnum(['WEB', 'CALL', 'MAIL'], { default: undefined })),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  minLength: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  unique: t.Optional(t.Boolean()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  maxLength: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetLookupSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  relatedApp: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetMultipleLineTextSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetMultipleSelectSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  options: t.Optional(t.Array(t.String())),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetOrganizationSelectSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetReferenceTableLayoutPropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  relatedApp: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
})

export const PreviewFormGetSingleLineTextSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  expression: t.Optional(t.String()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  minLength: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  unique: t.Optional(t.Boolean()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  maxLength: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  hideExpression: t.Optional(t.Boolean()),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetSingleSelectSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  options: t.Optional(t.Array(t.String())),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetSpacerPropertiesSchema = t.Object({
  elementId: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
})

export const PreviewFormGetTimeSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  defaultValue: t.Optional(t.Union([t.String(), t.Null()])),
  defaultExpression: t.Optional(t.Union([t.String(), t.Null()])),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetUserSelectSimplePropertiesSchema = t.Object({
  noLabel: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  label: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      [
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ],
      { default: undefined },
    ),
  ),
  required: t.Optional(t.Boolean()),
})

export const PreviewFormGetSubTableLayoutPropertiesSchema = t.Recursive((Self) =>
  t.Object({
    noLabel: t.Optional(t.Boolean()),
    code: t.Optional(t.String()),
    label: t.Optional(t.String()),
    fields: t.Optional(
      t.Array(
        t.Union([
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
          Self,
          PreviewFormGetSpacerPropertiesSchema,
        ]),
      ),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'LABEL',
          'SPACER',
          'HR',
          'CREATED_TIME',
          'CREATOR',
          'DATE',
          'DATETIME',
          'NUMBER',
          'CALC',
          'RICH_TEXT',
          'FILE',
          'UPDATED_TIME',
          'MODIFIER',
          'CHECK_BOX',
          'MULTI_LINE_TEXT',
          'MULTI_SELECT',
          'RECORD_NUMBER',
          'RADIO_BUTTON',
          'SINGLE_LINE_TEXT',
          'DROP_DOWN',
          'SUBTABLE',
          'TIME',
          'USER_SELECT',
          'ORGANIZATION_SELECT',
          'GROUP_SELECT',
          'REFERENCE_TABLE',
          'LINK',
        ],
        { default: undefined },
      ),
    ),
  }),
)

export const PreviewRecordAclGetEntityRightSchema = t.Object({
  viewable: t.Optional(t.Boolean()),
  editable: t.Optional(t.Boolean()),
  deletable: t.Optional(t.Boolean()),
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.String()),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], { default: undefined }),
      ),
    }),
  ),
})

export const PreviewRecordAclGetRightSchema = t.Object({
  entities: t.Optional(t.Array(PreviewRecordAclGetEntityRightSchema)),
  filterCond: t.Optional(t.String()),
})

export const PreviewRecordAclPutEntityRightFormSchema = t.Object({
  viewable: t.Optional(
    t.Boolean({
      description:
        'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
    }),
  ),
  editable: t.Optional(
    t.Boolean({
      description:
        'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    }),
  ),
  deletable: t.Optional(
    t.Boolean({
      description:
        'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    }),
  ),
  includeSubs: t.Optional(
    t.Boolean({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    }),
  ),
  entity: t.Object(
    {
      code: t.Optional(
        t.String({
          description:
            'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
        }),
      ),
      type: t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], {
        description:
          'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
        default: undefined,
      }),
    },
    { description: 'An object containing data of the entity the permissions are granted to.' },
  ),
})

export const PreviewRecordAclPutRightFormSchema = t.Object({
  entities: t.Array(PreviewRecordAclPutEntityRightFormSchema, {
    description:
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
  }),
  filterCond: t.Optional(
    t.String({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
    }),
  ),
})

export const RadioButtonSimpleValueSchema = t.Object(
  { type: t.Literal('RADIO_BUTTON'), value: t.Optional(t.String()) },
  { example: { type: 'RADIO_BUTTON', value: 'Choice 3' }, description: 'Radio button' },
)

export const RawRecordIdSimpleValueSchema = t.Object(
  { type: t.Literal('__ID__'), value: t.Optional(t.String()) },
  { example: { type: '__ID__', value: '3' }, description: 'Record ID' },
)

export const RecordAclGetEntityRightSchema = t.Object({
  viewable: t.Optional(t.Boolean()),
  editable: t.Optional(t.Boolean()),
  deletable: t.Optional(t.Boolean()),
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(
    t.Object({
      code: t.Optional(t.String()),
      type: t.Optional(
        t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], { default: undefined }),
      ),
    }),
  ),
})

export const RecordAclGetRightSchema = t.Object({
  entities: t.Optional(t.Array(RecordAclGetEntityRightSchema)),
  filterCond: t.Optional(t.String()),
})

export const RecordAclPutEntityRightFormSchema = t.Object({
  viewable: t.Optional(
    t.Boolean({
      description:
        'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
    }),
  ),
  editable: t.Optional(
    t.Boolean({
      description:
        'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    }),
  ),
  deletable: t.Optional(
    t.Boolean({
      description:
        'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    }),
  ),
  includeSubs: t.Optional(
    t.Boolean({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    }),
  ),
  entity: t.Object(
    {
      code: t.Optional(
        t.String({
          description:
            'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
        }),
      ),
      type: t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'], {
        description:
          'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
        default: undefined,
      }),
    },
    { description: 'An object containing data of the entity the permissions are granted to.' },
  ),
})

export const RecordAclPutRightFormSchema = t.Object({
  entities: t.Array(RecordAclPutEntityRightFormSchema, {
    description:
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
  }),
  filterCond: t.Optional(
    t.String({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
    }),
  ),
})

export const RecordCommentPostMentionFormSchema = t.Object({
  code: t.String({
    description:
      'The code of the user, group or organization that will be mentioned.\nThe maximum number of mentions is 10.\nMentioned users will be displayed at the start of the comment text when the API succeeds.\nWhen specifying a guest user as the recipient, the `code` parameter must include the prefix `guest/` followed by the login email address.',
  }),
  type: t.UnionEnum(['USER', 'ORGANIZATION', 'GROUP'], {
    description:
      'The type of the mentioned target.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department',
    default: undefined,
  }),
})

export const RecordCommentsGetMentionOutputFormSchema = t.Object({
  code: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['USER', 'ORGANIZATION', 'GROUP'], { default: undefined })),
})

export const RecordCommentsGetCommentOutputFormSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  creator: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
  mentions: t.Optional(t.Array(RecordCommentsGetMentionOutputFormSchema)),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  text: t.Optional(t.String()),
})

export const RecordIdSimpleValueSchema = t.Object(
  { type: t.Literal('RECORD_NUMBER'), value: t.Optional(t.String()) },
  { example: { type: 'RECORD_NUMBER', value: '7' }, description: 'Record number' },
)

export const RevisionSimpleValueSchema = t.Object(
  { type: t.Literal('__REVISION__'), value: t.Optional(t.String()) },
  { example: { type: '__REVISION__', value: '9' }, description: 'Revision' },
)

export const SingleLineTextSimpleValueSchema = t.Object(
  { type: t.Literal('SINGLE_LINE_TEXT'), value: t.Optional(t.String()) },
  { example: { type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone' }, description: 'Text' },
)

export const SingleSelectSimpleValueSchema = t.Object(
  { type: t.Literal('DROP_DOWN'), value: t.Optional(t.Union([t.String(), t.Null()])) },
  { example: { type: 'DROP_DOWN', value: 'Choice 1' }, description: 'Drop-down' },
)

export const StatusAssigneeSimpleValueSchema = t.Object(
  { type: t.Literal('STATUS_ASSIGNEE'), value: t.Array(UserEntitySimpleValueSchema) },
  {
    example: { type: 'STATUS_ASSIGNEE', value: [{ code: 'john-d', name: 'John Doe' }] },
    description: 'Assignee (Assignee of the process management status)',
  },
)

export const StatusSimpleValueSchema = t.Object(
  { type: t.Literal('STATUS'), value: t.Optional(t.String()) },
  {
    example: { type: 'STATUS', value: 'Not started' },
    description: 'Status (Process management status)',
  },
)

export const TimeSimpleValueSchema = t.Object(
  { type: t.Literal('TIME'), value: t.Optional(t.Union([t.String(), t.Null()])) },
  { example: { type: 'TIME', value: '09:00' }, description: 'Time' },
)

export const UserSelectSimpleValueSchema = t.Object(
  { type: t.Literal('USER_SELECT'), value: t.Array(UserEntitySimpleValueSchema) },
  {
    example: {
      type: 'USER_SELECT',
      value: [
        { code: 'john-d', name: 'John Doe' },
        { code: 'jane-r', name: 'Jane Roe' },
      ],
    },
    description: 'User selection',
  },
)

const SimpleRowValueModule = t.Module({
  SimpleRowValue: t.Object({
    id: t.Optional(t.String()),
    value: t.Optional(t.Record(t.String(), t.Ref('RecordObject'))),
  }),
  SimpleTableValue: t.Object(
    { type: t.Literal('SUBTABLE'), value: t.Optional(t.Array(t.Ref('SimpleRowValue'))) },
    {
      example: {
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
      description: 'Table',
    },
  ),
  RecordObject: t.Union([
    CalcSimpleValueSchema,
    CategorySimpleValueSchema,
    CheckBoxSimpleValueSchema,
    CreatedTimeSimpleValueSchema,
    CreatorSimpleValueSchema,
    DateSimpleValueSchema,
    DatetimeSimpleValueSchema,
    DecimalSimpleValueSchema,
    EditorSimpleValueSchema,
    FileSimpleValueSchema,
    GroupSelectSimpleValueSchema,
    LinkSimpleValueSchema,
    ModifiedAtSimpleValueSchema,
    ModifierSimpleValueSchema,
    MultipleLineTextSimpleValueSchema,
    MultipleSelectSimpleValueSchema,
    OrganizationSelectSimpleValueSchema,
    RadioButtonSimpleValueSchema,
    RawRecordIdSimpleValueSchema,
    RecordIdSimpleValueSchema,
    RevisionSimpleValueSchema,
    t.Ref('SimpleTableValue'),
    SingleLineTextSimpleValueSchema,
    SingleSelectSimpleValueSchema,
    StatusAssigneeSimpleValueSchema,
    StatusSimpleValueSchema,
    TimeSimpleValueSchema,
    UserSelectSimpleValueSchema,
  ]),
})

export const SimpleRowValueSchema = SimpleRowValueModule.Import('SimpleRowValue')

export const SimpleTableValueSchema = SimpleRowValueModule.Import('SimpleTableValue')

export const RecordObjectSchema = SimpleRowValueModule.Import('RecordObject')

export const RecordPutUpdateKeySchema = t.Object({
  field: t.String({
    description: 'The field code of the unique key.\nRequired, if _updateKey_ will be specified.',
  }),
  value: t.String({
    maxLength: 64,
    description: 'The value of the unique key.\nRequired, if _updateKey_ will be specified.',
  }),
})

export const RecordsAclEvaluateGetFieldSchema = t.Object({
  viewable: t.Optional(t.Boolean()),
  editable: t.Optional(t.Boolean()),
})

export const RecordsAclEvaluateGetRightSchema = t.Object({
  record: t.Optional(
    t.Object({
      viewable: t.Optional(t.Boolean()),
      editable: t.Optional(t.Boolean()),
      deletable: t.Optional(t.Boolean()),
    }),
  ),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  fields: t.Optional(t.Record(t.String(), RecordsAclEvaluateGetFieldSchema)),
})

export const RecordsPutRecordBeanSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  revision: t.Optional(t.String()),
})

export const RecordsPutUpdateKeySchema = t.Object(
  {
    field: t.String({
      description: 'The field code of the unique key. Required, if `updateKey` will be specified.',
    }),
    value: t.String({
      maxLength: 64,
      description: 'The value of the unique key. Required, if `updateKey` will be specified.',
    }),
  },
  {
    description:
      'The unique key of the record to be updated. Required, if `id` will not be specified.\nFields that can be specified:\n- Text fields, with the **Prohibit duplicate values** option turned on\n- Number fields, with the **Prohibit duplicate values** option turned on\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record',
  },
)

export const RecordsPutRecordFormSchema = t.Object({
  updateKey: t.Optional(RecordsPutUpdateKeySchema),
  record: t.Optional(
    t.Record(t.String(), RecordWritableObjectSchema, {
      description:
        'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
    }),
  ),
  id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The Record ID of the record to be updated. Required, if `updateKey` will not be specified.\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record. The specified ID will be ignored, and a new ID will be set to the new record.',
    }),
  ),
  revision: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The expected revision number. If the value does not match, an error will occur and all records will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
    }),
  ),
})

export const RecordsPutUpsertRecordBeanSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  operation: t.Optional(t.UnionEnum(['INSERT', 'UPDATE'], { default: undefined })),
  revision: t.Optional(t.String()),
})

export const RecordsStatusPutRecordsStatusPutFormRecordSchema = t.Object({
  action: t.String({
    description:
      'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
  }),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Record ID.' }),
  assignee: t.Optional(
    t.String({ description: "The next Assignee. Specify the Assignee's log in name." }),
  ),
  revision: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
    }),
  ),
})

export const RecordsStatusPutRecordsStatusPutOutputFormRecordSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  revision: t.Optional(t.String()),
})

export const SearchPostFieldSchema = t.Object({
  code: t.Optional(t.String()),
  label: t.Optional(t.String()),
})

export const SearchPostHitSchema = t.Object({
  messageComment: t.Optional(
    t.Object({
      createdAt: t.Optional(t.Date()),
      creator: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
      recipient: t.Optional(
        t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) }),
      ),
      commentId: t.Optional(t.String()),
    }),
  ),
  attachment: t.Optional(
    t.Object({
      createdAt: t.Optional(t.Union([t.Date(), t.Null()])),
      creator: t.Optional(
        t.Union([
          t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) }),
          t.Null(),
        ]),
      ),
      name: t.Optional(t.String()),
      fileKey: t.Optional(t.String()),
      attachedTo: t.Optional(
        t.UnionEnum(
          ['RECORD', 'SPACE', 'THREAD', 'THREAD_COMMENT', 'PEOPLE_COMMENT', 'MESSAGE_COMMENT'],
          { default: undefined },
        ),
      ),
    }),
  ),
  snippets: t.Optional(t.Array(t.String())),
  record: t.Optional(
    t.Object({
      recordId: t.Optional(t.String()),
      spaceName: t.Optional(t.Union([t.String(), t.Null()])),
      recordTitle: t.Optional(t.String()),
      createdAt: t.Optional(t.Union([t.Date(), t.Null()])),
      spaceId: t.Optional(t.Union([t.String(), t.Null()])),
      creator: t.Optional(
        t.Union([
          t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) }),
          t.Null(),
        ]),
      ),
      matchedFields: t.Optional(t.Array(SearchPostFieldSchema)),
      appName: t.Optional(t.String()),
      appId: t.Optional(t.String()),
    }),
  ),
  threadComment: t.Optional(
    t.Object({
      spaceName: t.Optional(t.String()),
      threadId: t.Optional(t.String()),
      spaceId: t.Optional(t.String()),
      createdAt: t.Optional(t.Date()),
      creator: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
      replyId: t.Optional(t.Union([t.String(), t.Null()])),
      commentId: t.Optional(t.String()),
      threadName: t.Optional(t.String()),
    }),
  ),
  peopleComment: t.Optional(
    t.Object({
      owner: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
      createdAt: t.Optional(t.Date()),
      creator: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
      replyId: t.Optional(t.Union([t.String(), t.Null()])),
      commentId: t.Optional(t.String()),
    }),
  ),
  recordComment: t.Optional(
    t.Object({
      recordId: t.Optional(t.String()),
      spaceName: t.Optional(t.Union([t.String(), t.Null()])),
      recordTitle: t.Optional(t.String()),
      createdAt: t.Optional(t.Date()),
      spaceId: t.Optional(t.Union([t.String(), t.Null()])),
      creator: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
      appName: t.Optional(t.String()),
      appId: t.Optional(t.String()),
      commentId: t.Optional(t.String()),
    }),
  ),
  thread: t.Optional(
    t.Object({
      spaceName: t.Optional(t.String()),
      threadId: t.Optional(t.String()),
      spaceId: t.Optional(t.String()),
      createdAt: t.Optional(t.Date()),
      creator: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
      threadName: t.Optional(t.String()),
    }),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
        'RECORD',
        'RECORD_COMMENT',
        'SPACE',
        'THREAD',
        'THREAD_COMMENT',
        'PEOPLE_COMMENT',
        'MESSAGE_COMMENT',
        'ATTACHMENT',
      ],
      { default: undefined },
    ),
  ),
  url: t.Optional(t.String()),
  space: t.Optional(
    t.Object({
      spaceName: t.Optional(t.String()),
      spaceId: t.Optional(t.String()),
      createdAt: t.Optional(t.Date()),
      creator: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
    }),
  ),
})

export const SearchPostQueryFormSchema = t.Object({
  keywords: t.Array(t.String(), {
    description:
      'An array of keywords.\nSpecify between 1 and 20 keywords.\nEach keyword must be between 1 and 50 characters.\nThe maximum limit is 20 keywords across the entire `query`. The request will fail if this limit is exceeded.',
  }),
  operator: t.UnionEnum(['AND', 'OR', 'NOT'], {
    description:
      'How the search condition is evaluated.\nSpecify one of the following values:\n- `AND`: Returns data that contains all keywords.\n- `OR`: Returns data that contains any of the keywords.\n- `NOT`: Returns data that does not contain the keywords.\nThe search result will be empty if `query` contains no conditions that use `AND` or `OR`.',
    default: undefined,
  }),
})

export const SearchPostScopeFormSchema = t.Object({
  codes: t.Optional(
    t.Array(t.String(), {
      description:
        'The log in names of users.\nThe maximum limit is 20 log in names.\nIf `scopes[].scope` is `PEOPLE` or `MESSAGE`, specify the log in names of People owners or Message partners. This limits the search scope to those People or Messages. If ignored, all People or all Messages are searched.\nThis parameter cannot be specified if `scopes[].scope` is `APP` or `SPACE`.',
    }),
  ),
  scope: t.UnionEnum(['SPACE', 'APP', 'PEOPLE', 'MESSAGE'], {
    description:
      'The type of search scope.\nSpecify one of the following values:\n- `APP`: Apps\n- `SPACE`: Spaces\n- `PEOPLE`: People\n- `MESSAGE`: Messages\nRequired if `scopes` is specified.',
    default: undefined,
  }),
  ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description:
        'The App IDs or Space IDs.\nThe maximum limit is 20 IDs.\nIf `scopes[].scope` is `APP` or `SPACE`, specify App IDs or Space IDs to limit the search scope to those Apps or Spaces. If ignored, all Apps or all Spaces are searched.\nThis parameter cannot be specified if `scopes[].scope` is `PEOPLE` or `MESSAGE`.',
    }),
  ),
})

export const SpaceGetAttachedAppSchema = t.Object({
  threadId: t.Optional(t.String()),
  createdAt: t.Optional(t.Date()),
  creator: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
  code: t.Optional(t.String()),
  modifiedAt: t.Optional(t.Date()),
  appId: t.Optional(t.String()),
  modifier: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
})

export const SpaceMembersGetGroupBeanSchema = t.Object({
  isAdmin: t.Optional(t.Boolean()),
  entity: t.Optional(t.Object({ code: t.Optional(t.String()), type: t.Optional(t.String()) })),
})

export const SpaceMembersGetOrganizationBeanSchema = t.Object({
  isAdmin: t.Optional(t.Boolean()),
  includeSubs: t.Optional(t.Boolean()),
  entity: t.Optional(t.Object({ code: t.Optional(t.String()), type: t.Optional(t.String()) })),
})

export const SpaceMembersGetUserBeanSchema = t.Object({
  isImplicit: t.Optional(t.Boolean()),
  isAdmin: t.Optional(t.Boolean()),
  entity: t.Optional(t.Object({ code: t.Optional(t.String()), type: t.Optional(t.String()) })),
})

export const SpaceMembersPutMemberFormSchema = t.Object({
  isAdmin: t.Optional(
    t.Boolean({
      description:
        'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is false.',
    }),
  ),
  includeSubs: t.Optional(
    t.Boolean({
      description:
        'The "Include Affiliated Departments" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is false.',
    }),
  ),
  entity: t.Object(
    {
      code: t.String({ description: 'The code of the entity.' }),
      type: t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION'], {
        description:
          'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
        default: undefined,
      }),
    },
    {
      description: 'The entity information of the Space member.\nGuest users cannot be specified.',
    },
  ),
})

export const SpacesStatisticsGetSpaceFormSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  creator: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
  isGuest: t.Optional(t.Boolean()),
  modifiedAt: t.Optional(t.Date()),
  memberCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  modifier: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
  name: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  isPrivate: t.Optional(t.Boolean()),
  administratorCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SpaceThreadCommentPostFileFormSchema = t.Object({
  width: t.Optional(
    t.String({
      description:
        'A width can be specified if the attachment file is an image.\nThe minimum is 100, and the maximum is 750.\nIf this parameter is ignored, the original width will be set (this width is the same size as the size when "Original" is chosen when adding an image to a thread via GUI). This parameter is ignored if the file is not an image.',
    }),
  ),
  fileKey: t.String({
    description:
      'The fileKey of the attachment file.\nfileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.',
  }),
})

export const SpaceThreadCommentPostMentionFormSchema = t.Object({
  code: t.String({
    description:
      'The code of the user, group or department that will be mentioned.\nThe maximum number of mentions is 10.\nThe mentioned users will be placed in front of the comment text in the output.',
  }),
  type: t.UnionEnum(['USER', 'ORGANIZATION', 'GROUP'], {
    description:
      'The entity type of the mentioned target.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department',
    default: undefined,
  }),
})

export const TemplateSpacePostMemberFormSchema = t.Object({
  isAdmin: t.Optional(
    t.Boolean({
      description:
        'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is `false`.',
    }),
  ),
  includeSubs: t.Optional(
    t.Boolean({
      description:
        'The "**Include Affiliated Departments**" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is `false`.',
    }),
  ),
  entity: t.Object(
    {
      code: t.String({ description: 'The code of the entity.' }),
      type: t.UnionEnum(['USER', 'GROUP', 'ORGANIZATION'], {
        description:
          'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
        default: undefined,
      }),
    },
    {
      description: 'The entity information of the Space member.\nGuest users cannot be specified.',
    },
  ),
})
