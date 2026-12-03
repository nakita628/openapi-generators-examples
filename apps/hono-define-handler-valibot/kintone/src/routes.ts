import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AppAclGetRightSchema = v.partial(
  v.object({
    recordImportable: v.boolean(),
    appEditable: v.boolean(),
    recordExportable: v.boolean(),
    recordAddable: v.boolean(),
    recordViewable: v.boolean(),
    recordEditable: v.boolean(),
    includeSubs: v.boolean(),
    recordDeletable: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.nullable(v.string()),
        type: v.picklist(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR']),
      }),
    ),
  }),
)

export type AppAclGetRight = v.InferOutput<typeof AppAclGetRightSchema>

export const AppAclPutRightSchema = v.object({
  recordImportable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
      ),
    ),
  ),
  appEditable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
      ),
    ),
  ),
  recordExportable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
      ),
    ),
  ),
  recordAddable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
      ),
    ),
  ),
  recordViewable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
      ),
    ),
  ),
  recordEditable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
      ),
    ),
  ),
  recordDeletable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
      ),
    ),
  ),
  includeSubs: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
      ),
    ),
  ),
  entity: v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR']),
        v.description(
          'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
        ),
      ),
    }),
    v.description('An object containing data of the entity the permission is granted to.'),
  ),
})

export type AppAclPutRight = v.InferOutput<typeof AppAclPutRightSchema>

export const AppActionsGetUrlMappingSchema = v.partial(
  v.object({ destField: v.string(), srcType: v.literal('RECORD_URL') }),
)

export type AppActionsGetUrlMapping = v.InferOutput<typeof AppActionsGetUrlMappingSchema>

export const AppActionsGetFieldMappingSchema = v.partial(
  v.object({ destField: v.string(), srcType: v.literal('FIELD'), srcField: v.string() }),
)

export type AppActionsGetFieldMapping = v.InferOutput<typeof AppActionsGetFieldMappingSchema>

export const AppActionsGetEntitySchema = v.partial(
  v.object({ code: v.string(), type: v.picklist(['USER', 'GROUP', 'ORGANIZATION']) }),
)

export type AppActionsGetEntity = v.InferOutput<typeof AppActionsGetEntitySchema>

export const AppActionsGetActionSchema = v.partial(
  v.object({
    mappings: v.array(v.union([AppActionsGetUrlMappingSchema, AppActionsGetFieldMappingSchema])),
    entities: v.array(AppActionsGetEntitySchema),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    filterCond: v.string(),
    destApp: v.partial(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        code: v.string(),
      }),
    ),
  }),
)

export type AppActionsGetAction = v.InferOutput<typeof AppActionsGetActionSchema>

export const AppCustomizeGetFileContentFormSchema = v.object({
  file: v.object({
    size: v.optional(v.string()),
    name: v.optional(v.string()),
    fileKey: v.string(),
    contentType: v.optional(v.string()),
  }),
  type: v.picklist(['URL', 'FILE']),
})

export type AppCustomizeGetFileContentForm = v.InferOutput<
  typeof AppCustomizeGetFileContentFormSchema
>

export const AppCustomizeGetUrlContentFormSchema = v.object({
  type: v.picklist(['URL', 'FILE']),
  url: v.string(),
})

export type AppCustomizeGetUrlContentForm = v.InferOutput<
  typeof AppCustomizeGetUrlContentFormSchema
>

export const AppFormFieldsGetCalcFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  unit: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
  expression: v.optional(v.string()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  format: v.optional(
    v.picklist([
      'NUMBER',
      'NUMBER_DIGIT',
      'DATETIME',
      'DATE',
      'TIME',
      'HOUR_MINUTE',
      'DAY_HOUR_MINUTE',
    ]),
  ),
  unitPosition: v.optional(v.picklist(['BEFORE', 'AFTER'])),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  displayScale: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  hideExpression: v.optional(v.boolean()),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetCalcFieldForm = v.InferOutput<
  typeof AppFormFieldsGetCalcFieldFormSchema
>

export const AppFormFieldsGetCategoryFieldFormSchema = v.object({
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  enabled: v.optional(v.boolean()),
})

export type AppFormFieldsGetCategoryFieldForm = v.InferOutput<
  typeof AppFormFieldsGetCategoryFieldFormSchema
>

export const AppFormFieldsGetDateFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  unique: v.optional(v.boolean()),
  defaultNowValue: v.optional(v.boolean()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetDateFieldForm = v.InferOutput<
  typeof AppFormFieldsGetDateFieldFormSchema
>

export const AppFormFieldsGetDatetimeFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  unique: v.optional(v.boolean()),
  defaultNowValue: v.optional(v.boolean()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetDatetimeFieldForm = v.InferOutput<
  typeof AppFormFieldsGetDatetimeFieldFormSchema
>

export const AppFormFieldsGetDecimalFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  maxValue: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  defaultValue: v.optional(v.pipe(v.string(), v.maxCodePoints(1000))),
  unitPosition: v.optional(v.picklist(['BEFORE', 'AFTER'])),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
  minValue: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  unit: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
  unique: v.optional(v.boolean()),
  displayScale: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  digit: v.optional(v.boolean()),
})

export type AppFormFieldsGetDecimalFieldForm = v.InferOutput<
  typeof AppFormFieldsGetDecimalFieldFormSchema
>

export const AppFormFieldsGetEditorFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetEditorFieldForm = v.InferOutput<
  typeof AppFormFieldsGetEditorFieldFormSchema
>

export const AppFormFieldsGetEntityFormSchema = v.object({
  code: v.string(),
  type: v.picklist(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']),
})

export type AppFormFieldsGetEntityForm = v.InferOutput<typeof AppFormFieldsGetEntityFormSchema>

export const AppFormFieldsGetFieldMappingFormSchema = v.partial(
  v.object({ relatedField: v.string(), field: v.string() }),
)

export type AppFormFieldsGetFieldMappingForm = v.InferOutput<
  typeof AppFormFieldsGetFieldMappingFormSchema
>

export const AppFormFieldsGetFileFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  thumbnailSize: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetFileFieldForm = v.InferOutput<
  typeof AppFormFieldsGetFileFieldFormSchema
>

export const AppFormFieldsGetGroupFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  openGroup: v.optional(v.boolean()),
})

export type AppFormFieldsGetGroupFieldForm = v.InferOutput<
  typeof AppFormFieldsGetGroupFieldFormSchema
>

export const AppFormFieldsGetGroupSelectFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  entities: v.optional(v.array(AppFormFieldsGetEntityFormSchema)),
  defaultValue: v.optional(v.array(AppFormFieldsGetEntityFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetGroupSelectFieldForm = v.InferOutput<
  typeof AppFormFieldsGetGroupSelectFieldFormSchema
>

export const AppFormFieldsGetLinkFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  protocol: v.optional(v.picklist(['WEB', 'CALL', 'MAIL'])),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  minLength: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  unique: v.optional(v.boolean()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  maxLength: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetLinkFieldForm = v.InferOutput<
  typeof AppFormFieldsGetLinkFieldFormSchema
>

export const AppFormFieldsGetLookupFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  lookup: v.optional(
    v.nullable(
      v.partial(
        v.object({
          lookupPickerFields: v.array(v.string()),
          relatedKeyField: v.string(),
          relatedApp: v.partial(
            v.object({
              app: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              code: v.string(),
            }),
          ),
          fieldMappings: v.array(AppFormFieldsGetFieldMappingFormSchema),
          sort: v.string(),
          filterCond: v.string(),
        }),
      ),
    ),
  ),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetLookupFieldForm = v.InferOutput<
  typeof AppFormFieldsGetLookupFieldFormSchema
>

export const AppFormFieldsGetModifiedAtFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
})

export type AppFormFieldsGetModifiedAtFieldForm = v.InferOutput<
  typeof AppFormFieldsGetModifiedAtFieldFormSchema
>

export const AppFormFieldsGetModifierFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
})

export type AppFormFieldsGetModifierFieldForm = v.InferOutput<
  typeof AppFormFieldsGetModifierFieldFormSchema
>

export const AppFormFieldsGetOptionFormSchema = v.object({
  index: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
})

export type AppFormFieldsGetOptionForm = v.InferOutput<typeof AppFormFieldsGetOptionFormSchema>

export const AppFormFieldsGetMultipleCheckFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.array(v.string())),
  options: v.optional(v.record(v.string(), AppFormFieldsGetOptionFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  align: v.optional(v.picklist(['HORIZONTAL', 'VERTICAL'])),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetMultipleCheckFieldForm = v.InferOutput<
  typeof AppFormFieldsGetMultipleCheckFieldFormSchema
>

export const AppFormFieldsGetMultipleLineTextFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetMultipleLineTextFieldForm = v.InferOutput<
  typeof AppFormFieldsGetMultipleLineTextFieldFormSchema
>

export const AppFormFieldsGetMultipleSelectFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.array(v.string())),
  options: v.optional(v.record(v.string(), AppFormFieldsGetOptionFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetMultipleSelectFieldForm = v.InferOutput<
  typeof AppFormFieldsGetMultipleSelectFieldFormSchema
>

export const AppFormFieldsGetOrganizationSelectFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  entities: v.optional(v.array(AppFormFieldsGetEntityFormSchema)),
  defaultValue: v.optional(v.array(AppFormFieldsGetEntityFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetOrganizationSelectFieldForm = v.InferOutput<
  typeof AppFormFieldsGetOrganizationSelectFieldFormSchema
>

export const AppFormFieldsGetRecordIdFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
})

export type AppFormFieldsGetRecordIdFieldForm = v.InferOutput<
  typeof AppFormFieldsGetRecordIdFieldFormSchema
>

export const AppFormFieldsGetReferenceTableFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  referenceTable: v.optional(
    v.nullable(
      v.partial(
        v.object({
          condition: v.partial(v.object({ relatedField: v.string(), field: v.string() })),
          size: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          relatedApp: v.partial(
            v.object({
              app: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              code: v.string(),
            }),
          ),
          sort: v.string(),
          filterCond: v.string(),
          displayFields: v.array(v.string()),
        }),
      ),
    ),
  ),
})

export type AppFormFieldsGetReferenceTableFieldForm = v.InferOutput<
  typeof AppFormFieldsGetReferenceTableFieldFormSchema
>

export const AppFormFieldsGetSingleCheckFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  options: v.optional(v.record(v.string(), AppFormFieldsGetOptionFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  align: v.optional(v.picklist(['HORIZONTAL', 'VERTICAL'])),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetSingleCheckFieldForm = v.InferOutput<
  typeof AppFormFieldsGetSingleCheckFieldFormSchema
>

export const AppFormFieldsGetSingleLineTextFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  expression: v.optional(v.string()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  minLength: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  unique: v.optional(v.boolean()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  maxLength: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  hideExpression: v.optional(v.boolean()),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetSingleLineTextFieldForm = v.InferOutput<
  typeof AppFormFieldsGetSingleLineTextFieldFormSchema
>

export const AppFormFieldsGetSingleSelectFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
  options: v.optional(v.record(v.string(), AppFormFieldsGetOptionFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetSingleSelectFieldForm = v.InferOutput<
  typeof AppFormFieldsGetSingleSelectFieldFormSchema
>

export const AppFormFieldsGetStatusAssigneeFieldFormSchema = v.object({
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  enabled: v.optional(v.boolean()),
})

export type AppFormFieldsGetStatusAssigneeFieldForm = v.InferOutput<
  typeof AppFormFieldsGetStatusAssigneeFieldFormSchema
>

export const AppFormFieldsGetStatusFieldFormSchema = v.object({
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  enabled: v.optional(v.boolean()),
})

export type AppFormFieldsGetStatusFieldForm = v.InferOutput<
  typeof AppFormFieldsGetStatusFieldFormSchema
>

export const AppFormFieldsGetTimeFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  defaultNowValue: v.optional(v.boolean()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetTimeFieldForm = v.InferOutput<
  typeof AppFormFieldsGetTimeFieldFormSchema
>

export const AppFormFieldsGetUserSelectFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  entities: v.optional(v.array(AppFormFieldsGetEntityFormSchema)),
  defaultValue: v.optional(v.array(AppFormFieldsGetEntityFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type AppFormFieldsGetUserSelectFieldForm = v.InferOutput<
  typeof AppFormFieldsGetUserSelectFieldFormSchema
>

type AppFormFieldsGetTableFormType = {
  noLabel?: boolean | undefined
  code?: string | undefined
  label?: string | undefined
  fields?:
    | {
        [key: string]:
          | v.InferOutput<typeof AppFormFieldsGetCalcFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetCategoryFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetDateFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetDatetimeFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetDecimalFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetEditorFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetFileFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetGroupFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetGroupSelectFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetLinkFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetLookupFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetModifiedAtFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetModifierFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetMultipleCheckFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetMultipleLineTextFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetMultipleSelectFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetOrganizationSelectFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetRecordIdFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetReferenceTableFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetSingleCheckFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetSingleLineTextFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetSingleSelectFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetStatusAssigneeFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetStatusFieldFormSchema>
          | AppFormFieldsGetTableFormType
          | v.InferOutput<typeof AppFormFieldsGetTimeFieldFormSchema>
          | v.InferOutput<typeof AppFormFieldsGetUserSelectFieldFormSchema>
      }
    | undefined
  type:
    | 'CALC'
    | 'CATEGORY'
    | 'CHECK_BOX'
    | 'CREATED_TIME'
    | 'CREATOR'
    | 'DATE'
    | 'DATETIME'
    | 'DROP_DOWN'
    | 'FILE'
    | 'GROUP'
    | 'GROUP_SELECT'
    | 'LINK'
    | 'MODIFIER'
    | 'MULTI_LINE_TEXT'
    | 'MULTI_SELECT'
    | 'NUMBER'
    | 'ORGANIZATION_SELECT'
    | 'RADIO_BUTTON'
    | 'RECORD_NUMBER'
    | 'REFERENCE_TABLE'
    | 'RICH_TEXT'
    | 'SINGLE_LINE_TEXT'
    | 'STATUS'
    | 'STATUS_ASSIGNEE'
    | 'SUBTABLE'
    | 'TIME'
    | 'UPDATED_TIME'
    | 'USER_SELECT'
}

export const AppFormFieldsGetTableFormSchema: v.GenericSchema<AppFormFieldsGetTableFormType> =
  v.object({
    noLabel: v.optional(v.boolean()),
    code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
    label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
    fields: v.optional(
      v.record(
        v.string(),
        v.union([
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
          v.lazy(() => AppFormFieldsGetTableFormSchema),
          AppFormFieldsGetTimeFieldFormSchema,
          AppFormFieldsGetUserSelectFieldFormSchema,
        ]),
      ),
    ),
    type: v.picklist([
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
    ]),
  })

export type AppFormFieldsGetTableForm = v.InferOutput<typeof AppFormFieldsGetTableFormSchema>

export const AppFormLayoutGetCalcFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetCalcField = v.InferOutput<typeof AppFormLayoutGetCalcFieldSchema>

export const AppFormLayoutGetCreatedAtFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetCreatedAtField = v.InferOutput<
  typeof AppFormLayoutGetCreatedAtFieldSchema
>

export const AppFormLayoutGetCreatorFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetCreatorField = v.InferOutput<typeof AppFormLayoutGetCreatorFieldSchema>

export const AppFormLayoutGetDateFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetDateField = v.InferOutput<typeof AppFormLayoutGetDateFieldSchema>

export const AppFormLayoutGetDatetimeFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetDatetimeField = v.InferOutput<
  typeof AppFormLayoutGetDatetimeFieldSchema
>

export const AppFormLayoutGetDecimalFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetDecimalField = v.InferOutput<typeof AppFormLayoutGetDecimalFieldSchema>

export const AppFormLayoutGetEditorFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        innerHeight: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetEditorField = v.InferOutput<typeof AppFormLayoutGetEditorFieldSchema>

export const AppFormLayoutGetFileFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetFileField = v.InferOutput<typeof AppFormLayoutGetFileFieldSchema>

export const AppFormLayoutGetLabelFieldSchema = v.object({
  elementId: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  label: v.optional(v.string()),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetLabelField = v.InferOutput<typeof AppFormLayoutGetLabelFieldSchema>

export const AppFormLayoutGetSingleLineTextFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetSingleLineTextField = v.InferOutput<
  typeof AppFormLayoutGetSingleLineTextFieldSchema
>

export const AppFormLayoutGetMultipleLineTextFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        innerHeight: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetMultipleLineTextField = v.InferOutput<
  typeof AppFormLayoutGetMultipleLineTextFieldSchema
>

export const AppFormLayoutGetMultipleCheckFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetMultipleCheckField = v.InferOutput<
  typeof AppFormLayoutGetMultipleCheckFieldSchema
>

export const AppFormLayoutGetSingleCheckFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetSingleCheckField = v.InferOutput<
  typeof AppFormLayoutGetSingleCheckFieldSchema
>

export const AppFormLayoutGetSingleSelectFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetSingleSelectField = v.InferOutput<
  typeof AppFormLayoutGetSingleSelectFieldSchema
>

export const AppFormLayoutGetMultipleSelectFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetMultipleSelectField = v.InferOutput<
  typeof AppFormLayoutGetMultipleSelectFieldSchema
>

export const AppFormLayoutGetTimeFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetTimeField = v.InferOutput<typeof AppFormLayoutGetTimeFieldSchema>

export const AppFormLayoutGetUserSelectFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetUserSelectField = v.InferOutput<
  typeof AppFormLayoutGetUserSelectFieldSchema
>

export const AppFormLayoutGetLinkFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetLinkField = v.InferOutput<typeof AppFormLayoutGetLinkFieldSchema>

export const AppFormLayoutGetLookupFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetLookupField = v.InferOutput<typeof AppFormLayoutGetLookupFieldSchema>

export const AppFormLayoutGetReferenceTableFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetReferenceTableField = v.InferOutput<
  typeof AppFormLayoutGetReferenceTableFieldSchema
>

export const AppFormLayoutGetSpacerFieldSchema = v.object({
  elementId: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        height: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetSpacerField = v.InferOutput<typeof AppFormLayoutGetSpacerFieldSchema>

export const AppFormLayoutGetHrFieldSchema = v.object({
  elementId: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetHrField = v.InferOutput<typeof AppFormLayoutGetHrFieldSchema>

export const AppFormLayoutGetRecordIdFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetRecordIdField = v.InferOutput<
  typeof AppFormLayoutGetRecordIdFieldSchema
>

export const AppFormLayoutGetModifierFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetModifierField = v.InferOutput<
  typeof AppFormLayoutGetModifierFieldSchema
>

export const AppFormLayoutGetModifiedAtFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type AppFormLayoutGetModifiedAtField = v.InferOutput<
  typeof AppFormLayoutGetModifiedAtFieldSchema
>

export const AppFormLayoutGetRowSchema = v.object({
  fields: v.array(
    v.union([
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
  type: v.picklist(['ROW', 'SUBTABLE', 'GROUP']),
})

export type AppFormLayoutGetRow = v.InferOutput<typeof AppFormLayoutGetRowSchema>

export const AppFormLayoutGetGroupRowSchema = v.object({
  layout: v.optional(v.array(AppFormLayoutGetRowSchema)),
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  type: v.picklist(['ROW', 'SUBTABLE', 'GROUP']),
})

export type AppFormLayoutGetGroupRow = v.InferOutput<typeof AppFormLayoutGetGroupRowSchema>

export const AppFormLayoutGetSubtableRowSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  fields: v.array(
    v.union([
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
  type: v.picklist(['ROW', 'SUBTABLE', 'GROUP']),
})

export type AppFormLayoutGetSubtableRow = v.InferOutput<typeof AppFormLayoutGetSubtableRowSchema>

export const AppNotificationsGeneralGetNotificationSchema = v.partial(
  v.object({
    recordEdited: v.boolean(),
    recordAdded: v.boolean(),
    statusChanged: v.boolean(),
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.string(),
        type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
      }),
    ),
    fileImported: v.boolean(),
    commentAdded: v.boolean(),
  }),
)

export type AppNotificationsGeneralGetNotification = v.InferOutput<
  typeof AppNotificationsGeneralGetNotificationSchema
>

export const AppNotificationsPerRecordGetTargetSchema = v.partial(
  v.object({
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.string(),
        type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
      }),
    ),
  }),
)

export type AppNotificationsPerRecordGetTarget = v.InferOutput<
  typeof AppNotificationsPerRecordGetTargetSchema
>

export const AppNotificationsPerRecordGetNotificationSchema = v.partial(
  v.object({
    filterCond: v.string(),
    title: v.string(),
    targets: v.array(AppNotificationsPerRecordGetTargetSchema),
  }),
)

export type AppNotificationsPerRecordGetNotification = v.InferOutput<
  typeof AppNotificationsPerRecordGetNotificationSchema
>

export const AppNotificationsReminderGetTimingRelativeSchema = v.partial(
  v.object({
    hoursLater: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    code: v.string(),
    daysLater: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AppNotificationsReminderGetTimingRelative = v.InferOutput<
  typeof AppNotificationsReminderGetTimingRelativeSchema
>

export const AppNotificationsReminderGetTimingAbsoluteSchema = v.partial(
  v.object({
    code: v.string(),
    time: v.string(),
    daysLater: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AppNotificationsReminderGetTimingAbsolute = v.InferOutput<
  typeof AppNotificationsReminderGetTimingAbsoluteSchema
>

export const AppNotificationsReminderGetTargetSchema = v.partial(
  v.object({
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.string(),
        type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
      }),
    ),
  }),
)

export type AppNotificationsReminderGetTarget = v.InferOutput<
  typeof AppNotificationsReminderGetTargetSchema
>

export const AppNotificationsReminderGetNotificationSchema = v.partial(
  v.object({
    timing: v.union([
      AppNotificationsReminderGetTimingRelativeSchema,
      AppNotificationsReminderGetTimingAbsoluteSchema,
    ]),
    filterCond: v.string(),
    title: v.string(),
    targets: v.array(AppNotificationsReminderGetTargetSchema),
  }),
)

export type AppNotificationsReminderGetNotification = v.InferOutput<
  typeof AppNotificationsReminderGetNotificationSchema
>

export const AppPluginsGetPluginFormSchema = v.partial(
  v.object({ name: v.string(), id: v.string(), enabled: v.boolean() }),
)

export type AppPluginsGetPluginForm = v.InferOutput<typeof AppPluginsGetPluginFormSchema>

export const AppReportsGetFieldAggregationSchema = v.partial(
  v.object({ code: v.string(), type: v.picklist(['SUM', 'AVERAGE', 'MAX', 'MIN']) }),
)

export type AppReportsGetFieldAggregation = v.InferOutput<
  typeof AppReportsGetFieldAggregationSchema
>

export const AppReportsGetGroupSchema = v.partial(v.object({ code: v.string() }))

export type AppReportsGetGroup = v.InferOutput<typeof AppReportsGetGroupSchema>

export const AppReportsGetGroupDateSchema = v.partial(
  v.object({ code: v.string(), per: v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY']) }),
)

export type AppReportsGetGroupDate = v.InferOutput<typeof AppReportsGetGroupDateSchema>

export const AppReportsGetGroupDateTimeSchema = v.partial(
  v.object({
    code: v.string(),
    per: v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE']),
  }),
)

export type AppReportsGetGroupDateTime = v.InferOutput<typeof AppReportsGetGroupDateTimeSchema>

export const AppReportsGetGroupTimeSchema = v.partial(
  v.object({ code: v.string(), per: v.picklist(['HOUR', 'MINUTE']) }),
)

export type AppReportsGetGroupTime = v.InferOutput<typeof AppReportsGetGroupTimeSchema>

export const AppReportsGetPeriodDaySchema = v.partial(
  v.object({ time: v.string(), every: v.literal('DAY') }),
)

export type AppReportsGetPeriodDay = v.InferOutput<typeof AppReportsGetPeriodDaySchema>

export const AppReportsGetPeriodHourSchema = v.partial(
  v.object({
    every: v.literal('HOUR'),
    minute: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AppReportsGetPeriodHour = v.InferOutput<typeof AppReportsGetPeriodHourSchema>

export const AppReportsGetPeriodMonthSchema = v.partial(
  v.object({ dayOfMonth: v.string(), time: v.string(), every: v.literal('MONTH') }),
)

export type AppReportsGetPeriodMonth = v.InferOutput<typeof AppReportsGetPeriodMonthSchema>

export const AppReportsGetPeriodQuarterSchema = v.partial(
  v.object({
    dayOfMonth: v.string(),
    pattern: v.picklist(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC']),
    time: v.string(),
    every: v.literal('QUARTER'),
  }),
)

export type AppReportsGetPeriodQuarter = v.InferOutput<typeof AppReportsGetPeriodQuarterSchema>

export const AppReportsGetPeriodWeekSchema = v.partial(
  v.object({
    dayOfWeek: v.picklist([
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]),
    time: v.string(),
    every: v.literal('WEEK'),
  }),
)

export type AppReportsGetPeriodWeek = v.InferOutput<typeof AppReportsGetPeriodWeekSchema>

export const AppReportsGetPeriodYearSchema = v.partial(
  v.object({
    month: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    dayOfMonth: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    time: v.string(),
    every: v.literal('YEAR'),
  }),
)

export type AppReportsGetPeriodYear = v.InferOutput<typeof AppReportsGetPeriodYearSchema>

export const AppReportsGetRecordAggregationSchema = v.partial(
  v.object({ type: v.literal('COUNT') }),
)

export type AppReportsGetRecordAggregation = v.InferOutput<
  typeof AppReportsGetRecordAggregationSchema
>

export const AppReportsGetSortSchema = v.partial(
  v.object({
    by: v.picklist(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3']),
    order: v.picklist(['ASC', 'DESC']),
  }),
)

export type AppReportsGetSort = v.InferOutput<typeof AppReportsGetSortSchema>

export const AppReportsGetReportSchema = v.partial(
  v.object({
    periodicReport: v.nullable(
      v.partial(
        v.object({
          period: v.union([
            AppReportsGetPeriodYearSchema,
            AppReportsGetPeriodQuarterSchema,
            AppReportsGetPeriodMonthSchema,
            AppReportsGetPeriodWeekSchema,
            AppReportsGetPeriodDaySchema,
            AppReportsGetPeriodHourSchema,
          ]),
          active: v.boolean(),
        }),
      ),
    ),
    chartType: v.picklist([
      'PIE',
      'LINE',
      'SPLINE',
      'TABLE',
      'PIVOT_TABLE',
      'BAR',
      'COLUMN',
      'AREA',
      'SPLINE_AREA',
    ]),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    groups: v.array(
      v.union([
        AppReportsGetGroupSchema,
        AppReportsGetGroupDateTimeSchema,
        AppReportsGetGroupDateSchema,
        AppReportsGetGroupTimeSchema,
      ]),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    filterCond: v.string(),
    aggregations: v.array(
      v.union([AppReportsGetRecordAggregationSchema, AppReportsGetFieldAggregationSchema]),
    ),
    sorts: v.array(AppReportsGetSortSchema),
  }),
)

export type AppReportsGetReport = v.InferOutput<typeof AppReportsGetReportSchema>

export const AppReportsGetReportWithChartModeSchema = v.partial(
  v.object({
    periodicReport: v.nullable(
      v.partial(
        v.object({
          period: v.union([
            AppReportsGetPeriodYearSchema,
            AppReportsGetPeriodQuarterSchema,
            AppReportsGetPeriodMonthSchema,
            AppReportsGetPeriodWeekSchema,
            AppReportsGetPeriodDaySchema,
            AppReportsGetPeriodHourSchema,
          ]),
          active: v.boolean(),
        }),
      ),
    ),
    chartType: v.picklist([
      'PIE',
      'LINE',
      'SPLINE',
      'TABLE',
      'PIVOT_TABLE',
      'BAR',
      'COLUMN',
      'AREA',
      'SPLINE_AREA',
    ]),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    groups: v.array(
      v.union([
        AppReportsGetGroupSchema,
        AppReportsGetGroupDateTimeSchema,
        AppReportsGetGroupDateSchema,
        AppReportsGetGroupTimeSchema,
      ]),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    chartMode: v.picklist(['NORMAL', 'STACKED', 'PERCENTAGE']),
    filterCond: v.string(),
    aggregations: v.array(
      v.union([AppReportsGetRecordAggregationSchema, AppReportsGetFieldAggregationSchema]),
    ),
    sorts: v.array(AppReportsGetSortSchema),
  }),
)

export type AppReportsGetReportWithChartMode = v.InferOutput<
  typeof AppReportsGetReportWithChartModeSchema
>

export const AppSettingsGetIconFileFormSchema = v.object({
  file: v.object({
    size: v.optional(v.string()),
    name: v.optional(v.string()),
    fileKey: v.string(),
    contentType: v.optional(v.string()),
  }),
  type: v.picklist(['FILE', 'PRESET']),
})

export type AppSettingsGetIconFileForm = v.InferOutput<typeof AppSettingsGetIconFileFormSchema>

export const AppSettingsGetIconPresetFormSchema = v.object({
  type: v.picklist(['FILE', 'PRESET']),
  key: v.picklist([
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
  ]),
})

export type AppSettingsGetIconPresetForm = v.InferOutput<typeof AppSettingsGetIconPresetFormSchema>

export const AppSettingsGetNumberPrecisionSchema = v.partial(
  v.object({
    roundingMode: v.picklist(['HALF_EVEN', 'UP', 'DOWN']),
    decimalPlaces: v.string(),
    digits: v.string(),
  }),
)

export type AppSettingsGetNumberPrecision = v.InferOutput<
  typeof AppSettingsGetNumberPrecisionSchema
>

export const AppSettingsGetTitleFieldSchema = v.object({
  code: v.optional(v.string()),
  selectionMode: v.picklist(['AUTO', 'MANUAL']),
})

export type AppSettingsGetTitleField = v.InferOutput<typeof AppSettingsGetTitleFieldSchema>

export const AppsGetAppWithSpaceIdFormSchema = v.partial(
  v.object({
    threadId: v.nullable(v.string()),
    spaceId: v.nullable(v.string()),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    creator: v.partial(v.object({ code: v.string(), name: v.string() })),
    code: v.string(),
    modifiedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    appId: v.string(),
    modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
    name: v.string(),
    description: v.string(),
  }),
)

export type AppsGetAppWithSpaceIdForm = v.InferOutput<typeof AppsGetAppWithSpaceIdFormSchema>

export const AppsStatisticsGetAppFormSchema = v.partial(
  v.object({
    fieldCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    creator: v.partial(v.object({ code: v.string(), name: v.string() })),
    customized: v.boolean(),
    modifiedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    recordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
    apiTokenCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    space: v.partial(
      v.object({
        name: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    recordUpdatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    webhookCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    dailyRequestCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    appGroup: v.string(),
    storageUsage: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: v.picklist(['NOT_ACTIVATED', 'ACTIVATED', 'CHANGED']),
  }),
)

export type AppsStatisticsGetAppForm = v.InferOutput<typeof AppsStatisticsGetAppFormSchema>

export const AppStatusGetExecutableUserEntityFormSchema = v.partial(
  v.object({
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.string(),
        type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
      }),
    ),
  }),
)

export type AppStatusGetExecutableUserEntityForm = v.InferOutput<
  typeof AppStatusGetExecutableUserEntityFormSchema
>

export const AppStatusGetActionFormSchema = v.partial(
  v.object({
    name: v.string(),
    executableUser: v.partial(
      v.object({ entities: v.array(AppStatusGetExecutableUserEntityFormSchema) }),
    ),
    from: v.string(),
    to: v.string(),
    filterCond: v.string(),
    type: v.string(),
  }),
)

export type AppStatusGetActionForm = v.InferOutput<typeof AppStatusGetActionFormSchema>

export const AppStatusGetAssigneeEntityFormSchema = v.partial(
  v.object({
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.nullable(v.string()),
        type: v.picklist([
          'USER',
          'GROUP',
          'ORGANIZATION',
          'FIELD_ENTITY',
          'CREATOR',
          'CUSTOM_FIELD',
        ]),
      }),
    ),
  }),
)

export type AppStatusGetAssigneeEntityForm = v.InferOutput<
  typeof AppStatusGetAssigneeEntityFormSchema
>

export const AppStatusGetStateFormSchema = v.partial(
  v.object({
    instructions: v.string(),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    assignee: v.partial(
      v.object({
        entities: v.array(AppStatusGetAssigneeEntityFormSchema),
        type: v.picklist(['ONE', 'ALL', 'ANY']),
      }),
    ),
  }),
)

export type AppStatusGetStateForm = v.InferOutput<typeof AppStatusGetStateFormSchema>

export const AppViewsGetBuiltinCalendarViewOutputFormSchema = v.partial(
  v.object({
    date: v.string(),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sort: v.string(),
    title: v.string(),
    type: v.picklist(['LIST', 'CALENDAR', 'CUSTOM']),
    filterCond: v.string(),
    builtinType: v.literal('ASSIGNEE'),
  }),
)

export type AppViewsGetBuiltinCalendarViewOutputForm = v.InferOutput<
  typeof AppViewsGetBuiltinCalendarViewOutputFormSchema
>

export const AppViewsGetBuiltinListViewOutputFormSchema = v.partial(
  v.object({
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sort: v.string(),
    fields: v.array(v.string()),
    type: v.picklist(['LIST', 'CALENDAR', 'CUSTOM']),
    filterCond: v.string(),
    builtinType: v.literal('ASSIGNEE'),
  }),
)

export type AppViewsGetBuiltinListViewOutputForm = v.InferOutput<
  typeof AppViewsGetBuiltinListViewOutputFormSchema
>

export const AppViewsGetCalendarViewOutputFormSchema = v.partial(
  v.object({
    date: v.string(),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sort: v.string(),
    title: v.string(),
    type: v.picklist(['LIST', 'CALENDAR', 'CUSTOM']),
    filterCond: v.string(),
  }),
)

export type AppViewsGetCalendarViewOutputForm = v.InferOutput<
  typeof AppViewsGetCalendarViewOutputFormSchema
>

export const AppViewsGetCustomViewOutputFormSchema = v.partial(
  v.object({
    pager: v.boolean(),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    html: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sort: v.string(),
    type: v.picklist(['LIST', 'CALENDAR', 'CUSTOM']),
    filterCond: v.string(),
    device: v.picklist(['DESKTOP', 'ANY']),
  }),
)

export type AppViewsGetCustomViewOutputForm = v.InferOutput<
  typeof AppViewsGetCustomViewOutputFormSchema
>

export const AppViewsGetListViewOutputFormSchema = v.partial(
  v.object({
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sort: v.string(),
    fields: v.array(v.string()),
    type: v.picklist(['LIST', 'CALENDAR', 'CUSTOM']),
    filterCond: v.string(),
  }),
)

export type AppViewsGetListViewOutputForm = v.InferOutput<
  typeof AppViewsGetListViewOutputFormSchema
>

export const BulkRequestPostRecordAssigneesPutFormSchema = v.object({
  app: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  assignees: v.array(v.string()),
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  revision: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type BulkRequestPostRecordAssigneesPutForm = v.InferOutput<
  typeof BulkRequestPostRecordAssigneesPutFormSchema
>

export const BulkRequestPostRecordAssigneesPutOutputFormSchema = v.partial(
  v.object({ revision: v.string() }),
)

export type BulkRequestPostRecordAssigneesPutOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordAssigneesPutOutputFormSchema
>

export const BulkRequestPostRecordBeanSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    revision: v.string(),
  }),
)

export type BulkRequestPostRecordBean = v.InferOutput<typeof BulkRequestPostRecordBeanSchema>

export const BulkRequestPostUpdateKeySchema = v.object({
  field: v.string(),
  value: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type BulkRequestPostUpdateKey = v.InferOutput<typeof BulkRequestPostUpdateKeySchema>

export const SingleFileSimpleValueSchema = v.object({
  size: v.optional(v.string()),
  name: v.optional(v.string()),
  fileKey: v.string(),
  contentType: v.optional(v.string()),
})

export type SingleFileSimpleValue = v.InferOutput<typeof SingleFileSimpleValueSchema>

export const GroupEntitySimpleValueSchema = v.object({
  code: v.string(),
  name: v.optional(v.string()),
})

export type GroupEntitySimpleValue = v.InferOutput<typeof GroupEntitySimpleValueSchema>

export const OrganizationEntitySimpleValueSchema = v.object({
  code: v.string(),
  name: v.optional(v.string()),
})

export type OrganizationEntitySimpleValue = v.InferOutput<
  typeof OrganizationEntitySimpleValueSchema
>

export const UserEntitySimpleValueSchema = v.object({
  code: v.string(),
  name: v.optional(v.string()),
})

export type UserEntitySimpleValue = v.InferOutput<typeof UserEntitySimpleValueSchema>

type RecordWritableObjectType =
  | { type?: 'CHECK_BOX' | undefined; value: string[] }
  | { type?: 'DATE' | undefined; value?: (string | null) | undefined }
  | { type?: 'DATETIME' | undefined; value?: (string | null) | undefined }
  | { type?: 'NUMBER' | undefined; value?: string | undefined }
  | { type?: 'RICH_TEXT' | undefined; value?: string | undefined }
  | { type?: 'FILE' | undefined; value: v.InferOutput<typeof SingleFileSimpleValueSchema>[] }
  | {
      type?: 'GROUP_SELECT' | undefined
      value: v.InferOutput<typeof GroupEntitySimpleValueSchema>[]
    }
  | { type?: 'LINK' | undefined; value?: string | undefined }
  | { type?: 'MULTI_LINE_TEXT' | undefined; value?: string | undefined }
  | { type?: 'MULTI_SELECT' | undefined; value: string[] }
  | {
      type?: 'ORGANIZATION_SELECT' | undefined
      value: v.InferOutput<typeof OrganizationEntitySimpleValueSchema>[]
    }
  | { type?: 'RADIO_BUTTON' | undefined; value?: string | undefined }
  | {
      type?: 'SUBTABLE' | undefined
      value?: v.InferOutput<typeof SimpleRowWritableValueSchema>[] | undefined
    }
  | { type?: 'SINGLE_LINE_TEXT' | undefined; value?: string | undefined }
  | { type?: 'DROP_DOWN' | undefined; value?: (string | null) | undefined }
  | { type?: 'TIME' | undefined; value?: (string | null) | undefined }
  | { type?: 'USER_SELECT' | undefined; value: v.InferOutput<typeof UserEntitySimpleValueSchema>[] }

export const RecordWritableObjectSchema: v.GenericSchema<RecordWritableObjectType> = v.pipe(
  v.union([
    v.pipe(
      v.object({ type: v.optional(v.literal('CHECK_BOX')), value: v.array(v.string()) }),
      v.description('Check box'),
    ),
    v.pipe(
      v.partial(
        v.object({
          type: v.literal('DATE'),
          value: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
      v.description('Date'),
    ),
    v.pipe(
      v.partial(
        v.object({
          type: v.literal('DATETIME'),
          value: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
      v.description('Date and time'),
    ),
    v.pipe(
      v.partial(v.object({ type: v.literal('NUMBER'), value: v.string() })),
      v.description('Number'),
    ),
    v.pipe(
      v.partial(v.object({ type: v.literal('RICH_TEXT'), value: v.string() })),
      v.description('Rich text'),
    ),
    v.pipe(
      v.object({
        type: v.optional(v.literal('FILE')),
        value: v.array(SingleFileSimpleValueSchema),
      }),
      v.description('Attachment'),
    ),
    v.pipe(
      v.object({
        type: v.optional(v.literal('GROUP_SELECT')),
        value: v.array(GroupEntitySimpleValueSchema),
      }),
      v.description('Group Selection'),
    ),
    v.pipe(
      v.partial(v.object({ type: v.literal('LINK'), value: v.string() })),
      v.description('Link'),
    ),
    v.pipe(
      v.partial(v.object({ type: v.literal('MULTI_LINE_TEXT'), value: v.string() })),
      v.description('Text area'),
    ),
    v.pipe(
      v.object({ type: v.optional(v.literal('MULTI_SELECT')), value: v.array(v.string()) }),
      v.description('Multi-choice'),
    ),
    v.pipe(
      v.object({
        type: v.optional(v.literal('ORGANIZATION_SELECT')),
        value: v.array(OrganizationEntitySimpleValueSchema),
      }),
      v.description('Department Selection'),
    ),
    v.pipe(
      v.partial(v.object({ type: v.literal('RADIO_BUTTON'), value: v.string() })),
      v.description('Radio button'),
    ),
    v.pipe(
      v.partial(
        v.object({
          type: v.literal('SUBTABLE'),
          value: v.array(v.lazy(() => SimpleRowWritableValueSchema)),
        }),
      ),
      v.description('Table'),
    ),
    v.pipe(
      v.partial(v.object({ type: v.literal('SINGLE_LINE_TEXT'), value: v.string() })),
      v.description('Text'),
    ),
    v.pipe(
      v.partial(v.object({ type: v.literal('DROP_DOWN'), value: v.nullable(v.string()) })),
      v.description('Drop-down'),
    ),
    v.pipe(
      v.partial(v.object({ type: v.literal('TIME'), value: v.nullable(v.string()) })),
      v.description('Time'),
    ),
    v.pipe(
      v.object({
        type: v.optional(v.literal('USER_SELECT')),
        value: v.array(UserEntitySimpleValueSchema),
      }),
      v.description('User selection'),
    ),
  ]),
  v.description(
    'The value of a single field when writing a record.\n\n**Always an object with a `value` property, never a bare value.**\n\n```\ncorrect: { "fieldCode": { "value": "ABC" } }\nwrong:   { "fieldCode": "ABC" }\n```\n\nSending a bare value returns HTTP 400. `type` is optional; when omitted, the App\'s field settings are used.\n\nThe shape of `value` depends on the field type, which `GET /k/v1/app/form/fields.json` reports:\n\n| Field type | shape of `value` |\n|---|---|\n| Single-line text, Multi-line text, Rich text, Link, Number, Date, Time, Date and time, Drop-down, Radio button | string — numbers and dates are strings too, e.g. `"1200000"`, `"2026-08-31"` |\n| Check box, Multi-choice | array of strings, each matching one of the App\'s choices exactly |\n| User selection, Department selection, Group selection | array of `{ "code": "..." }` |\n| Attachment | array of `{ "fileKey": "..." }` — upload the file first to obtain a key |\n| Table | array of `{ "id": "...", "value": { "<fieldCode>": { "value": ... } } }` |\n\nTo clear a field, send an empty string for the text-like types, or an empty array for the array types.\n\n**A field code that does not exist in the App is silently ignored.** The request still returns HTTP 200 and a new revision, so a typo looks like success even though nothing changed. Copy the codes from `GET /k/v1/app/form/fields.json` exactly.\n\n**Table and Attachment fields are replaced, not merged.** When updating an existing record, every table row and every `fileKey` the request does not list is deleted. To change one cell of a table, send the whole table including the `id` of each row to keep. Fields left out of the request entirely are untouched.',
  ),
)

export type RecordWritableObject = v.InferOutput<typeof RecordWritableObjectSchema>

type SimpleRowWritableValueType = {
  id?: string | undefined
  value?: { [key: string]: v.InferOutput<typeof RecordWritableObjectSchema> } | undefined
}

export const SimpleRowWritableValueSchema: v.GenericSchema<SimpleRowWritableValueType> = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      value: v.record(
        v.string(),
        v.lazy(() => RecordWritableObjectSchema),
      ),
    }),
  ),
  v.description(
    'One row of a table when writing a record.\n\nInclude the `id` of an existing row to keep that row; omit `id` to add a new row. Rows the request does not list are deleted.\n\n`value` is keyed by the field codes inside the table, and each cell follows the same `{"value": ...}` rule as a top-level field.',
  ),
)

export type SimpleRowWritableValue = v.InferOutput<typeof SimpleRowWritableValueSchema>

export const BulkRequestPostRecordFormSchema = v.partial(
  v.object({
    updateKey: BulkRequestPostUpdateKeySchema,
    record: v.record(v.string(), RecordWritableObjectSchema),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    revision: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type BulkRequestPostRecordForm = v.InferOutput<typeof BulkRequestPostRecordFormSchema>

export const BulkRequestPostRecordPostFormSchema = v.object({
  app: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  record: v.record(v.string(), RecordWritableObjectSchema),
})

export type BulkRequestPostRecordPostForm = v.InferOutput<
  typeof BulkRequestPostRecordPostFormSchema
>

export const BulkRequestPostRecordPostOutputFormSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    revision: v.string(),
  }),
)

export type BulkRequestPostRecordPostOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordPostOutputFormSchema
>

export const BulkRequestPostRecordPutFormSchema = v.object({
  app: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  updateKey: v.optional(BulkRequestPostUpdateKeySchema),
  record: v.optional(v.record(v.string(), RecordWritableObjectSchema)),
  id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  revision: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type BulkRequestPostRecordPutForm = v.InferOutput<typeof BulkRequestPostRecordPutFormSchema>

export const BulkRequestPostRecordPutOutputFormSchema = v.partial(
  v.object({ revision: v.string() }),
)

export type BulkRequestPostRecordPutOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordPutOutputFormSchema
>

export const BulkRequestPostRecordsDeleteFormSchema = v.object({
  app: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  ids: v.array(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  revisions: v.optional(
    v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
})

export type BulkRequestPostRecordsDeleteForm = v.InferOutput<
  typeof BulkRequestPostRecordsDeleteFormSchema
>

export const BulkRequestPostRecordsDeleteOutputFormSchema = v.any()

export type BulkRequestPostRecordsDeleteOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordsDeleteOutputFormSchema
>

export const BulkRequestPostRecordsPostFormSchema = v.object({
  app: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  records: v.array(v.record(v.string(), RecordWritableObjectSchema)),
})

export type BulkRequestPostRecordsPostForm = v.InferOutput<
  typeof BulkRequestPostRecordsPostFormSchema
>

export const BulkRequestPostRecordsPostOutputFormSchema = v.partial(
  v.object({
    ids: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    revisions: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type BulkRequestPostRecordsPostOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordsPostOutputFormSchema
>

export const BulkRequestPostRecordsPutFormSchema = v.object({
  app: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  records: v.array(BulkRequestPostRecordFormSchema),
  upsert: v.optional(v.boolean()),
})

export type BulkRequestPostRecordsPutForm = v.InferOutput<
  typeof BulkRequestPostRecordsPutFormSchema
>

export const BulkRequestPostUpsertRecordBeanSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    operation: v.picklist(['INSERT', 'UPDATE']),
    revision: v.string(),
  }),
)

export type BulkRequestPostUpsertRecordBean = v.InferOutput<
  typeof BulkRequestPostUpsertRecordBeanSchema
>

export const BulkRequestPostRecordsPutOutputFormSchema = v.partial(
  v.object({
    records: v.union([
      v.array(BulkRequestPostRecordBeanSchema),
      v.array(BulkRequestPostUpsertRecordBeanSchema),
    ]),
  }),
)

export type BulkRequestPostRecordsPutOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordsPutOutputFormSchema
>

export const BulkRequestPostRecordsStatusPutFormRecordSchema = v.object({
  action: v.string(),
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  assignee: v.optional(v.string()),
  revision: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type BulkRequestPostRecordsStatusPutFormRecord = v.InferOutput<
  typeof BulkRequestPostRecordsStatusPutFormRecordSchema
>

export const BulkRequestPostRecordsStatusPutFormSchema = v.object({
  app: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  records: v.array(BulkRequestPostRecordsStatusPutFormRecordSchema),
})

export type BulkRequestPostRecordsStatusPutForm = v.InferOutput<
  typeof BulkRequestPostRecordsStatusPutFormSchema
>

export const BulkRequestPostRecordsStatusPutOutputFormRecordSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    revision: v.string(),
  }),
)

export type BulkRequestPostRecordsStatusPutOutputFormRecord = v.InferOutput<
  typeof BulkRequestPostRecordsStatusPutOutputFormRecordSchema
>

export const BulkRequestPostRecordsStatusPutOutputFormSchema = v.partial(
  v.object({ records: v.array(BulkRequestPostRecordsStatusPutOutputFormRecordSchema) }),
)

export type BulkRequestPostRecordsStatusPutOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordsStatusPutOutputFormSchema
>

export const BulkRequestPostRecordStatusPutFormSchema = v.object({
  app: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  action: v.string(),
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  assignee: v.optional(v.string()),
  revision: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type BulkRequestPostRecordStatusPutForm = v.InferOutput<
  typeof BulkRequestPostRecordStatusPutFormSchema
>

export const BulkRequestPostRecordStatusPutOutputFormSchema = v.partial(
  v.object({ revision: v.string() }),
)

export type BulkRequestPostRecordStatusPutOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordStatusPutOutputFormSchema
>

export const BulkRequestPostRequestFormSchema = v.object({
  method: v.pipe(v.string(), v.description('The API method for the request.')),
  payload: v.pipe(
    v.union([
      BulkRequestPostRecordPostFormSchema,
      BulkRequestPostRecordPutFormSchema,
      BulkRequestPostRecordStatusPutFormSchema,
      BulkRequestPostRecordAssigneesPutFormSchema,
      BulkRequestPostRecordsDeleteFormSchema,
      BulkRequestPostRecordsPostFormSchema,
      BulkRequestPostRecordsPutFormSchema,
      BulkRequestPostRecordsStatusPutFormSchema,
    ]),
    v.description(
      'The parameters to be passed onto the API of the request.\nContents and formats will change depending on the API.',
    ),
  ),
  api: v.pipe(v.string(), v.description('The path of the API for the request.')),
})

export type BulkRequestPostRequestForm = v.InferOutput<typeof BulkRequestPostRequestFormSchema>

export const CalcSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('CALC'), value: v.optional(v.string()) }),
  v.description('Calculated'),
  v.metadata({ examples: [{ type: 'CALC', value: '777888999' }] }),
)

export type CalcSimpleValue = v.InferOutput<typeof CalcSimpleValueSchema>

export const CategorySimpleValueSchema = v.pipe(
  v.object({ type: v.literal('CATEGORY'), value: v.optional(v.array(v.string())) }),
  v.description('Categories'),
  v.metadata({ examples: [{ type: 'CATEGORY', value: ['category1', 'category2'] }] }),
)

export type CategorySimpleValue = v.InferOutput<typeof CategorySimpleValueSchema>

export const CheckBoxSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('CHECK_BOX'), value: v.array(v.string()) }),
  v.description('Check box'),
  v.metadata({ examples: [{ type: 'CHECK_BOX', value: ['Choice 1', 'Choice 2'] }] }),
)

export type CheckBoxSimpleValue = v.InferOutput<typeof CheckBoxSimpleValueSchema>

export const CreatedTimeSimpleValueSchema = v.pipe(
  v.object({
    type: v.literal('CREATED_TIME'),
    value: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Created datetime'),
  v.metadata({ examples: [{ type: 'CREATED_TIME', value: '2015-01-22T15:07:00Z' }] }),
)

export type CreatedTimeSimpleValue = v.InferOutput<typeof CreatedTimeSimpleValueSchema>

export const CreatorSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('CREATOR'), value: UserEntitySimpleValueSchema }),
  v.description('Created by'),
  v.metadata({ examples: [{ type: 'CREATOR', value: { code: 'john-d', name: 'John Doe' } }] }),
)

export type CreatorSimpleValue = v.InferOutput<typeof CreatorSimpleValueSchema>

export const DateSimpleValueSchema = v.pipe(
  v.object({
    type: v.literal('DATE'),
    value: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
  }),
  v.description('Date'),
  v.metadata({ examples: [{ type: 'DATE', value: '2015-04-15' }] }),
)

export type DateSimpleValue = v.InferOutput<typeof DateSimpleValueSchema>

export const DatetimeSimpleValueSchema = v.pipe(
  v.object({
    type: v.literal('DATETIME'),
    value: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  v.description('Date and time'),
  v.metadata({ examples: [{ type: 'DATETIME', value: '2015-03-17T10:20:00Z' }] }),
)

export type DatetimeSimpleValue = v.InferOutput<typeof DatetimeSimpleValueSchema>

export const DecimalSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('NUMBER'), value: v.optional(v.string()) }),
  v.description('Number'),
  v.metadata({ examples: [{ type: 'NUMBER', value: '777' }] }),
)

export type DecimalSimpleValue = v.InferOutput<typeof DecimalSimpleValueSchema>

export const EditorSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('RICH_TEXT'), value: v.optional(v.string()) }),
  v.description('Rich text'),
)

export type EditorSimpleValue = v.InferOutput<typeof EditorSimpleValueSchema>

export const FieldAclGetEntityRightSchema = v.partial(
  v.object({
    accessibility: v.picklist(['WRITE', 'READ', 'NONE']),
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.string(),
        type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
      }),
    ),
  }),
)

export type FieldAclGetEntityRight = v.InferOutput<typeof FieldAclGetEntityRightSchema>

export const FieldAclGetRightSchema = v.partial(
  v.object({ code: v.string(), entities: v.array(FieldAclGetEntityRightSchema) }),
)

export type FieldAclGetRight = v.InferOutput<typeof FieldAclGetRightSchema>

export const FieldAclPutFieldRightEntitySchema = v.object({
  accessibility: v.pipe(
    v.picklist(['WRITE', 'READ', 'NONE']),
    v.description(
      'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
    ),
  ),
  includeSubs: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
      ),
    ),
  ),
  entity: v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
        v.description(
          'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
        ),
      ),
    }),
    v.description('An object containing data of the entity the permission is granted to.'),
  ),
})

export type FieldAclPutFieldRightEntity = v.InferOutput<typeof FieldAclPutFieldRightEntitySchema>

export const FieldAclPutRightSchema = v.object({
  code: v.pipe(v.string(), v.description('The field code of the field to set permissions around.')),
  entities: v.pipe(
    v.array(FieldAclPutFieldRightEntitySchema),
    v.description(
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
    ),
  ),
})

export type FieldAclPutRight = v.InferOutput<typeof FieldAclPutRightSchema>

export const FileSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('FILE'), value: v.array(SingleFileSimpleValueSchema) }),
  v.description('Attachment'),
  v.metadata({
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
  }),
)

export type FileSimpleValue = v.InferOutput<typeof FileSimpleValueSchema>

export const FormGetBultinPropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
  }),
)

export type FormGetBultinProperties = v.InferOutput<typeof FormGetBultinPropertiesSchema>

export const FormGetCalcSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    unit: v.nullable(v.string()),
    expression: v.string(),
    code: v.string(),
    format: v.picklist([
      'NUMBER',
      'NUMBER_DIGIT',
      'DATETIME',
      'DATE',
      'TIME',
      'HOUR_MINUTE',
      'DAY_HOUR_MINUTE',
    ]),
    unitPosition: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    displayScale: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hideExpression: v.boolean(),
    required: v.boolean(),
  }),
)

export type FormGetCalcSimpleProperties = v.InferOutput<typeof FormGetCalcSimplePropertiesSchema>

export const FormGetDateSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    defaultExpression: v.nullable(v.string()),
    unique: v.boolean(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type FormGetDateSimpleProperties = v.InferOutput<typeof FormGetDateSimplePropertiesSchema>

export const FormGetDatetimeSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    defaultExpression: v.nullable(v.string()),
    unique: v.boolean(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type FormGetDatetimeSimpleProperties = v.InferOutput<
  typeof FormGetDatetimeSimplePropertiesSchema
>

export const FormGetDecimalSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    maxValue: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    defaultValue: v.nullable(v.string()),
    unitPosition: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
    minValue: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    unit: v.nullable(v.string()),
    unique: v.boolean(),
    displayScale: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    digit: v.boolean(),
  }),
)

export type FormGetDecimalSimpleProperties = v.InferOutput<
  typeof FormGetDecimalSimplePropertiesSchema
>

export const FormGetEditorSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type FormGetEditorSimpleProperties = v.InferOutput<
  typeof FormGetEditorSimplePropertiesSchema
>

export const FormGetFileSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type FormGetFileSimpleProperties = v.InferOutput<typeof FormGetFileSimplePropertiesSchema>

export const FormGetGroupSelectSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type FormGetGroupSelectSimpleProperties = v.InferOutput<
  typeof FormGetGroupSelectSimplePropertiesSchema
>

export const FormGetLabelPropertiesSchema = v.partial(
  v.object({
    label: v.string(),
    type: v.picklist([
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
    ]),
  }),
)

export type FormGetLabelProperties = v.InferOutput<typeof FormGetLabelPropertiesSchema>

export const FormGetLayoutPropertiesSchema = v.partial(
  v.object({
    type: v.picklist([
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
    ]),
  }),
)

export type FormGetLayoutProperties = v.InferOutput<typeof FormGetLayoutPropertiesSchema>

export const FormGetLinkSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    protocol: v.picklist(['WEB', 'CALL', 'MAIL']),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    minLength: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    unique: v.boolean(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    maxLength: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    required: v.boolean(),
  }),
)

export type FormGetLinkSimpleProperties = v.InferOutput<typeof FormGetLinkSimplePropertiesSchema>

export const FormGetLookupSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    relatedApp: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type FormGetLookupSimpleProperties = v.InferOutput<
  typeof FormGetLookupSimplePropertiesSchema
>

export const FormGetMultipleLineTextSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type FormGetMultipleLineTextSimpleProperties = v.InferOutput<
  typeof FormGetMultipleLineTextSimplePropertiesSchema
>

export const FormGetMultipleSelectSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.array(v.string())),
    options: v.array(v.string()),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type FormGetMultipleSelectSimpleProperties = v.InferOutput<
  typeof FormGetMultipleSelectSimplePropertiesSchema
>

export const FormGetOrganizationSelectSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type FormGetOrganizationSelectSimpleProperties = v.InferOutput<
  typeof FormGetOrganizationSelectSimplePropertiesSchema
>

export const FormGetReferenceTableLayoutPropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    relatedApp: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    label: v.string(),
    type: v.picklist([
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
    ]),
  }),
)

export type FormGetReferenceTableLayoutProperties = v.InferOutput<
  typeof FormGetReferenceTableLayoutPropertiesSchema
>

export const FormGetSingleLineTextSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    expression: v.string(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    minLength: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    unique: v.boolean(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    maxLength: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hideExpression: v.boolean(),
    required: v.boolean(),
  }),
)

export type FormGetSingleLineTextSimpleProperties = v.InferOutput<
  typeof FormGetSingleLineTextSimplePropertiesSchema
>

export const FormGetSingleSelectSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    options: v.array(v.string()),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type FormGetSingleSelectSimpleProperties = v.InferOutput<
  typeof FormGetSingleSelectSimplePropertiesSchema
>

export const FormGetSpacerPropertiesSchema = v.partial(
  v.object({
    elementId: v.string(),
    type: v.picklist([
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
    ]),
  }),
)

export type FormGetSpacerProperties = v.InferOutput<typeof FormGetSpacerPropertiesSchema>

export const FormGetTimeSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    defaultExpression: v.nullable(v.string()),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type FormGetTimeSimpleProperties = v.InferOutput<typeof FormGetTimeSimplePropertiesSchema>

export const FormGetUserSelectSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type FormGetUserSelectSimpleProperties = v.InferOutput<
  typeof FormGetUserSelectSimplePropertiesSchema
>

type FormGetSubTableLayoutPropertiesType = {
  noLabel?: boolean | undefined
  code?: string | undefined
  label?: string | undefined
  fields?:
    | (
        | v.InferOutput<typeof FormGetLayoutPropertiesSchema>
        | v.InferOutput<typeof FormGetLabelPropertiesSchema>
        | v.InferOutput<typeof FormGetBultinPropertiesSchema>
        | v.InferOutput<typeof FormGetCalcSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetDateSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetDatetimeSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetDecimalSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetEditorSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetFileSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetLinkSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetMultipleLineTextSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetMultipleSelectSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetSingleLineTextSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetSingleSelectSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetTimeSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetUserSelectSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetOrganizationSelectSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetGroupSelectSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetLookupSimplePropertiesSchema>
        | v.InferOutput<typeof FormGetReferenceTableLayoutPropertiesSchema>
        | FormGetSubTableLayoutPropertiesType
        | v.InferOutput<typeof FormGetSpacerPropertiesSchema>
      )[]
    | undefined
  type?:
    | 'LABEL'
    | 'SPACER'
    | 'HR'
    | 'CREATED_TIME'
    | 'CREATOR'
    | 'DATE'
    | 'DATETIME'
    | 'NUMBER'
    | 'CALC'
    | 'RICH_TEXT'
    | 'FILE'
    | 'UPDATED_TIME'
    | 'MODIFIER'
    | 'CHECK_BOX'
    | 'MULTI_LINE_TEXT'
    | 'MULTI_SELECT'
    | 'RECORD_NUMBER'
    | 'RADIO_BUTTON'
    | 'SINGLE_LINE_TEXT'
    | 'DROP_DOWN'
    | 'SUBTABLE'
    | 'TIME'
    | 'USER_SELECT'
    | 'ORGANIZATION_SELECT'
    | 'GROUP_SELECT'
    | 'REFERENCE_TABLE'
    | 'LINK'
    | undefined
}

export const FormGetSubTableLayoutPropertiesSchema: v.GenericSchema<FormGetSubTableLayoutPropertiesType> =
  v.partial(
    v.object({
      noLabel: v.boolean(),
      code: v.string(),
      label: v.string(),
      fields: v.array(
        v.union([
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
          v.lazy(() => FormGetSubTableLayoutPropertiesSchema),
          FormGetSpacerPropertiesSchema,
        ]),
      ),
      type: v.picklist([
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
      ]),
    }),
  )

export type FormGetSubTableLayoutProperties = v.InferOutput<
  typeof FormGetSubTableLayoutPropertiesSchema
>

export const GroupSelectSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('GROUP_SELECT'), value: v.array(GroupEntitySimpleValueSchema) }),
  v.description('Group Selection'),
  v.metadata({
    examples: [
      {
        type: 'GROUP_SELECT',
        value: [
          { code: 'project_manager', name: 'Project Manager' },
          { code: 'team_leader', name: 'Team Leader' },
        ],
      },
    ],
  }),
)

export type GroupSelectSimpleValue = v.InferOutput<typeof GroupSelectSimpleValueSchema>

export const GuestsPostGuestUserFormSchema = v.object({
  division: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description(
        "The Department name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
      ),
    ),
  ),
  callto: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(256)),
      v.description('The Skype Name of the Guest user.\nThe maximum limit is 256 characters.'),
    ),
  ),
  image: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The profile image of the Guest user.\nSpecify a fileKey of an uploaded file. fileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.\nIf ignored, a default image will be set.',
      ),
    ),
  ),
  password: v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(64)),
    v.description('The log in password of the Guest user.'),
  ),
  code: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('The email address (log in name) of the Guest user.'),
  ),
  phone: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description(
        "The Phone number to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
      ),
    ),
  ),
  timezone: v.pipe(v.string(), v.description('The timezone of the Guest user.')),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    v.description('The display name of the user.\nMust be between 1 - 128 characters.'),
  ),
  surNameReading: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description(
        'The Phonetic Surname settings of the Guest User. The maximum limit is 64 characters.',
      ),
    ),
  ),
  company: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description(
        "The Company name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
      ),
    ),
  ),
  locale: v.optional(v.string()),
  givenNameReading: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description(
        'The Phonetic Given Name settings of the Guest User. The maximum limit is 64 characters.',
      ),
    ),
  ),
})

export type GuestsPostGuestUserForm = v.InferOutput<typeof GuestsPostGuestUserFormSchema>

export const KintoneErrorSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Error ID. Provide this when contacting support.')),
    code: v.pipe(
      v.string(),
      v.description('A code that represents the type of error (e.g. CB_IJ01, GAIA_IL26).'),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'Error message. The output language depends on the display-language setting of the user who executed the API.',
      ),
    ),
  }),
  v.description('Common error response of the Kintone REST API (shared body across all APIs).'),
)

export type KintoneError = v.InferOutput<typeof KintoneErrorSchema>

export const LinkSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('LINK'), value: v.optional(v.string()) }),
  v.description('Link'),
  v.metadata({ examples: [{ type: 'LINK', value: 'https://www.kintone.com/' }] }),
)

export type LinkSimpleValue = v.InferOutput<typeof LinkSimpleValueSchema>

export const ModifiedAtSimpleValueSchema = v.pipe(
  v.object({
    type: v.literal('UPDATED_TIME'),
    value: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.description('Updated datetime'),
  v.metadata({ examples: [{ type: 'UPDATED_TIME', value: '2015-01-22T15:07:00Z' }] }),
)

export type ModifiedAtSimpleValue = v.InferOutput<typeof ModifiedAtSimpleValueSchema>

export const ModifierSimpleValueSchema = v.pipe(
  v.object({
    type: v.literal('MODIFIER'),
    value: v.object({ code: v.string(), name: v.optional(v.string()) }),
  }),
  v.description('Updated by'),
  v.metadata({ examples: [{ type: 'MODIFIER', value: { code: 'john-d', name: 'John Doe' } }] }),
)

export type ModifierSimpleValue = v.InferOutput<typeof ModifierSimpleValueSchema>

export const MultipleLineTextSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('MULTI_LINE_TEXT'), value: v.optional(v.string()) }),
  v.description('Text area'),
  v.metadata({ examples: [{ type: 'MULTI_LINE_TEXT', value: 'Hello\\nKintone' }] }),
)

export type MultipleLineTextSimpleValue = v.InferOutput<typeof MultipleLineTextSimpleValueSchema>

export const MultipleSelectSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('MULTI_SELECT'), value: v.array(v.string()) }),
  v.description('Multi-choice'),
  v.metadata({ examples: [{ type: 'MULTI_SELECT', value: ['Choice 1', 'Choice 2'] }] }),
)

export type MultipleSelectSimpleValue = v.InferOutput<typeof MultipleSelectSimpleValueSchema>

export const OrganizationSelectSimpleValueSchema = v.pipe(
  v.object({
    type: v.literal('ORGANIZATION_SELECT'),
    value: v.array(OrganizationEntitySimpleValueSchema),
  }),
  v.description('Department Selection'),
  v.metadata({
    examples: [
      {
        type: 'ORGANIZATION_SELECT',
        value: [
          { code: 'human_resources', name: 'Human Resources' },
          { code: 'sales', name: 'Sales' },
        ],
      },
    ],
  }),
)

export type OrganizationSelectSimpleValue = v.InferOutput<
  typeof OrganizationSelectSimpleValueSchema
>

export const PluginAppsGetAppDtoSchema = v.partial(v.object({ name: v.string(), id: v.string() }))

export type PluginAppsGetAppDto = v.InferOutput<typeof PluginAppsGetAppDtoSchema>

export const PluginsGetPluginDtoSchema = v.partial(
  v.object({
    isMarketPlugin: v.boolean(),
    name: v.string(),
    description: v.string(),
    id: v.string(),
    version: v.string(),
  }),
)

export type PluginsGetPluginDto = v.InferOutput<typeof PluginsGetPluginDtoSchema>

export const PluginsRequiredGetPluginDtoSchema = v.partial(
  v.object({ isMarketPlugin: v.boolean(), name: v.string(), id: v.string() }),
)

export type PluginsRequiredGetPluginDto = v.InferOutput<typeof PluginsRequiredGetPluginDtoSchema>

export const PreviewAppAclGetRightSchema = v.partial(
  v.object({
    recordImportable: v.boolean(),
    appEditable: v.boolean(),
    recordExportable: v.boolean(),
    recordAddable: v.boolean(),
    recordViewable: v.boolean(),
    recordEditable: v.boolean(),
    includeSubs: v.boolean(),
    recordDeletable: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.nullable(v.string()),
        type: v.picklist(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR']),
      }),
    ),
  }),
)

export type PreviewAppAclGetRight = v.InferOutput<typeof PreviewAppAclGetRightSchema>

export const PreviewAppAclPutRightSchema = v.object({
  recordImportable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
      ),
    ),
  ),
  appEditable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
      ),
    ),
  ),
  recordExportable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
      ),
    ),
  ),
  recordAddable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
      ),
    ),
  ),
  recordViewable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
      ),
    ),
  ),
  recordEditable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
      ),
    ),
  ),
  recordDeletable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
      ),
    ),
  ),
  includeSubs: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
      ),
    ),
  ),
  entity: v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR']),
        v.description(
          'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
        ),
      ),
    }),
    v.description('An object containing data of the entity the permission is granted to.'),
  ),
})

export type PreviewAppAclPutRight = v.InferOutput<typeof PreviewAppAclPutRightSchema>

export const PreviewAppActionsGetUrlMappingSchema = v.partial(
  v.object({ destField: v.string(), srcType: v.literal('RECORD_URL') }),
)

export type PreviewAppActionsGetUrlMapping = v.InferOutput<
  typeof PreviewAppActionsGetUrlMappingSchema
>

export const PreviewAppActionsGetFieldMappingSchema = v.partial(
  v.object({ destField: v.string(), srcType: v.literal('FIELD'), srcField: v.string() }),
)

export type PreviewAppActionsGetFieldMapping = v.InferOutput<
  typeof PreviewAppActionsGetFieldMappingSchema
>

export const PreviewAppActionsGetEntitySchema = v.partial(
  v.object({ code: v.string(), type: v.picklist(['USER', 'GROUP', 'ORGANIZATION']) }),
)

export type PreviewAppActionsGetEntity = v.InferOutput<typeof PreviewAppActionsGetEntitySchema>

export const PreviewAppActionsGetActionSchema = v.partial(
  v.object({
    mappings: v.array(
      v.union([PreviewAppActionsGetUrlMappingSchema, PreviewAppActionsGetFieldMappingSchema]),
    ),
    entities: v.array(PreviewAppActionsGetEntitySchema),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    filterCond: v.string(),
    destApp: v.partial(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        code: v.string(),
      }),
    ),
  }),
)

export type PreviewAppActionsGetAction = v.InferOutput<typeof PreviewAppActionsGetActionSchema>

export const PreviewAppActionsPutFieldMappingSchema = v.object({
  destField: v.pipe(
    v.string(),
    v.description(
      'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
    ),
  ),
  srcType: v.pipe(
    v.literal('FIELD'),
    v.description(
      "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
    ),
  ),
  srcField: v.pipe(
    v.string(),
    v.description(
      'The field code of the field specified in the **Field Mappings** options as the source.\nRequired when the `actions.{actionname}.mappings[].srcType` is set to `FIELD`.',
    ),
  ),
})

export type PreviewAppActionsPutFieldMapping = v.InferOutput<
  typeof PreviewAppActionsPutFieldMappingSchema
>

export const PreviewAppActionsPutUrlMappingSchema = v.object({
  destField: v.pipe(
    v.string(),
    v.description(
      'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
    ),
  ),
  srcType: v.pipe(
    v.literal('RECORD_URL'),
    v.description(
      "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
    ),
  ),
})

export type PreviewAppActionsPutUrlMapping = v.InferOutput<
  typeof PreviewAppActionsPutUrlMappingSchema
>

export const PreviewAppActionsPutEntitySchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'The code of the entity the `Action` is granted to.\nFor guest users, add `guest/` before the login name.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
    ),
  ),
  type: v.pipe(
    v.picklist(['USER', 'GROUP', 'ORGANIZATION']),
    v.description(
      'The type of the entity the `Action` is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
    ),
  ),
})

export type PreviewAppActionsPutEntity = v.InferOutput<typeof PreviewAppActionsPutEntitySchema>

export const PreviewAppActionsPutActionSchema = v.pipe(
  v.object({
    mappings: v.optional(
      v.pipe(
        v.array(
          v.union([PreviewAppActionsPutFieldMappingSchema, PreviewAppActionsPutUrlMappingSchema]),
        ),
        v.description(
          'An array of objects containing the **Field Mappings** options.\nIf the array is empty, the `Action` will not have **Field Mappings** options set.\nRequired when specifying the `actions.{actionname}.destApp` parameter, or creating a new `Action`.',
        ),
      ),
    ),
    entities: v.optional(
      v.pipe(
        v.array(PreviewAppActionsPutEntitySchema),
        v.description(
          'An array of objects containing the entities the `Action` is granted to.\nThis reflects the **Available To** options.\nIf the array is empty, the `Action` will not be available to any users/departments/groups.\nRequired when creating a new `Action`.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          "The name of the `Action`.\n1 to 32 characters can be specified.\nWhen creating a new `Action`, the request will fail if this parameter's value is not the same as `actions.{actionname}`.\nRequired when updating an existing `Action`, or creating a new `Action`.",
        ),
      ),
    ),
    index: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The order of the `Actions`.\nThe `Action` is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing `Action`, or creating a new `Action`.',
      ),
    ),
    filterCond: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The query string that App Action can be used.\nIf ignored, the condition will not be changed.\nIf an empty string is specified when creating or updating the `Action`, the condition will be set as `All records`.\nFor more information on query string, refer to the [Query string](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
        ),
      ),
    ),
    destApp: v.optional(
      v.pipe(
        v.partial(
          v.object({
            app: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The App ID of the copy destination App.\nRequired if the `actions.{actionname}.destApp.code` is not specified.',
              ),
            ),
            code: v.pipe(
              v.string(),
              v.description(
                'The App Code of the copy destination App.\nRequired if the `actions.{actionname}.destApp.app` is not specified.\nIf both `actions.{actionname}.destApp.app` and `actions.{actionname}.destApp.code` are specified, code takes precedence.',
              ),
            ),
          }),
        ),
        v.description(
          'An object containing the Target option that specifies the destination App where data is to be copied.\nRequired when creating a new `Action`.',
        ),
      ),
    ),
  }),
  v.description(
    'An object listing `Action` information of 1 `Action`.\nIf _actionname_ is equal to the name of an existing `Action`, the `Action` will be updated with the values in the object.\nIf _actionname_ is not equal to a name of an existing `Action`, a new `Action` will be created with the values in the object.\nAny existing `Action` that is not set for this parameter will be deleted.',
  ),
)

export type PreviewAppActionsPutAction = v.InferOutput<typeof PreviewAppActionsPutActionSchema>

export const PreviewAppActionsPutActionResultSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PreviewAppActionsPutActionResult = v.InferOutput<
  typeof PreviewAppActionsPutActionResultSchema
>

export const PreviewAppCustomizeGetFileContentFormSchema = v.object({
  file: v.object({
    size: v.optional(v.string()),
    name: v.optional(v.string()),
    fileKey: v.string(),
    contentType: v.optional(v.string()),
  }),
  type: v.picklist(['URL', 'FILE']),
})

export type PreviewAppCustomizeGetFileContentForm = v.InferOutput<
  typeof PreviewAppCustomizeGetFileContentFormSchema
>

export const PreviewAppCustomizeGetUrlContentFormSchema = v.object({
  type: v.picklist(['URL', 'FILE']),
  url: v.string(),
})

export type PreviewAppCustomizeGetUrlContentForm = v.InferOutput<
  typeof PreviewAppCustomizeGetUrlContentFormSchema
>

export const PreviewAppCustomizePutFileContentFormSchema = v.object({
  file: v.pipe(
    v.object({
      size: v.optional(v.string()),
      name: v.optional(v.string()),
      fileKey: v.pipe(
        v.string(),
        v.description(
          'The fileKey of the CSS file.\nTo attach a file, specify the fileKey that is responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nTo keep the current CSS files that are attached to the App, specify the fileKeys that are responded when using the following API:\n[Get Customization](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-customization/)',
        ),
      ),
      contentType: v.optional(v.string()),
    }),
    v.description(
      'An Object containing data of CSS file uploads.\nSpecify, if `FILE` is selected for `desktop.css[].type` . Along with `desktop.css[].url`, up to 30 may be specified.',
    ),
  ),
  type: v.pipe(
    v.picklist(['URL', 'FILE']),
    v.description(
      'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
    ),
  ),
})

export type PreviewAppCustomizePutFileContentForm = v.InferOutput<
  typeof PreviewAppCustomizePutFileContentFormSchema
>

export const PreviewAppCustomizePutUrlContentFormSchema = v.object({
  type: v.pipe(
    v.picklist(['URL', 'FILE']),
    v.description(
      'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
    ),
  ),
  url: v.pipe(
    v.string(),
    v.description(
      'The URL of the CSS file.\nSpecify, if `URL` is selected for `desktop.css[].type` . Along with `desktop.css[].file`, up to 30 may be specified.',
    ),
  ),
})

export type PreviewAppCustomizePutUrlContentForm = v.InferOutput<
  typeof PreviewAppCustomizePutUrlContentFormSchema
>

export const PreviewAppDeployGetAppFormSchema = v.partial(
  v.object({
    app: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: v.picklist(['PROCESSING', 'SUCCESS', 'FAIL', 'CANCEL']),
  }),
)

export type PreviewAppDeployGetAppForm = v.InferOutput<typeof PreviewAppDeployGetAppFormSchema>

export const PreviewAppDeployPostAppFormSchema = v.object({
  app: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The App ID.'),
  ),
  revision: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      ),
    ),
  ),
})

export type PreviewAppDeployPostAppForm = v.InferOutput<typeof PreviewAppDeployPostAppFormSchema>

export const PreviewAppFormFieldsGetCalcFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  unit: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
  expression: v.optional(v.string()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  format: v.optional(
    v.picklist([
      'NUMBER',
      'NUMBER_DIGIT',
      'DATETIME',
      'DATE',
      'TIME',
      'HOUR_MINUTE',
      'DAY_HOUR_MINUTE',
    ]),
  ),
  unitPosition: v.optional(v.picklist(['BEFORE', 'AFTER'])),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  displayScale: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  hideExpression: v.optional(v.boolean()),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetCalcFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetCalcFieldFormSchema
>

export const PreviewAppFormFieldsGetCategoryFieldFormSchema = v.object({
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  enabled: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetCategoryFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetCategoryFieldFormSchema
>

export const PreviewAppFormFieldsGetDateFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  unique: v.optional(v.boolean()),
  defaultNowValue: v.optional(v.boolean()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetDateFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetDateFieldFormSchema
>

export const PreviewAppFormFieldsGetDatetimeFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  unique: v.optional(v.boolean()),
  defaultNowValue: v.optional(v.boolean()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetDatetimeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsGetDecimalFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  maxValue: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  defaultValue: v.optional(v.pipe(v.string(), v.maxCodePoints(1000))),
  unitPosition: v.optional(v.picklist(['BEFORE', 'AFTER'])),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
  minValue: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  unit: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
  unique: v.optional(v.boolean()),
  displayScale: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  digit: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetDecimalFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetDecimalFieldFormSchema
>

export const PreviewAppFormFieldsGetEditorFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetEditorFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetEditorFieldFormSchema
>

export const PreviewAppFormFieldsGetEntityFormSchema = v.object({
  code: v.string(),
  type: v.picklist(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']),
})

export type PreviewAppFormFieldsGetEntityForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetEntityFormSchema
>

export const PreviewAppFormFieldsGetFieldMappingFormSchema = v.partial(
  v.object({ relatedField: v.string(), field: v.string() }),
)

export type PreviewAppFormFieldsGetFieldMappingForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetFieldMappingFormSchema
>

export const PreviewAppFormFieldsGetFileFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  thumbnailSize: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetFileFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetFileFieldFormSchema
>

export const PreviewAppFormFieldsGetGroupFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  openGroup: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetGroupFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetGroupFieldFormSchema
>

export const PreviewAppFormFieldsGetGroupSelectFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  entities: v.optional(v.array(PreviewAppFormFieldsGetEntityFormSchema)),
  defaultValue: v.optional(v.array(PreviewAppFormFieldsGetEntityFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetGroupSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetLinkFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  protocol: v.optional(v.picklist(['WEB', 'CALL', 'MAIL'])),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  minLength: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  unique: v.optional(v.boolean()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  maxLength: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetLinkFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetLinkFieldFormSchema
>

export const PreviewAppFormFieldsGetLookupFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  lookup: v.optional(
    v.nullable(
      v.partial(
        v.object({
          lookupPickerFields: v.array(v.string()),
          relatedKeyField: v.string(),
          relatedApp: v.partial(
            v.object({
              app: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              code: v.string(),
            }),
          ),
          fieldMappings: v.array(PreviewAppFormFieldsGetFieldMappingFormSchema),
          sort: v.string(),
          filterCond: v.string(),
        }),
      ),
    ),
  ),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetLookupFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetLookupFieldFormSchema
>

export const PreviewAppFormFieldsGetModifiedAtFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormFieldsGetModifiedAtFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsGetModifierFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormFieldsGetModifierFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetModifierFieldFormSchema
>

export const PreviewAppFormFieldsGetOptionFormSchema = v.object({
  index: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
})

export type PreviewAppFormFieldsGetOptionForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetOptionFormSchema
>

export const PreviewAppFormFieldsGetMultipleCheckFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.array(v.string())),
  options: v.optional(v.record(v.string(), PreviewAppFormFieldsGetOptionFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  align: v.optional(v.picklist(['HORIZONTAL', 'VERTICAL'])),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetMultipleCheckFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetMultipleLineTextFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsGetMultipleSelectFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.array(v.string())),
  options: v.optional(v.record(v.string(), PreviewAppFormFieldsGetOptionFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetMultipleSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  entities: v.optional(v.array(PreviewAppFormFieldsGetEntityFormSchema)),
  defaultValue: v.optional(v.array(PreviewAppFormFieldsGetEntityFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetOrganizationSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetRecordIdFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormFieldsGetRecordIdFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsGetReferenceTableFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  referenceTable: v.optional(
    v.nullable(
      v.partial(
        v.object({
          condition: v.partial(v.object({ relatedField: v.string(), field: v.string() })),
          size: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          relatedApp: v.partial(
            v.object({
              app: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              code: v.string(),
            }),
          ),
          sort: v.string(),
          filterCond: v.string(),
          displayFields: v.array(v.string()),
        }),
      ),
    ),
  ),
})

export type PreviewAppFormFieldsGetReferenceTableFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleCheckFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  options: v.optional(v.record(v.string(), PreviewAppFormFieldsGetOptionFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  align: v.optional(v.picklist(['HORIZONTAL', 'VERTICAL'])),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetSingleCheckFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleLineTextFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  expression: v.optional(v.string()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  minLength: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  unique: v.optional(v.boolean()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  maxLength: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  hideExpression: v.optional(v.boolean()),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetSingleLineTextFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleSelectFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
  options: v.optional(v.record(v.string(), PreviewAppFormFieldsGetOptionFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetSingleSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema = v.object({
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  enabled: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetStatusAssigneeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsGetStatusFieldFormSchema = v.object({
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  enabled: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetStatusFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetStatusFieldFormSchema
>

export const PreviewAppFormFieldsGetTimeFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  defaultValue: v.optional(v.string()),
  defaultNowValue: v.optional(v.boolean()),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetTimeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetTimeFieldFormSchema
>

export const PreviewAppFormFieldsGetUserSelectFieldFormSchema = v.object({
  noLabel: v.optional(v.boolean()),
  code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  entities: v.optional(v.array(PreviewAppFormFieldsGetEntityFormSchema)),
  defaultValue: v.optional(v.array(PreviewAppFormFieldsGetEntityFormSchema)),
  label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  type: v.picklist([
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
  ]),
  required: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsGetUserSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetUserSelectFieldFormSchema
>

type PreviewAppFormFieldsGetTableFormType = {
  noLabel?: boolean | undefined
  code?: string | undefined
  label?: string | undefined
  fields?:
    | {
        [key: string]:
          | v.InferOutput<typeof PreviewAppFormFieldsGetCalcFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetCategoryFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetDateFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetDatetimeFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetDecimalFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetEditorFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetFileFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetGroupFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetGroupSelectFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetLinkFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetLookupFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetModifiedAtFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetModifierFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetMultipleCheckFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetMultipleSelectFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetRecordIdFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetReferenceTableFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetSingleCheckFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetSingleLineTextFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetSingleSelectFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetStatusFieldFormSchema>
          | PreviewAppFormFieldsGetTableFormType
          | v.InferOutput<typeof PreviewAppFormFieldsGetTimeFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsGetUserSelectFieldFormSchema>
      }
    | undefined
  type:
    | 'CALC'
    | 'CATEGORY'
    | 'CHECK_BOX'
    | 'CREATED_TIME'
    | 'CREATOR'
    | 'DATE'
    | 'DATETIME'
    | 'DROP_DOWN'
    | 'FILE'
    | 'GROUP'
    | 'GROUP_SELECT'
    | 'LINK'
    | 'MODIFIER'
    | 'MULTI_LINE_TEXT'
    | 'MULTI_SELECT'
    | 'NUMBER'
    | 'ORGANIZATION_SELECT'
    | 'RADIO_BUTTON'
    | 'RECORD_NUMBER'
    | 'REFERENCE_TABLE'
    | 'RICH_TEXT'
    | 'SINGLE_LINE_TEXT'
    | 'STATUS'
    | 'STATUS_ASSIGNEE'
    | 'SUBTABLE'
    | 'TIME'
    | 'UPDATED_TIME'
    | 'USER_SELECT'
}

export const PreviewAppFormFieldsGetTableFormSchema: v.GenericSchema<PreviewAppFormFieldsGetTableFormType> =
  v.object({
    noLabel: v.optional(v.boolean()),
    code: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
    label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
    fields: v.optional(
      v.record(
        v.string(),
        v.union([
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
          v.lazy(() => PreviewAppFormFieldsGetTableFormSchema),
          PreviewAppFormFieldsGetTimeFieldFormSchema,
          PreviewAppFormFieldsGetUserSelectFieldFormSchema,
        ]),
      ),
    ),
    type: v.picklist([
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
    ]),
  })

export type PreviewAppFormFieldsGetTableForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetTableFormSchema
>

export const PreviewAppFormFieldsPostCalcFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  unit: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('The Currency settings of the field.'),
    ),
  ),
  expression: v.optional(
    v.pipe(
      v.string(),
      v.description('The formula expression used in the field.\nRequired in the Calculated field.'),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  format: v.optional(
    v.pipe(
      v.picklist([
        'NUMBER',
        'NUMBER_DIGIT',
        'DATETIME',
        'DATE',
        'TIME',
        'HOUR_MINUTE',
        'DAY_HOUR_MINUTE',
      ]),
      v.description(
        'The display format for fields with calculations:\n- `NUMBER`: Number (e.g.: 1000)\n- `NUMBER_DIGIT`: Number with thousands separator (e.g.: 1,000)\n- `DATETIME`: Date & time (e.g.: Aug 06, 2012 2:03 PM)\n- `DATE`: Date (e.g.: Aug 06, 2012)\n- `TIME`: Time (e.g.: 2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (e.g.: 29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (e.g.: 1 day 5 hours 47 minutes)\nIf ignored, `NUMBER` will be set.',
      ),
    ),
  ),
  unitPosition: v.optional(
    v.pipe(
      v.picklist(['BEFORE', 'AFTER']),
      v.description(
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  displayScale: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of decimal places to display for the field.'),
    ),
  ),
  hideExpression: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostCalcFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostCalcFieldFormSchema
>

export const PreviewAppFormFieldsPostCategoryFieldFormSchema = v.object({
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  enabled: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsPostCategoryFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostCategoryFieldFormSchema
>

export const PreviewAppFormFieldsPostDateFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  unique: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
  defaultNowValue: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostDateFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostDateFieldFormSchema
>

export const PreviewAppFormFieldsPostDatetimeFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  unique: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
  defaultNowValue: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostDatetimeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsPostDecimalFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  maxValue: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The maximum number of characters for the field.'),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1000)),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  unitPosition: v.optional(
    v.pipe(
      v.picklist(['BEFORE', 'AFTER']),
      v.description(
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
  minValue: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The minimum number of characters for the field.'),
    ),
  ),
  unit: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('The Currency settings of the field.'),
    ),
  ),
  unique: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
  displayScale: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of decimal places to display for the field.'),
    ),
  ),
  digit: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostDecimalFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostDecimalFieldFormSchema
>

export const PreviewAppFormFieldsPostEditorFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostEditorFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostEditorFieldFormSchema
>

export const PreviewAppFormFieldsPostEntityFormSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'The code for the default value of User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- For User selection field, one of the following values can be specified:\n- User code (log-in name)\n- Group code\n- Department code\n- Function name `LOGINUSER()`\nDepartments cannot be specified for Apps in Guest spaces.\n- For Group selection field, a Group code can be specified.\n- For Department selection field, one of the following values can be specified:\n- Department code\n- Function name `PRIMARY_ORGANIZATION()`\nDeleted or inactive User/Group/Department cannot be specified.',
    ),
  ),
  type: v.pipe(
    v.picklist(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']),
    v.description(
      'The type of the default value of the User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
    ),
  ),
})

export type PreviewAppFormFieldsPostEntityForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostEntityFormSchema
>

export const PreviewAppFormFieldsPostFieldMappingFormSchema = v.partial(
  v.object({
    relatedField: v.pipe(
      v.string(),
      v.description(
        'The field code of the field set for the mapping source.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
      ),
    ),
    field: v.pipe(
      v.string(),
      v.description(
        'The field code of the field set for the mapping endpoint.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
      ),
    ),
  }),
)

export type PreviewAppFormFieldsPostFieldMappingForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostFieldMappingFormSchema
>

export const PreviewAppFormFieldsPostFileFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  thumbnailSize: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The size of the image thumbnail in pixels.\nSpecify one of the following:\n- `50`\n- `150`\n- `250`\n- `500`',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostFileFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostFileFieldFormSchema
>

export const PreviewAppFormFieldsPostGroupFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  openGroup: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostGroupFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostGroupFieldFormSchema
>

export const PreviewAppFormFieldsPostGroupSelectFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  entities: v.optional(
    v.pipe(
      v.array(PreviewAppFormFieldsPostEntityFormSchema),
      v.description(
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.array(PreviewAppFormFieldsPostEntityFormSchema),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostGroupSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostLinkFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  protocol: v.optional(
    v.pipe(
      v.picklist(['WEB', 'CALL', 'MAIL']),
      v.description(
        'The Link type settings for the field.\nRequired in the Link field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  minLength: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The minimum number of digits for the field.'),
    ),
  ),
  unique: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  maxLength: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The maximum number of digits for the field.'),
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostLinkFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostLinkFieldFormSchema
>

export const PreviewAppFormFieldsPostLookupFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  lookup: v.optional(
    v.pipe(
      v.partial(
        v.object({
          lookupPickerFields: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
            ),
          ),
          relatedKeyField: v.pipe(
            v.string(),
            v.description(
              'The field code of the **Lookup** field.\nRequired if setting the `lookup` parameter.',
            ),
          ),
          relatedApp: v.pipe(
            v.partial(
              v.object({
                app: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'The App ID of the related App of the **Lookup** field.\nEither this parameter or the `lookup.relatedApp.code` parameter is required if setting the `lookup` parameter. If both parameters are set, the `lookup.relatedApp.code` parameter takes priority.',
                  ),
                ),
                code: v.pipe(
                  v.string(),
                  v.description(
                    'The App Code of the related App of the **Lookup** field. Either this parameter or the `lookup.relatedApp.app` parameter is required if setting the `lookup` parameter. If both parameters are set, this parameter takes priority.',
                  ),
                ),
              }),
            ),
            v.description(
              'An object containing the settings of the related App of the **Lookup** field.\nRequired if setting the `lookup` parameter.',
            ),
          ),
          fieldMappings: v.pipe(
            v.array(PreviewAppFormFieldsPostFieldMappingFormSchema),
            v.description('A list of data set for the **Field Mappings** setting.'),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'The default sort order for the **Filter** setting.\nSpecify in query format. For more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
            ),
          ),
          filterCond: v.pipe(
            v.string(),
            v.description(
              'The default filter query for the **Filter** setting.\nSpecify in query format. For more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
            ),
          ),
        }),
      ),
      v.description(
        'An object containing the settings of the **Lookup** field.\nRequired if adding a Lookup field.',
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostLookupFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostLookupFieldFormSchema
>

export const PreviewAppFormFieldsPostModifiedAtFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormFieldsPostModifiedAtFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsPostModifierFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormFieldsPostModifierFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostModifierFieldFormSchema
>

export const PreviewAppFormFieldsPostOptionFormSchema = v.pipe(
  v.object({
    index: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The display order (ascending) of the option, when listed with the other options.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
      ),
    ),
    label: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'The display name of the option.\nSpecify the same value as `{optionname}`.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
        ),
      ),
    ),
  }),
  v.description(
    'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nRequired if setting the `properties.{fieldcode}.options` parameter.\nIf a new option is specified for this parameter, it will be treated as a new option.',
  ),
)

export type PreviewAppFormFieldsPostOptionForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostOptionFormSchema
>

export const PreviewAppFormFieldsPostMultipleCheckFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  options: v.optional(
    v.pipe(
      v.record(v.string(), PreviewAppFormFieldsPostOptionFormSchema),
      v.description(
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  align: v.optional(
    v.pipe(
      v.picklist(['HORIZONTAL', 'VERTICAL']),
      v.description(
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostMultipleCheckFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostMultipleLineTextFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPostMultipleSelectFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  options: v.optional(
    v.pipe(
      v.record(v.string(), PreviewAppFormFieldsPostOptionFormSchema),
      v.description(
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostMultipleSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  entities: v.optional(
    v.pipe(
      v.array(PreviewAppFormFieldsPostEntityFormSchema),
      v.description(
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.array(PreviewAppFormFieldsPostEntityFormSchema),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostOrganizationSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostRecordIdFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormFieldsPostRecordIdFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsPostReferenceTableFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  referenceTable: v.optional(
    v.pipe(
      v.partial(
        v.object({
          condition: v.pipe(
            v.partial(
              v.object({
                relatedField: v.pipe(
                  v.string(),
                  v.description(
                    'The field code of the field selected for **Field in datasource app**.\nRequired if setting the `referenceTable` parameter.',
                  ),
                ),
                field: v.pipe(
                  v.string(),
                  v.description(
                    'The field code of the field selected for **Field in this app**.\nRequired if setting the `referenceTable` parameter.',
                  ),
                ),
              }),
            ),
            v.description(
              'An object containing data of the **Fetch Criteria** setting.\nRequired if setting the `referenceTable` parameter.',
            ),
          ),
          size: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The **Max Records to Display at a Time** setting.\nSpecify one of the following:\n- `1`\n- `3`\n- `5`\n- `10`\n- `20`\n- `30`\n- `40`\n- `50`\nIf ignored, `5` will be set.',
            ),
          ),
          relatedApp: v.pipe(
            v.partial(
              v.object({
                app: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'The App ID of the **Datasource App**.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
                  ),
                ),
                code: v.pipe(
                  v.string(),
                  v.description(
                    'The App Code of the **Datasource App**.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
                  ),
                ),
              }),
            ),
            v.description(
              'An object containing data of the **Datasource App** setting.\nIf this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.\nRequired if setting the `referenceTable` parameter.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
            ),
          ),
          filterCond: v.pipe(
            v.string(),
            v.description(
              'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
            ),
          ),
          displayFields: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of field codes of fields specified in the **Datasource App Fields to Display** setting.\nRequired if setting the `referenceTable` parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'An object containing the settings of the Related Records field.\nRequired when adding a Related Records field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostReferenceTableFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleCheckFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  options: v.optional(
    v.pipe(
      v.record(v.string(), PreviewAppFormFieldsPostOptionFormSchema),
      v.description(
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  align: v.optional(
    v.pipe(
      v.picklist(['HORIZONTAL', 'VERTICAL']),
      v.description(
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostSingleCheckFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleLineTextFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  expression: v.optional(
    v.pipe(
      v.string(),
      v.description('The formula expression used in the field.\nRequired in the Calculated field.'),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  minLength: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The minimum number of digits for the field.'),
    ),
  ),
  unique: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  maxLength: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The maximum number of digits for the field.'),
    ),
  ),
  hideExpression: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostSingleLineTextFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleSelectFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  options: v.optional(
    v.pipe(
      v.record(v.string(), PreviewAppFormFieldsPostOptionFormSchema),
      v.description(
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostSingleSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema = v.object({
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  enabled: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsPostStatusAssigneeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsPostStatusFieldFormSchema = v.object({
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  enabled: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsPostStatusFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostStatusFieldFormSchema
>

export const PreviewAppFormFieldsPostTimeFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  defaultNowValue: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostTimeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostTimeFieldFormSchema
>

export const PreviewAppFormFieldsPostUserSelectFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    ),
  ),
  entities: v.optional(
    v.pipe(
      v.array(PreviewAppFormFieldsPostEntityFormSchema),
      v.description(
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.array(PreviewAppFormFieldsPostEntityFormSchema),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPostUserSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostUserSelectFieldFormSchema
>

type PreviewAppFormFieldsPostTableFormType = {
  noLabel?: boolean | undefined
  code?: string | undefined
  label?: string | undefined
  fields?:
    | {
        [key: string]:
          | v.InferOutput<typeof PreviewAppFormFieldsPostCalcFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostCategoryFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostDateFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostDatetimeFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostDecimalFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostEditorFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostFileFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostGroupFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostGroupSelectFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostLinkFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostLookupFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostModifiedAtFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostModifierFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostMultipleCheckFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostMultipleSelectFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostRecordIdFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostReferenceTableFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostSingleCheckFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostSingleLineTextFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostSingleSelectFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostStatusFieldFormSchema>
          | PreviewAppFormFieldsPostTableFormType
          | v.InferOutput<typeof PreviewAppFormFieldsPostTimeFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPostUserSelectFieldFormSchema>
      }
    | undefined
  type:
    | 'CALC'
    | 'CATEGORY'
    | 'CHECK_BOX'
    | 'CREATED_TIME'
    | 'CREATOR'
    | 'DATE'
    | 'DATETIME'
    | 'DROP_DOWN'
    | 'FILE'
    | 'GROUP'
    | 'GROUP_SELECT'
    | 'LINK'
    | 'MODIFIER'
    | 'MULTI_LINE_TEXT'
    | 'MULTI_SELECT'
    | 'NUMBER'
    | 'ORGANIZATION_SELECT'
    | 'RADIO_BUTTON'
    | 'RECORD_NUMBER'
    | 'REFERENCE_TABLE'
    | 'RICH_TEXT'
    | 'SINGLE_LINE_TEXT'
    | 'STATUS'
    | 'STATUS_ASSIGNEE'
    | 'SUBTABLE'
    | 'TIME'
    | 'UPDATED_TIME'
    | 'USER_SELECT'
}

export const PreviewAppFormFieldsPostTableFormSchema: v.GenericSchema<PreviewAppFormFieldsPostTableFormType> =
  v.object({
    noLabel: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
        ),
      ),
    ),
    code: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
        ),
      ),
    ),
    label: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('The field name.'),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.union([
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
            v.lazy(() => PreviewAppFormFieldsPostTableFormSchema),
            PreviewAppFormFieldsPostTimeFieldFormSchema,
            PreviewAppFormFieldsPostUserSelectFieldFormSchema,
          ]),
        ),
        v.description(
          'An object containing data of fields in a table.\nThe parameters of this object are the same as the `properties` parameter.\nRequired when adding a table.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      ),
    ),
  })

export type PreviewAppFormFieldsPostTableForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostTableFormSchema
>

export const PreviewAppFormFieldsPutCalcFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  unit: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('The Currency settings of the field.'),
    ),
  ),
  expression: v.optional(
    v.pipe(v.string(), v.description('The formula expression used in the field.')),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  format: v.optional(
    v.pipe(
      v.picklist([
        'NUMBER',
        'NUMBER_DIGIT',
        'DATETIME',
        'DATE',
        'TIME',
        'HOUR_MINUTE',
        'DAY_HOUR_MINUTE',
      ]),
      v.description(
        'The display format for fields with calculations:\n- `NUMBER`: Number (1000)\n- `NUMBER_DIGIT`: Number with thousands separator (1,000)\n- `DATETIME`: Date & time (Aug 06, 2012 2:03 PM)\n- `DATE`: Date (Aug 06, 2012)\n- `TIME`: Time (2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (1 day 5 hours 47 minutes)',
      ),
    ),
  ),
  unitPosition: v.optional(
    v.pipe(
      v.picklist(['BEFORE', 'AFTER']),
      v.description(
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  displayScale: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of decimal places to display for the field.'),
    ),
  ),
  hideExpression: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
      ),
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutCalcFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutCalcFieldFormSchema
>

export const PreviewAppFormFieldsPutCategoryFieldFormSchema = v.object({
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  enabled: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsPutCategoryFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutCategoryFieldFormSchema
>

export const PreviewAppFormFieldsPutDateFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  unique: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
      ),
    ),
  ),
  defaultNowValue: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutDateFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutDateFieldFormSchema
>

export const PreviewAppFormFieldsPutDatetimeFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  unique: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
      ),
    ),
  ),
  defaultNowValue: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutDatetimeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsPutDecimalFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  maxValue: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The maximum number of characters for the field.'),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1000)),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  unitPosition: v.optional(
    v.pipe(
      v.picklist(['BEFORE', 'AFTER']),
      v.description(
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
  minValue: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The minimum number of characters for the field.'),
    ),
  ),
  unit: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('The Currency settings of the field.'),
    ),
  ),
  unique: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
      ),
    ),
  ),
  displayScale: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of decimal places to display for the field.'),
    ),
  ),
  digit: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutDecimalFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutDecimalFieldFormSchema
>

export const PreviewAppFormFieldsPutEditorFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutEditorFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutEditorFieldFormSchema
>

export const PreviewAppFormFieldsPutEntityFormSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'The code of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- For User selection fields, specify one of:\n- User login name\n- Group code\n- Department code\n- Function name (`LOGINUSER()` only)\nFor Apps in Guest Spaces, only User, Group, and Function can be specified.\n- For Group selection fields, specify the Group code.\n- For Department selection fields, specify one of:\n- Department code\n- Function name (`PRIMARY_ORGANIZATION()` only)\nDeleted or disabled Users/Groups/Departments cannot be specified.',
    ),
  ),
  type: v.pipe(
    v.picklist(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']),
    v.description(
      'The type of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
    ),
  ),
})

export type PreviewAppFormFieldsPutEntityForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutEntityFormSchema
>

export const PreviewAppFormFieldsPutFieldMappingFormSchema = v.partial(
  v.object({
    relatedField: v.pipe(
      v.string(),
      v.description(
        'The field code of the field set for the mapping source.\nRequired, if setting the `lookup` parameter.',
      ),
    ),
    field: v.pipe(
      v.string(),
      v.description(
        'The field code of the field set for the mapping endpoint. Required, if setting the `lookup` parameter.',
      ),
    ),
  }),
)

export type PreviewAppFormFieldsPutFieldMappingForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutFieldMappingFormSchema
>

export const PreviewAppFormFieldsPutFileFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  thumbnailSize: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The size of the image thumbnail in pixels.\nSpecify one of the following: 50, 150, 250, 500',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutFileFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutFileFieldFormSchema
>

export const PreviewAppFormFieldsPutGroupFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  openGroup: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutGroupFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutGroupFieldFormSchema
>

export const PreviewAppFormFieldsPutGroupSelectFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  entities: v.optional(
    v.pipe(
      v.array(PreviewAppFormFieldsPutEntityFormSchema),
      v.description('An array listing the preset users for the field.'),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.array(PreviewAppFormFieldsPutEntityFormSchema),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutGroupSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutLinkFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  protocol: v.optional(
    v.pipe(
      v.picklist(['WEB', 'CALL', 'MAIL']),
      v.description(
        'The Link type settings for the field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  minLength: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The minimum number of digits for the field.'),
    ),
  ),
  unique: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  maxLength: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The maximum number of digits for the field.'),
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutLinkFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutLinkFieldFormSchema
>

export const PreviewAppFormFieldsPutLookupFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  lookup: v.optional(
    v.pipe(
      v.partial(
        v.object({
          lookupPickerFields: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
            ),
          ),
          relatedKeyField: v.string(),
          relatedApp: v.partial(
            v.object({
              app: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              code: v.string(),
            }),
          ),
          fieldMappings: v.pipe(
            v.array(PreviewAppFormFieldsPutFieldMappingFormSchema),
            v.description('A list of data set for the **Field Mappings** setting.'),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'The default sort order for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
            ),
          ),
          filterCond: v.pipe(
            v.string(),
            v.description(
              'The default filter query for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
            ),
          ),
        }),
      ),
      v.description('An object containing the settings of the Lookup field.'),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutLookupFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutLookupFieldFormSchema
>

export const PreviewAppFormFieldsPutModifiedAtFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormFieldsPutModifiedAtFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsPutModifierFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormFieldsPutModifierFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutModifierFieldFormSchema
>

export const PreviewAppFormFieldsPutOptionFormSchema = v.pipe(
  v.object({
    index: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The display order (ascending) of the option, when listed with the other options.\nRequired, if setting the `properties.{fieldcode}.options` parameter.',
      ),
    ),
    label: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'The display name of the option.\nIf a new option is specified for `properties.{fieldcode}.options.{optionname}`, specify the same value for this parameter.',
        ),
      ),
    ),
  }),
  v.description(
    'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nIf a new option is specified for this parameter, it will be treated as a new option.',
  ),
)

export type PreviewAppFormFieldsPutOptionForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutOptionFormSchema
>

export const PreviewAppFormFieldsPutMultipleCheckFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  options: v.optional(
    v.pipe(
      v.record(v.string(), PreviewAppFormFieldsPutOptionFormSchema),
      v.description("An object including data of the field's options."),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  align: v.optional(
    v.pipe(
      v.picklist(['HORIZONTAL', 'VERTICAL']),
      v.description(
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutMultipleCheckFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutMultipleLineTextFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPutMultipleSelectFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  options: v.optional(
    v.pipe(
      v.record(v.string(), PreviewAppFormFieldsPutOptionFormSchema),
      v.description("An object including data of the field's options."),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutMultipleSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  entities: v.optional(
    v.pipe(
      v.array(PreviewAppFormFieldsPutEntityFormSchema),
      v.description('An array listing the preset users for the field.'),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.array(PreviewAppFormFieldsPutEntityFormSchema),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutOrganizationSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutRecordIdFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormFieldsPutRecordIdFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsPutReferenceTableFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  referenceTable: v.optional(
    v.pipe(
      v.partial(
        v.object({
          condition: v.pipe(
            v.partial(
              v.object({
                relatedField: v.pipe(
                  v.string(),
                  v.description(
                    'The field code of the field selected for **Field in datasource app**.',
                  ),
                ),
                field: v.pipe(
                  v.string(),
                  v.description('The field code of the field selected for **Field in this app**.'),
                ),
              }),
            ),
            v.description('An object containing data of the **Fetch Criteria** setting.'),
          ),
          size: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The **Max Records to Display at a Time** setting.\nSpecify one of the following: 1, 3, 5, 10, 20, 30, 40, 50',
            ),
          ),
          relatedApp: v.pipe(
            v.partial(
              v.object({
                app: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'The App ID of the Datasource App. If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
                  ),
                ),
                code: v.pipe(
                  v.string(),
                  v.description(
                    'The App Code of the Datasource App.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
                  ),
                ),
              }),
            ),
            v.description(
              'An object containing data of the **Datasource App** setting.\nIf this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
            ),
          ),
          filterCond: v.pipe(
            v.string(),
            v.description(
              'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
            ),
          ),
          displayFields: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of field codes of fields specified in the **Datasource App Fields to Display** setting.',
            ),
          ),
        }),
      ),
      v.description('An object containing the settings of the Related Records field.'),
    ),
  ),
})

export type PreviewAppFormFieldsPutReferenceTableFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleCheckFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  options: v.optional(
    v.pipe(
      v.record(v.string(), PreviewAppFormFieldsPutOptionFormSchema),
      v.description("An object including data of the field's options."),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  align: v.optional(
    v.pipe(
      v.picklist(['HORIZONTAL', 'VERTICAL']),
      v.description(
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutSingleCheckFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleLineTextFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  expression: v.optional(
    v.pipe(v.string(), v.description('The formula expression used in the field.')),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  minLength: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The minimum number of digits for the field.'),
    ),
  ),
  unique: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  maxLength: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The maximum number of digits for the field.'),
    ),
  ),
  hideExpression: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
      ),
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutSingleLineTextFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleSelectFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  options: v.optional(
    v.pipe(
      v.record(v.string(), PreviewAppFormFieldsPutOptionFormSchema),
      v.description("An object including data of the field's options."),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutSingleSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema = v.object({
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  enabled: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsPutStatusAssigneeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsPutStatusFieldFormSchema = v.object({
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  enabled: v.optional(v.boolean()),
})

export type PreviewAppFormFieldsPutStatusFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutStatusFieldFormSchema
>

export const PreviewAppFormFieldsPutTimeFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  defaultNowValue: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutTimeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutTimeFieldFormSchema
>

export const PreviewAppFormFieldsPutUserSelectFieldFormSchema = v.object({
  noLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    ),
  ),
  entities: v.optional(
    v.pipe(
      v.array(PreviewAppFormFieldsPutEntityFormSchema),
      v.description('An array listing the preset users for the field.'),
    ),
  ),
  defaultValue: v.optional(
    v.pipe(
      v.array(PreviewAppFormFieldsPutEntityFormSchema),
      v.description(
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The field name.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
      ),
    ),
  ),
})

export type PreviewAppFormFieldsPutUserSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutUserSelectFieldFormSchema
>

type PreviewAppFormFieldsPutTableFormType = {
  noLabel?: boolean | undefined
  code?: string | undefined
  label?: string | undefined
  fields?:
    | {
        [key: string]:
          | v.InferOutput<typeof PreviewAppFormFieldsPutCalcFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutCategoryFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutDateFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutDatetimeFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutDecimalFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutEditorFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutFileFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutGroupFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutGroupSelectFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutLinkFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutLookupFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutModifiedAtFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutModifierFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutMultipleCheckFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutMultipleSelectFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutRecordIdFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutReferenceTableFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutSingleCheckFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutSingleLineTextFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutSingleSelectFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutStatusFieldFormSchema>
          | PreviewAppFormFieldsPutTableFormType
          | v.InferOutput<typeof PreviewAppFormFieldsPutTimeFieldFormSchema>
          | v.InferOutput<typeof PreviewAppFormFieldsPutUserSelectFieldFormSchema>
      }
    | undefined
  type:
    | 'CALC'
    | 'CATEGORY'
    | 'CHECK_BOX'
    | 'CREATED_TIME'
    | 'CREATOR'
    | 'DATE'
    | 'DATETIME'
    | 'DROP_DOWN'
    | 'FILE'
    | 'GROUP'
    | 'GROUP_SELECT'
    | 'LINK'
    | 'MODIFIER'
    | 'MULTI_LINE_TEXT'
    | 'MULTI_SELECT'
    | 'NUMBER'
    | 'ORGANIZATION_SELECT'
    | 'RADIO_BUTTON'
    | 'RECORD_NUMBER'
    | 'REFERENCE_TABLE'
    | 'RICH_TEXT'
    | 'SINGLE_LINE_TEXT'
    | 'STATUS'
    | 'STATUS_ASSIGNEE'
    | 'SUBTABLE'
    | 'TIME'
    | 'UPDATED_TIME'
    | 'USER_SELECT'
}

export const PreviewAppFormFieldsPutTableFormSchema: v.GenericSchema<PreviewAppFormFieldsPutTableFormType> =
  v.object({
    noLabel: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
        ),
      ),
    ),
    code: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
        ),
      ),
    ),
    label: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('The field name.'),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.union([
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
            v.lazy(() => PreviewAppFormFieldsPutTableFormSchema),
            PreviewAppFormFieldsPutTimeFieldFormSchema,
            PreviewAppFormFieldsPutUserSelectFieldFormSchema,
          ]),
        ),
        v.description(
          'An object containing data of fields in a table.\nThe parameters of this object are the same as the properties parameter.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      ),
    ),
  })

export type PreviewAppFormFieldsPutTableForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutTableFormSchema
>

export const PreviewAppFormLayoutGetCalcFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetCalcField = v.InferOutput<
  typeof PreviewAppFormLayoutGetCalcFieldSchema
>

export const PreviewAppFormLayoutGetCreatedAtFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetCreatedAtField = v.InferOutput<
  typeof PreviewAppFormLayoutGetCreatedAtFieldSchema
>

export const PreviewAppFormLayoutGetCreatorFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetCreatorField = v.InferOutput<
  typeof PreviewAppFormLayoutGetCreatorFieldSchema
>

export const PreviewAppFormLayoutGetDateFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetDateField = v.InferOutput<
  typeof PreviewAppFormLayoutGetDateFieldSchema
>

export const PreviewAppFormLayoutGetDatetimeFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetDatetimeField = v.InferOutput<
  typeof PreviewAppFormLayoutGetDatetimeFieldSchema
>

export const PreviewAppFormLayoutGetDecimalFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetDecimalField = v.InferOutput<
  typeof PreviewAppFormLayoutGetDecimalFieldSchema
>

export const PreviewAppFormLayoutGetEditorFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        innerHeight: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetEditorField = v.InferOutput<
  typeof PreviewAppFormLayoutGetEditorFieldSchema
>

export const PreviewAppFormLayoutGetFileFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetFileField = v.InferOutput<
  typeof PreviewAppFormLayoutGetFileFieldSchema
>

export const PreviewAppFormLayoutGetLabelFieldSchema = v.object({
  elementId: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  label: v.optional(v.string()),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetLabelField = v.InferOutput<
  typeof PreviewAppFormLayoutGetLabelFieldSchema
>

export const PreviewAppFormLayoutGetSingleLineTextFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetSingleLineTextField = v.InferOutput<
  typeof PreviewAppFormLayoutGetSingleLineTextFieldSchema
>

export const PreviewAppFormLayoutGetMultipleLineTextFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        innerHeight: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetMultipleLineTextField = v.InferOutput<
  typeof PreviewAppFormLayoutGetMultipleLineTextFieldSchema
>

export const PreviewAppFormLayoutGetMultipleCheckFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetMultipleCheckField = v.InferOutput<
  typeof PreviewAppFormLayoutGetMultipleCheckFieldSchema
>

export const PreviewAppFormLayoutGetSingleCheckFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetSingleCheckField = v.InferOutput<
  typeof PreviewAppFormLayoutGetSingleCheckFieldSchema
>

export const PreviewAppFormLayoutGetSingleSelectFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetSingleSelectField = v.InferOutput<
  typeof PreviewAppFormLayoutGetSingleSelectFieldSchema
>

export const PreviewAppFormLayoutGetMultipleSelectFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetMultipleSelectField = v.InferOutput<
  typeof PreviewAppFormLayoutGetMultipleSelectFieldSchema
>

export const PreviewAppFormLayoutGetTimeFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetTimeField = v.InferOutput<
  typeof PreviewAppFormLayoutGetTimeFieldSchema
>

export const PreviewAppFormLayoutGetUserSelectFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetUserSelectField = v.InferOutput<
  typeof PreviewAppFormLayoutGetUserSelectFieldSchema
>

export const PreviewAppFormLayoutGetLinkFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetLinkField = v.InferOutput<
  typeof PreviewAppFormLayoutGetLinkFieldSchema
>

export const PreviewAppFormLayoutGetLookupFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetLookupField = v.InferOutput<
  typeof PreviewAppFormLayoutGetLookupFieldSchema
>

export const PreviewAppFormLayoutGetReferenceTableFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetReferenceTableField = v.InferOutput<
  typeof PreviewAppFormLayoutGetReferenceTableFieldSchema
>

export const PreviewAppFormLayoutGetSpacerFieldSchema = v.object({
  elementId: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        height: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetSpacerField = v.InferOutput<
  typeof PreviewAppFormLayoutGetSpacerFieldSchema
>

export const PreviewAppFormLayoutGetHrFieldSchema = v.object({
  elementId: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetHrField = v.InferOutput<
  typeof PreviewAppFormLayoutGetHrFieldSchema
>

export const PreviewAppFormLayoutGetRecordIdFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetRecordIdField = v.InferOutput<
  typeof PreviewAppFormLayoutGetRecordIdFieldSchema
>

export const PreviewAppFormLayoutGetModifierFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetModifierField = v.InferOutput<
  typeof PreviewAppFormLayoutGetModifierFieldSchema
>

export const PreviewAppFormLayoutGetModifiedAtFieldSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  size: v.optional(
    v.partial(
      v.object({
        width: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ),
  type: v.picklist([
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
  ]),
})

export type PreviewAppFormLayoutGetModifiedAtField = v.InferOutput<
  typeof PreviewAppFormLayoutGetModifiedAtFieldSchema
>

export const PreviewAppFormLayoutGetRowSchema = v.object({
  fields: v.array(
    v.union([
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
  type: v.picklist(['ROW', 'SUBTABLE', 'GROUP']),
})

export type PreviewAppFormLayoutGetRow = v.InferOutput<typeof PreviewAppFormLayoutGetRowSchema>

export const PreviewAppFormLayoutGetGroupRowSchema = v.object({
  layout: v.optional(v.array(PreviewAppFormLayoutGetRowSchema)),
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  type: v.picklist(['ROW', 'SUBTABLE', 'GROUP']),
})

export type PreviewAppFormLayoutGetGroupRow = v.InferOutput<
  typeof PreviewAppFormLayoutGetGroupRowSchema
>

export const PreviewAppFormLayoutGetSubtableRowSchema = v.object({
  code: v.pipe(v.string(), v.maxCodePoints(128)),
  fields: v.array(
    v.union([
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
  type: v.picklist(['ROW', 'SUBTABLE', 'GROUP']),
})

export type PreviewAppFormLayoutGetSubtableRow = v.InferOutput<
  typeof PreviewAppFormLayoutGetSubtableRowSchema
>

export const PreviewAppFormLayoutPutCalcFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutCalcField = v.InferOutput<
  typeof PreviewAppFormLayoutPutCalcFieldSchema
>

export const PreviewAppFormLayoutPutCreatedAtFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutCreatedAtField = v.InferOutput<
  typeof PreviewAppFormLayoutPutCreatedAtFieldSchema
>

export const PreviewAppFormLayoutPutCreatorFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutCreatorField = v.InferOutput<
  typeof PreviewAppFormLayoutPutCreatorFieldSchema
>

export const PreviewAppFormLayoutPutDateFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutDateField = v.InferOutput<
  typeof PreviewAppFormLayoutPutDateFieldSchema
>

export const PreviewAppFormLayoutPutDatetimeFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutDatetimeField = v.InferOutput<
  typeof PreviewAppFormLayoutPutDatetimeFieldSchema
>

export const PreviewAppFormLayoutPutDecimalFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutDecimalField = v.InferOutput<
  typeof PreviewAppFormLayoutPutDecimalFieldSchema
>

export const PreviewAppFormLayoutPutEditorFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          innerHeight: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
            ),
          ),
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutEditorField = v.InferOutput<
  typeof PreviewAppFormLayoutPutEditorFieldSchema
>

export const PreviewAppFormLayoutPutFileFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutFileField = v.InferOutput<
  typeof PreviewAppFormLayoutPutFileFieldSchema
>

export const PreviewAppFormLayoutPutLabelFieldSchema = v.object({
  elementId: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description(
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
      ),
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The text to set into the Label field.\nOnly specify for Label fields. If ignored, an empty string is set.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutLabelField = v.InferOutput<
  typeof PreviewAppFormLayoutPutLabelFieldSchema
>

export const PreviewAppFormLayoutPutSingleLineTextFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutSingleLineTextField = v.InferOutput<
  typeof PreviewAppFormLayoutPutSingleLineTextFieldSchema
>

export const PreviewAppFormLayoutPutMultipleLineTextFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          innerHeight: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
            ),
          ),
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutMultipleLineTextField = v.InferOutput<
  typeof PreviewAppFormLayoutPutMultipleLineTextFieldSchema
>

export const PreviewAppFormLayoutPutMultipleCheckFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutMultipleCheckField = v.InferOutput<
  typeof PreviewAppFormLayoutPutMultipleCheckFieldSchema
>

export const PreviewAppFormLayoutPutSingleCheckFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutSingleCheckField = v.InferOutput<
  typeof PreviewAppFormLayoutPutSingleCheckFieldSchema
>

export const PreviewAppFormLayoutPutSingleSelectFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutSingleSelectField = v.InferOutput<
  typeof PreviewAppFormLayoutPutSingleSelectFieldSchema
>

export const PreviewAppFormLayoutPutMultipleSelectFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutMultipleSelectField = v.InferOutput<
  typeof PreviewAppFormLayoutPutMultipleSelectFieldSchema
>

export const PreviewAppFormLayoutPutTimeFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutTimeField = v.InferOutput<
  typeof PreviewAppFormLayoutPutTimeFieldSchema
>

export const PreviewAppFormLayoutPutUserSelectFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutUserSelectField = v.InferOutput<
  typeof PreviewAppFormLayoutPutUserSelectFieldSchema
>

export const PreviewAppFormLayoutPutLinkFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutLinkField = v.InferOutput<
  typeof PreviewAppFormLayoutPutLinkFieldSchema
>

export const PreviewAppFormLayoutPutLookupFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutLookupField = v.InferOutput<
  typeof PreviewAppFormLayoutPutLookupFieldSchema
>

export const PreviewAppFormLayoutPutReferenceTableFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutReferenceTableField = v.InferOutput<
  typeof PreviewAppFormLayoutPutReferenceTableFieldSchema
>

export const PreviewAppFormLayoutPutSpacerFieldSchema = v.object({
  elementId: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description(
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
      ),
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
          height: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The height of the field in pixels, including the height of the field name.\nOnly Blank space fields can use this parameter.',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutSpacerField = v.InferOutput<
  typeof PreviewAppFormLayoutPutSpacerFieldSchema
>

export const PreviewAppFormLayoutPutHrFieldSchema = v.object({
  elementId: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description(
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
      ),
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutHrField = v.InferOutput<
  typeof PreviewAppFormLayoutPutHrFieldSchema
>

export const PreviewAppFormLayoutPutRecordIdFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutRecordIdField = v.InferOutput<
  typeof PreviewAppFormLayoutPutRecordIdFieldSchema
>

export const PreviewAppFormLayoutPutModifierFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutModifierField = v.InferOutput<
  typeof PreviewAppFormLayoutPutModifierFieldSchema
>

export const PreviewAppFormLayoutPutModifiedAtFieldSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  ),
  size: v.optional(
    v.pipe(
      v.partial(
        v.object({
          width: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
            ),
          ),
        }),
      ),
      v.description(
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  ),
})

export type PreviewAppFormLayoutPutModifiedAtField = v.InferOutput<
  typeof PreviewAppFormLayoutPutModifiedAtFieldSchema
>

export const PreviewAppFormLayoutPutRowSchema = v.object({
  fields: v.pipe(
    v.array(
      v.union([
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
    ),
    v.description('The list of fields in the row.'),
  ),
  type: v.pipe(
    v.picklist(['ROW', 'SUBTABLE', 'GROUP']),
    v.description(
      'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    ),
  ),
})

export type PreviewAppFormLayoutPutRow = v.InferOutput<typeof PreviewAppFormLayoutPutRowSchema>

export const PreviewAppFormLayoutPutGroupRowSchema = v.object({
  layout: v.optional(
    v.pipe(
      v.array(PreviewAppFormLayoutPutRowSchema),
      v.description(
        'A list of field layouts for each row inside a Group field.\nThe parameters for this are the same for the `layout` property.',
      ),
    ),
  ),
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
    ),
  ),
  type: v.pipe(
    v.picklist(['ROW', 'SUBTABLE', 'GROUP']),
    v.description(
      'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    ),
  ),
})

export type PreviewAppFormLayoutPutGroupRow = v.InferOutput<
  typeof PreviewAppFormLayoutPutGroupRowSchema
>

export const PreviewAppFormLayoutPutSubtableRowSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description(
      'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
    ),
  ),
  fields: v.pipe(
    v.array(
      v.union([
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
    ),
    v.description('The list of fields in the row.'),
  ),
  type: v.pipe(
    v.picklist(['ROW', 'SUBTABLE', 'GROUP']),
    v.description(
      'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    ),
  ),
})

export type PreviewAppFormLayoutPutSubtableRow = v.InferOutput<
  typeof PreviewAppFormLayoutPutSubtableRowSchema
>

export const PreviewAppNotificationsGeneralGetNotificationSchema = v.partial(
  v.object({
    recordEdited: v.boolean(),
    recordAdded: v.boolean(),
    statusChanged: v.boolean(),
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.string(),
        type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
      }),
    ),
    fileImported: v.boolean(),
    commentAdded: v.boolean(),
  }),
)

export type PreviewAppNotificationsGeneralGetNotification = v.InferOutput<
  typeof PreviewAppNotificationsGeneralGetNotificationSchema
>

export const PreviewAppNotificationsGeneralPutNotificationSchema = v.object({
  recordEdited: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Option to notify the entity when a record is edited.\n- `true`: Notify when a record is edited\n- `false`: Do not notify when a record is edited\nIf ignored, this value is false.',
      ),
    ),
  ),
  recordAdded: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Option to notify the entity when a record is added.\n- `true`: Notify when a record is added\n- `false`: Do not notify when a record is added\nIf ignored, this value is false.',
      ),
    ),
  ),
  statusChanged: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Option to notify the entity when a status is changed.\n- `true`: Notify when a status is changed\n- `false`: Do not notify when a status is changed\nIf ignored, this value is false.',
      ),
    ),
  ),
  includeSubs: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the General Notification settings\n- `false`: Affiliated departments do not inherit the General Notification settings\nIf ignored, this value is false.',
      ),
    ),
  ),
  entity: v.pipe(
    v.object({
      code: v.pipe(
        v.string(),
        v.description(
          'The code of the entity the General Notification settings are configured to.\nSpecify the field code if the **notifications[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
        ),
      ),
      type: v.pipe(
        v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
        v.description(
          'The type of the entity the General Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
        ),
      ),
    }),
    v.description(
      'An object containing data of the entity the General Notification settings are configured to.\nRequired when specifying the **notifications** parameter.',
    ),
  ),
  fileImported: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Option to notify the entity when a file is imported.\n- `true`: Notify when a file is imported\n- `false`: Do not notify when a file is imported\nIf ignored, this value is false.',
      ),
    ),
  ),
  commentAdded: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Option to notify the entity when a comment is posted.\n- `true`: Notify when a comment is posted\n- `false`: Do not notify when a comment is posted\nIf ignored, this value is false.',
      ),
    ),
  ),
})

export type PreviewAppNotificationsGeneralPutNotification = v.InferOutput<
  typeof PreviewAppNotificationsGeneralPutNotificationSchema
>

export const PreviewAppNotificationsPerRecordGetTargetSchema = v.partial(
  v.object({
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.string(),
        type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
      }),
    ),
  }),
)

export type PreviewAppNotificationsPerRecordGetTarget = v.InferOutput<
  typeof PreviewAppNotificationsPerRecordGetTargetSchema
>

export const PreviewAppNotificationsPerRecordGetNotificationSchema = v.partial(
  v.object({
    filterCond: v.string(),
    title: v.string(),
    targets: v.array(PreviewAppNotificationsPerRecordGetTargetSchema),
  }),
)

export type PreviewAppNotificationsPerRecordGetNotification = v.InferOutput<
  typeof PreviewAppNotificationsPerRecordGetNotificationSchema
>

export const PreviewAppNotificationsPerRecordPutTargetSchema = v.object({
  includeSubs: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Per Record Notification settings\n- `false`: Affiliated departments do not inherit the Per Record Notification settings\nIf ignored, this value is false.',
      ),
    ),
  ),
  entity: v.pipe(
    v.object({
      code: v.pipe(
        v.string(),
        v.description(
          'The code of the entity the Per Record Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
        ),
      ),
      type: v.pipe(
        v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
        v.description(
          'The type of the entity the Per Record Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
        ),
      ),
    }),
    v.description(
      'An object containing entity details per recipient of the Per Record Notification.\nRequired when specifying the **notifications** parameter.',
    ),
  ),
})

export type PreviewAppNotificationsPerRecordPutTarget = v.InferOutput<
  typeof PreviewAppNotificationsPerRecordPutTargetSchema
>

export const PreviewAppNotificationsPerRecordPutNotificationSchema = v.object({
  filterCond: v.pipe(
    v.string(),
    v.description(
      "The record's filter condition in query string format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nRequired when specifying the **notifications** parameter.",
    ),
  ),
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description(
        'The notification subject saved under "Summary".\nIf ignored, the notification subject will be an empty string.',
      ),
    ),
  ),
  targets: v.pipe(
    v.array(PreviewAppNotificationsPerRecordPutTargetSchema),
    v.description(
      'An array of objects containing the recipients of the Per Record Notification.\nIf the array is empty, the Per Record Notification will not have a recipient.\nRequired when specifying the **notifications** parameter.',
    ),
  ),
})

export type PreviewAppNotificationsPerRecordPutNotification = v.InferOutput<
  typeof PreviewAppNotificationsPerRecordPutNotificationSchema
>

export const PreviewAppNotificationsReminderGetTimingRelativeSchema = v.partial(
  v.object({
    hoursLater: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    code: v.string(),
    daysLater: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PreviewAppNotificationsReminderGetTimingRelative = v.InferOutput<
  typeof PreviewAppNotificationsReminderGetTimingRelativeSchema
>

export const PreviewAppNotificationsReminderGetTimingAbsoluteSchema = v.partial(
  v.object({
    code: v.string(),
    time: v.string(),
    daysLater: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PreviewAppNotificationsReminderGetTimingAbsolute = v.InferOutput<
  typeof PreviewAppNotificationsReminderGetTimingAbsoluteSchema
>

export const PreviewAppNotificationsReminderGetTargetSchema = v.partial(
  v.object({
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.string(),
        type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
      }),
    ),
  }),
)

export type PreviewAppNotificationsReminderGetTarget = v.InferOutput<
  typeof PreviewAppNotificationsReminderGetTargetSchema
>

export const PreviewAppNotificationsReminderGetNotificationSchema = v.partial(
  v.object({
    timing: v.union([
      PreviewAppNotificationsReminderGetTimingRelativeSchema,
      PreviewAppNotificationsReminderGetTimingAbsoluteSchema,
    ]),
    filterCond: v.string(),
    title: v.string(),
    targets: v.array(PreviewAppNotificationsReminderGetTargetSchema),
  }),
)

export type PreviewAppNotificationsReminderGetNotification = v.InferOutput<
  typeof PreviewAppNotificationsReminderGetNotificationSchema
>

export const PreviewAppNotificationsReminderPutTimingRelativeSchema = v.object({
  hoursLater: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The number of hours after the **notifications[].timing.code** datetime shifted by **daysLater** when the Reminder notification is sent.\nInput a negative value for the number of hours before the **notifications[].timing.code** datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.time** parameter.',
    ),
  ),
  code: v.pipe(
    v.string(),
    v.description(
      "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
    ),
  ),
  daysLater: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
    ),
  ),
})

export type PreviewAppNotificationsReminderPutTimingRelative = v.InferOutput<
  typeof PreviewAppNotificationsReminderPutTimingRelativeSchema
>

export const PreviewAppNotificationsReminderPutTimingAbsoluteSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
    ),
  ),
  time: v.pipe(
    v.string(),
    v.description(
      'The time when the Reminder notification is sent.\nInput the time in **HH:MM** format.\nMM must be "00", "10", "20", "30", "40" or "50".\nExamples: "09:00", "14:30", or "23:50"\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.hoursLater** parameter.',
    ),
  ),
  daysLater: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
    ),
  ),
})

export type PreviewAppNotificationsReminderPutTimingAbsolute = v.InferOutput<
  typeof PreviewAppNotificationsReminderPutTimingAbsoluteSchema
>

export const PreviewAppNotificationsReminderPutTargetSchema = v.object({
  includeSubs: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Reminder Notification settings\n- `false`: Affiliated departments do not inherit the Reminder Notification settings\nIf ignored, this value is false.',
      ),
    ),
  ),
  entity: v.pipe(
    v.object({
      code: v.pipe(
        v.string(),
        v.description(
          'The code of the entity the Reminder Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, the login name is preceded by **guest/**.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
        ),
      ),
      type: v.pipe(
        v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
        v.description(
          'The type of the entity the Reminder Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
        ),
      ),
    }),
    v.description(
      'An object containing entity details per recipient of the Reminder Notification.\nRequired when specifying the **notifications[].targets** parameter.',
    ),
  ),
})

export type PreviewAppNotificationsReminderPutTarget = v.InferOutput<
  typeof PreviewAppNotificationsReminderPutTargetSchema
>

export const PreviewAppNotificationsReminderPutNotificationSchema = v.object({
  timing: v.pipe(
    v.union([
      PreviewAppNotificationsReminderPutTimingRelativeSchema,
      PreviewAppNotificationsReminderPutTimingAbsoluteSchema,
    ]),
    v.description(
      "An object containing the Reminder notification's timing.\nRequired when specifying the **notifications** parameter.",
    ),
  ),
  filterCond: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The record\'s filter condition in query string format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nThe following cases will have the same result:\n- "All records" is specified.\n- "null" is specified.\n- An empty string is specified.\n- The parameter is ignored.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
      ),
    ),
  ),
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description(
        'The notification subject that is saved under "Summary".\nThe maximum limit is 100 characters.\nIf ignored, the notification subject will be an empty string.',
      ),
    ),
  ),
  targets: v.pipe(
    v.array(PreviewAppNotificationsReminderPutTargetSchema),
    v.description(
      'An array of objects containing the recipients of the Reminder Notification.\nRequired when specifying the **notifications** parameter.',
    ),
  ),
})

export type PreviewAppNotificationsReminderPutNotification = v.InferOutput<
  typeof PreviewAppNotificationsReminderPutNotificationSchema
>

export const PreviewAppPluginsGetPluginFormSchema = v.partial(
  v.object({ name: v.string(), id: v.string(), enabled: v.boolean() }),
)

export type PreviewAppPluginsGetPluginForm = v.InferOutput<
  typeof PreviewAppPluginsGetPluginFormSchema
>

export const PreviewAppReportsGetFieldAggregationSchema = v.partial(
  v.object({ code: v.string(), type: v.picklist(['SUM', 'AVERAGE', 'MAX', 'MIN']) }),
)

export type PreviewAppReportsGetFieldAggregation = v.InferOutput<
  typeof PreviewAppReportsGetFieldAggregationSchema
>

export const PreviewAppReportsGetGroupSchema = v.partial(v.object({ code: v.string() }))

export type PreviewAppReportsGetGroup = v.InferOutput<typeof PreviewAppReportsGetGroupSchema>

export const PreviewAppReportsGetGroupDateSchema = v.partial(
  v.object({ code: v.string(), per: v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY']) }),
)

export type PreviewAppReportsGetGroupDate = v.InferOutput<
  typeof PreviewAppReportsGetGroupDateSchema
>

export const PreviewAppReportsGetGroupDateTimeSchema = v.partial(
  v.object({
    code: v.string(),
    per: v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE']),
  }),
)

export type PreviewAppReportsGetGroupDateTime = v.InferOutput<
  typeof PreviewAppReportsGetGroupDateTimeSchema
>

export const PreviewAppReportsGetGroupTimeSchema = v.partial(
  v.object({ code: v.string(), per: v.picklist(['HOUR', 'MINUTE']) }),
)

export type PreviewAppReportsGetGroupTime = v.InferOutput<
  typeof PreviewAppReportsGetGroupTimeSchema
>

export const PreviewAppReportsGetPeriodDaySchema = v.partial(
  v.object({ time: v.string(), every: v.literal('DAY') }),
)

export type PreviewAppReportsGetPeriodDay = v.InferOutput<
  typeof PreviewAppReportsGetPeriodDaySchema
>

export const PreviewAppReportsGetPeriodHourSchema = v.partial(
  v.object({
    every: v.literal('HOUR'),
    minute: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PreviewAppReportsGetPeriodHour = v.InferOutput<
  typeof PreviewAppReportsGetPeriodHourSchema
>

export const PreviewAppReportsGetPeriodMonthSchema = v.partial(
  v.object({ dayOfMonth: v.string(), time: v.string(), every: v.literal('MONTH') }),
)

export type PreviewAppReportsGetPeriodMonth = v.InferOutput<
  typeof PreviewAppReportsGetPeriodMonthSchema
>

export const PreviewAppReportsGetPeriodQuarterSchema = v.partial(
  v.object({
    dayOfMonth: v.string(),
    pattern: v.picklist(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC']),
    time: v.string(),
    every: v.literal('QUARTER'),
  }),
)

export type PreviewAppReportsGetPeriodQuarter = v.InferOutput<
  typeof PreviewAppReportsGetPeriodQuarterSchema
>

export const PreviewAppReportsGetPeriodWeekSchema = v.partial(
  v.object({
    dayOfWeek: v.picklist([
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]),
    time: v.string(),
    every: v.literal('WEEK'),
  }),
)

export type PreviewAppReportsGetPeriodWeek = v.InferOutput<
  typeof PreviewAppReportsGetPeriodWeekSchema
>

export const PreviewAppReportsGetPeriodYearSchema = v.partial(
  v.object({
    month: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    dayOfMonth: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    time: v.string(),
    every: v.literal('YEAR'),
  }),
)

export type PreviewAppReportsGetPeriodYear = v.InferOutput<
  typeof PreviewAppReportsGetPeriodYearSchema
>

export const PreviewAppReportsGetRecordAggregationSchema = v.partial(
  v.object({ type: v.literal('COUNT') }),
)

export type PreviewAppReportsGetRecordAggregation = v.InferOutput<
  typeof PreviewAppReportsGetRecordAggregationSchema
>

export const PreviewAppReportsGetSortSchema = v.partial(
  v.object({
    by: v.picklist(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3']),
    order: v.picklist(['ASC', 'DESC']),
  }),
)

export type PreviewAppReportsGetSort = v.InferOutput<typeof PreviewAppReportsGetSortSchema>

export const PreviewAppReportsGetReportSchema = v.partial(
  v.object({
    periodicReport: v.nullable(
      v.partial(
        v.object({
          period: v.union([
            PreviewAppReportsGetPeriodYearSchema,
            PreviewAppReportsGetPeriodQuarterSchema,
            PreviewAppReportsGetPeriodMonthSchema,
            PreviewAppReportsGetPeriodWeekSchema,
            PreviewAppReportsGetPeriodDaySchema,
            PreviewAppReportsGetPeriodHourSchema,
          ]),
          active: v.boolean(),
        }),
      ),
    ),
    chartType: v.picklist([
      'PIE',
      'LINE',
      'SPLINE',
      'TABLE',
      'PIVOT_TABLE',
      'BAR',
      'COLUMN',
      'AREA',
      'SPLINE_AREA',
    ]),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    groups: v.array(
      v.union([
        PreviewAppReportsGetGroupSchema,
        PreviewAppReportsGetGroupDateTimeSchema,
        PreviewAppReportsGetGroupDateSchema,
        PreviewAppReportsGetGroupTimeSchema,
      ]),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    filterCond: v.string(),
    aggregations: v.array(
      v.union([
        PreviewAppReportsGetRecordAggregationSchema,
        PreviewAppReportsGetFieldAggregationSchema,
      ]),
    ),
    sorts: v.array(PreviewAppReportsGetSortSchema),
  }),
)

export type PreviewAppReportsGetReport = v.InferOutput<typeof PreviewAppReportsGetReportSchema>

export const PreviewAppReportsGetReportWithChartModeSchema = v.partial(
  v.object({
    periodicReport: v.nullable(
      v.partial(
        v.object({
          period: v.union([
            PreviewAppReportsGetPeriodYearSchema,
            PreviewAppReportsGetPeriodQuarterSchema,
            PreviewAppReportsGetPeriodMonthSchema,
            PreviewAppReportsGetPeriodWeekSchema,
            PreviewAppReportsGetPeriodDaySchema,
            PreviewAppReportsGetPeriodHourSchema,
          ]),
          active: v.boolean(),
        }),
      ),
    ),
    chartType: v.picklist([
      'PIE',
      'LINE',
      'SPLINE',
      'TABLE',
      'PIVOT_TABLE',
      'BAR',
      'COLUMN',
      'AREA',
      'SPLINE_AREA',
    ]),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    groups: v.array(
      v.union([
        PreviewAppReportsGetGroupSchema,
        PreviewAppReportsGetGroupDateTimeSchema,
        PreviewAppReportsGetGroupDateSchema,
        PreviewAppReportsGetGroupTimeSchema,
      ]),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    chartMode: v.picklist(['NORMAL', 'STACKED', 'PERCENTAGE']),
    filterCond: v.string(),
    aggregations: v.array(
      v.union([
        PreviewAppReportsGetRecordAggregationSchema,
        PreviewAppReportsGetFieldAggregationSchema,
      ]),
    ),
    sorts: v.array(PreviewAppReportsGetSortSchema),
  }),
)

export type PreviewAppReportsGetReportWithChartMode = v.InferOutput<
  typeof PreviewAppReportsGetReportWithChartModeSchema
>

export const PreviewAppReportsPutFieldAggregationSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'The field code of the field to be used in the "Function" option.\nElements with **type** set to **SUM** or **AVERAGE** can specify the following fields:\n- **Number** fields\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nElements with **type** set to **MAX** or **MIN** can specify the following fields:\n- **Number** field\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Date & time) within tables\n- **Calculated** fields (Date) within tables\n- **Calculated** fields (Time) within tables\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Date** fields within tables\n- **Date and time** fields within tables\n- **Time** fields within tables\n- **Created datetime** fields within tables\n- **Updated datetime** fields within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nRequired for each element of the **reports.{graphname}.aggregations** parameter, except for elements with **type** set to **COUNT**.',
    ),
  ),
  type: v.pipe(
    v.picklist(['SUM', 'AVERAGE', 'MAX', 'MIN']),
    v.description(
      'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
    ),
  ),
})

export type PreviewAppReportsPutFieldAggregation = v.InferOutput<
  typeof PreviewAppReportsPutFieldAggregationSchema
>

export const PreviewAppReportsPutGroupSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'The field code of the field used to determine the "Group by" option.\nRequired when specifying the **reports.{graphname}.groups** parameter.',
    ),
  ),
  per: v.optional(
    v.pipe(
      v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE']),
      v.description(
        'The time unit used for the "Group by" option.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\n- **MINUTE**: by the minute\nThe following time units ​​can be specified for each field type set to **reports.{graphname}.groups[].code**:\n- Created datetime: All values\n- Updated datetime: All values\n- Date and time: All values\n- Date: **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**\n- Time: **HOUR** or **MINUTE**\nRequired if one of the fields above is specified in **reports.{graphname}.groups[].code**.',
      ),
    ),
  ),
})

export type PreviewAppReportsPutGroup = v.InferOutput<typeof PreviewAppReportsPutGroupSchema>

export const PreviewAppReportsPutPeriodDaySchema = v.object({
  time: v.pipe(
    v.string(),
    v.description(
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    ),
  ),
  every: v.pipe(
    v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR']),
    v.description(
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    ),
  ),
})

export type PreviewAppReportsPutPeriodDay = v.InferOutput<
  typeof PreviewAppReportsPutPeriodDaySchema
>

export const PreviewAppReportsPutPeriodHourSchema = v.object({
  every: v.pipe(
    v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR']),
    v.description(
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    ),
  ),
  minute: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The minute when the hourly Periodic Report will be generated.\nSet as "0", "10", "20", "30", "40" or "50".\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **HOUR**.',
    ),
  ),
})

export type PreviewAppReportsPutPeriodHour = v.InferOutput<
  typeof PreviewAppReportsPutPeriodHourSchema
>

export const PreviewAppReportsPutPeriodYearSchema = v.object({
  month: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The month when the Periodic Report will be generated.\nSpecify the month as an integer, ranging from 1 (January) to 12 (December).\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**.',
    ),
  ),
  dayOfMonth: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    ),
  ),
  time: v.pipe(
    v.string(),
    v.description(
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    ),
  ),
  every: v.pipe(
    v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR']),
    v.description(
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    ),
  ),
})

export type PreviewAppReportsPutPeriodYear = v.InferOutput<
  typeof PreviewAppReportsPutPeriodYearSchema
>

export const PreviewAppReportsPutPeriodQuarterSchema = v.object({
  dayOfMonth: v.pipe(
    v.string(),
    v.description(
      'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    ),
  ),
  pattern: v.pipe(
    v.picklist(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC']),
    v.description(
      'The months when the quarterly Periodic Report will be generated.\n- **JAN_APR_JUL_OCT**: January, April, July, October\n- **FEB_MAY_AUG_NOV**: February, May, August, November\n- **MAR_JUN_SEP_DEC**: March, June, September, December\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER**.',
    ),
  ),
  time: v.pipe(
    v.string(),
    v.description(
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    ),
  ),
  every: v.pipe(
    v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR']),
    v.description(
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    ),
  ),
})

export type PreviewAppReportsPutPeriodQuarter = v.InferOutput<
  typeof PreviewAppReportsPutPeriodQuarterSchema
>

export const PreviewAppReportsPutPeriodMonthSchema = v.object({
  dayOfMonth: v.pipe(
    v.string(),
    v.description(
      'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    ),
  ),
  time: v.pipe(
    v.string(),
    v.description(
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    ),
  ),
  every: v.pipe(
    v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR']),
    v.description(
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    ),
  ),
})

export type PreviewAppReportsPutPeriodMonth = v.InferOutput<
  typeof PreviewAppReportsPutPeriodMonthSchema
>

export const PreviewAppReportsPutPeriodWeekSchema = v.object({
  dayOfWeek: v.pipe(
    v.picklist(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']),
    v.description(
      'The day of the week when the Periodic Report will be generated.\n- **SUNDAY**\n- **MONDAY**\n- **TUESDAY**\n- **WEDNESDAY**\n- **THURSDAY**\n- **FRIDAY**\n- **SATURDAY**\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **WEEK**.',
    ),
  ),
  time: v.pipe(
    v.string(),
    v.description(
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    ),
  ),
  every: v.pipe(
    v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR']),
    v.description(
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    ),
  ),
})

export type PreviewAppReportsPutPeriodWeek = v.InferOutput<
  typeof PreviewAppReportsPutPeriodWeekSchema
>

export const PreviewAppReportsPutPeriodicReportSchema = v.pipe(
  v.partial(
    v.object({
      period: v.pipe(
        v.union([
          PreviewAppReportsPutPeriodYearSchema,
          PreviewAppReportsPutPeriodQuarterSchema,
          PreviewAppReportsPutPeriodMonthSchema,
          PreviewAppReportsPutPeriodWeekSchema,
          PreviewAppReportsPutPeriodDaySchema,
          PreviewAppReportsPutPeriodHourSchema,
        ]),
        v.description(
          'An object containing the "Period" options.\nWhen updating the Periodic Report, either ignore this parameter or keep the parameters the same. Otherwise, an error will be returned.\nRequired when adding a new graph.',
        ),
      ),
      active: v.pipe(
        v.boolean(),
        v.description(
          'The activation status of the "Periodic Reports" option.\n- `true`: Active\n- `false`: Inactive\nIf this parameter is ignored when creating a new Periodic Report, this value is set to true.\nIf this parameter is ignored when updating an existing Periodic Report, this value is not updated.',
        ),
      ),
    }),
  ),
  v.description(
    'An object containing the "Periodic Reports" options.\nIf the "Periodic Reports" option is active, no graph settings can be updated except for the following:\n- **reports.{graphname}.name**\n- **reports.{graphname}.index**\n- **reports.{graphname}.periodicReport.active**\nIf this parameter is ignored, no changes will be made to the "Periodic Reports" options.',
  ),
)

export type PreviewAppReportsPutPeriodicReport = v.InferOutput<
  typeof PreviewAppReportsPutPeriodicReportSchema
>

export const PreviewAppReportsPutRecordAggregationSchema = v.object({
  type: v.pipe(
    v.literal('COUNT'),
    v.description(
      'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
    ),
  ),
})

export type PreviewAppReportsPutRecordAggregation = v.InferOutput<
  typeof PreviewAppReportsPutRecordAggregationSchema
>

export const PreviewAppReportsPutSortSchema = v.object({
  by: v.pipe(
    v.picklist(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3']),
    v.description(
      'How the graph is sorted.\n- **TOTAL**: Total\n- **GROUP1**: Level 1\n- **GROUP2**: Level 2\n- **GROUP3**: Level 3\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
    ),
  ),
  order: v.pipe(
    v.picklist(['ASC', 'DESC']),
    v.description(
      'The order of sorting.\n- **ASC**: Ascending order\n- **DESC**: Descending order\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
    ),
  ),
})

export type PreviewAppReportsPutSort = v.InferOutput<typeof PreviewAppReportsPutSortSchema>

export const PreviewAppReportsPutReportSchema = v.object({
  periodicReport: v.optional(PreviewAppReportsPutPeriodicReportSchema),
  chartType: v.pipe(
    v.picklist([
      'PIE',
      'LINE',
      'SPLINE',
      'TABLE',
      'PIVOT_TABLE',
      'BAR',
      'COLUMN',
      'AREA',
      'SPLINE_AREA',
    ]),
    v.description(
      'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
    ),
  ),
  name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
      ),
    ),
  ),
  index: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
    ),
  ),
  groups: v.optional(
    v.pipe(
      v.array(PreviewAppReportsPutGroupSchema),
      v.description(
        'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
      ),
    ),
  ),
  filterCond: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
      ),
    ),
  ),
  aggregations: v.optional(
    v.pipe(
      v.array(
        v.union([
          PreviewAppReportsPutRecordAggregationSchema,
          PreviewAppReportsPutFieldAggregationSchema,
        ]),
      ),
      v.description(
        'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
      ),
    ),
  ),
  sorts: v.optional(
    v.pipe(
      v.array(PreviewAppReportsPutSortSchema),
      v.description(
        'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
      ),
    ),
  ),
})

export type PreviewAppReportsPutReport = v.InferOutput<typeof PreviewAppReportsPutReportSchema>

export const PreviewAppReportsPutReportResultSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PreviewAppReportsPutReportResult = v.InferOutput<
  typeof PreviewAppReportsPutReportResultSchema
>

export const PreviewAppReportsPutReportWithChartModeSchema = v.object({
  periodicReport: v.optional(PreviewAppReportsPutPeriodicReportSchema),
  chartType: v.pipe(
    v.picklist([
      'PIE',
      'LINE',
      'SPLINE',
      'TABLE',
      'PIVOT_TABLE',
      'BAR',
      'COLUMN',
      'AREA',
      'SPLINE_AREA',
    ]),
    v.description(
      'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
    ),
  ),
  name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
      ),
    ),
  ),
  index: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
    ),
  ),
  groups: v.optional(
    v.pipe(
      v.array(PreviewAppReportsPutGroupSchema),
      v.description(
        'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
      ),
    ),
  ),
  chartMode: v.pipe(
    v.picklist(['NORMAL', 'STACKED', 'PERCENTAGE']),
    v.description(
      'The display mode of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **NORMAL**: Clustered graph or Non-stacked graph\n- **STACKED**: Stacked graph\n- **PERCENTAGE**: 100% stacked graph\nIf the **reports.{graphname}.chartType** parameter is set to **BAR** or **COLUMN**, **NORMAL** refers to "Clustered graph" display mode.\nIf the **reports.{graphname}.chartType** parameter is set to **AREA** or **SPLINE_AREA**, **NORMAL** refers to "Non-stacked graph" display mode.\nRequired when the **reports.{graphname}.chartType** parameter is set to **BAR**, **COLUMN**, **AREA**, or **SPLINE_AREA**.',
    ),
  ),
  filterCond: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
      ),
    ),
  ),
  aggregations: v.optional(
    v.pipe(
      v.array(
        v.union([
          PreviewAppReportsPutRecordAggregationSchema,
          PreviewAppReportsPutFieldAggregationSchema,
        ]),
      ),
      v.description(
        'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
      ),
    ),
  ),
  sorts: v.optional(
    v.pipe(
      v.array(PreviewAppReportsPutSortSchema),
      v.description(
        'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
      ),
    ),
  ),
})

export type PreviewAppReportsPutReportWithChartMode = v.InferOutput<
  typeof PreviewAppReportsPutReportWithChartModeSchema
>

export const PreviewAppSettingsGetIconFileFormSchema = v.object({
  file: v.object({
    size: v.optional(v.string()),
    name: v.optional(v.string()),
    fileKey: v.string(),
    contentType: v.optional(v.string()),
  }),
  type: v.picklist(['FILE', 'PRESET']),
})

export type PreviewAppSettingsGetIconFileForm = v.InferOutput<
  typeof PreviewAppSettingsGetIconFileFormSchema
>

export const PreviewAppSettingsGetIconPresetFormSchema = v.object({
  type: v.picklist(['FILE', 'PRESET']),
  key: v.picklist([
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
  ]),
})

export type PreviewAppSettingsGetIconPresetForm = v.InferOutput<
  typeof PreviewAppSettingsGetIconPresetFormSchema
>

export const PreviewAppSettingsGetNumberPrecisionSchema = v.partial(
  v.object({
    roundingMode: v.picklist(['HALF_EVEN', 'UP', 'DOWN']),
    decimalPlaces: v.string(),
    digits: v.string(),
  }),
)

export type PreviewAppSettingsGetNumberPrecision = v.InferOutput<
  typeof PreviewAppSettingsGetNumberPrecisionSchema
>

export const PreviewAppSettingsGetTitleFieldSchema = v.object({
  code: v.optional(v.string()),
  selectionMode: v.picklist(['AUTO', 'MANUAL']),
})

export type PreviewAppSettingsGetTitleField = v.InferOutput<
  typeof PreviewAppSettingsGetTitleFieldSchema
>

export const PreviewAppSettingsPutIconFileFormSchema = v.object({
  file: v.pipe(
    v.object({
      size: v.optional(v.string()),
      name: v.optional(v.string()),
      fileKey: v.pipe(
        v.string(),
        v.description(
          'The fileKey of the icon.\nTo attach a file, specify the fileKey responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nThe maximum file size limit is 800KB.\nRequired, if the `icon.type` parameter is set as `FILE`.',
        ),
      ),
      contentType: v.optional(v.string()),
    }),
    v.description(
      'An object containing information of uploaded icon files.\nRequired, if the `icon.type` parameter is set as `FILE`.',
    ),
  ),
  type: v.pipe(
    v.picklist(['FILE', 'PRESET']),
    v.description(
      'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
    ),
  ),
})

export type PreviewAppSettingsPutIconFileForm = v.InferOutput<
  typeof PreviewAppSettingsPutIconFileFormSchema
>

export const PreviewAppSettingsPutIconPresetFormSchema = v.object({
  type: v.pipe(
    v.picklist(['FILE', 'PRESET']),
    v.description(
      'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
    ),
  ),
  key: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'The key identifier of the icon.\nRequired, if the `icon.type` parameter is set as `PRESET`.\nPreset icons have key identifiers that can be obtained using the following API:\n[Get General Settings](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-general-settings/)',
    ),
  ),
})

export type PreviewAppSettingsPutIconPresetForm = v.InferOutput<
  typeof PreviewAppSettingsPutIconPresetFormSchema
>

export const PreviewAppSettingsPutNumberPrecisionSchema = v.partial(
  v.object({
    roundingMode: v.pipe(
      v.picklist(['HALF_EVEN', 'UP', 'DOWN']),
      v.description(
        'The **Rounding** setting\n- `HALF_EVEN`: Round to nearest even number\n- `UP`: Round up\n- `DOWN`: Round down',
      ),
    ),
    decimalPlaces: v.pipe(
      v.number(),
      v.description(
        'The **Number of Decimal Places to Round** setting.\nSpecify an integer from 0 to 10.',
      ),
    ),
    digits: v.pipe(
      v.number(),
      v.description('The **Total Number of Digits** setting.\nSpecify an integer from 1 to 30.'),
    ),
  }),
)

export type PreviewAppSettingsPutNumberPrecision = v.InferOutput<
  typeof PreviewAppSettingsPutNumberPrecisionSchema
>

export const PreviewAppSettingsPutTitleFieldSchema = v.object({
  code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The field code of the field used as the title of the record. Required, if `MANUAL` is set for the `titleField.selectionMode` parameter.',
      ),
    ),
  ),
  selectionMode: v.pipe(
    v.picklist(['AUTO', 'MANUAL']),
    v.description(
      'The option of **The field to be used as the record title** settings.\n- `AUTO`: The **Set automatically** option.\n- `MANUAL`: The **Set manually** option.\nRequired if `titleField` is specified.',
    ),
  ),
})

export type PreviewAppSettingsPutTitleField = v.InferOutput<
  typeof PreviewAppSettingsPutTitleFieldSchema
>

export const PreviewAppStatusGetExecutableUserEntityFormSchema = v.partial(
  v.object({
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.string(),
        type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
      }),
    ),
  }),
)

export type PreviewAppStatusGetExecutableUserEntityForm = v.InferOutput<
  typeof PreviewAppStatusGetExecutableUserEntityFormSchema
>

export const PreviewAppStatusGetActionFormSchema = v.partial(
  v.object({
    name: v.string(),
    executableUser: v.partial(
      v.object({ entities: v.array(PreviewAppStatusGetExecutableUserEntityFormSchema) }),
    ),
    from: v.string(),
    to: v.string(),
    filterCond: v.string(),
    type: v.string(),
  }),
)

export type PreviewAppStatusGetActionForm = v.InferOutput<
  typeof PreviewAppStatusGetActionFormSchema
>

export const PreviewAppStatusGetAssigneeEntityFormSchema = v.partial(
  v.object({
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.nullable(v.string()),
        type: v.picklist([
          'USER',
          'GROUP',
          'ORGANIZATION',
          'FIELD_ENTITY',
          'CREATOR',
          'CUSTOM_FIELD',
        ]),
      }),
    ),
  }),
)

export type PreviewAppStatusGetAssigneeEntityForm = v.InferOutput<
  typeof PreviewAppStatusGetAssigneeEntityFormSchema
>

export const PreviewAppStatusGetStateFormSchema = v.partial(
  v.object({
    instructions: v.string(),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    assignee: v.partial(
      v.object({
        entities: v.array(PreviewAppStatusGetAssigneeEntityFormSchema),
        type: v.picklist(['ONE', 'ALL', 'ANY']),
      }),
    ),
  }),
)

export type PreviewAppStatusGetStateForm = v.InferOutput<typeof PreviewAppStatusGetStateFormSchema>

export const PreviewAppStatusPutExecutableUserEntityFormSchema = v.object({
  includeSubs: v.optional(v.boolean()),
  entity: v.object({
    code: v.optional(v.string()),
    type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
  }),
})

export type PreviewAppStatusPutExecutableUserEntityForm = v.InferOutput<
  typeof PreviewAppStatusPutExecutableUserEntityFormSchema
>

export const PreviewAppStatusPutActionFormSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      'The Action name.\nThe maximum length is 64 characters.\nRequired, if setting the `actions` parameter.',
    ),
  ),
  executableUser: v.optional(
    v.object({ entities: v.array(PreviewAppStatusPutExecutableUserEntityFormSchema) }),
  ),
  from: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      'The Status name before taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
    ),
  ),
  to: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      'The Status name after taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
    ),
  ),
  filterCond: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The branch criteria of the action, specified as a query.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
      ),
    ),
  ),
  type: v.optional(v.picklist(['PRIMARY', 'SECONDARY'])),
})

export type PreviewAppStatusPutActionForm = v.InferOutput<
  typeof PreviewAppStatusPutActionFormSchema
>

export const PreviewAppStatusPutAssigneeEntityFormSchema = v.object({
  includeSubs: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The **Include affiliated departments** settings of the department.\n- `true`: Affiliated departments are included as Assignees\n- `false`: Affiliated departments are not included as Assignees\nIf omitted, this value is false.',
      ),
    ),
  ),
  entity: v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The code of the Assignee.\nTo specify guest space users, add the string `guest/` before the guest's log in name.\nIf `FIELD_ENTITY` is specified for the `entity.type`, state the field code of the following fields:\n- Created by\n- Updated by\n- User selection\n- Department selection\n- Group selection\nIf `CUSTOM_FIELD` is specified for `entity.type`, state the field code of the Custom Field.\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nIf `CREATOR` is specified for `entity.type`, ignore this parameter.",
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY', 'CREATOR', 'CUSTOM_FIELD']),
        v.description(
          'The entity type of the Assignee.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User/Group/Department selection field\n- `CREATOR`: Created by field\n- `CUSTOM_FIELD`: A Custom Field\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nRequired, for each entity stated.\nDepartments cannot be specified in guest space Apps.',
        ),
      ),
    }),
    v.description(
      'An object containing user data of the Assignees.\nRequired, if setting the `entities` parameter.',
    ),
  ),
})

export type PreviewAppStatusPutAssigneeEntityForm = v.InferOutput<
  typeof PreviewAppStatusPutAssigneeEntityFormSchema
>

export const PreviewAppStatusPutStateFormSchema = v.pipe(
  v.object({
    instructions: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description(
          'The assignee instructions of the status.\nThe maximum limit is 10,000 characters.\nIf ignored, the following applies:\n- Updating an existing status: The current instructions are not changed.\n- Adding a new status: An empty string is set.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'The status name.\nThe maximum length is 64 characters.\nRequired, if stating a new status for `{status_name}`. In this case, state the same value used for `{status_name}`.',
        ),
      ),
    ),
    index: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The display order (ascending from 0) of the Status, when listed with the other statuses. Required, if setting the `{status_name}` parameter.',
      ),
    ),
    assignee: v.optional(
      v.pipe(
        v.object({
          entities: v.pipe(
            v.array(PreviewAppStatusPutAssigneeEntityFormSchema),
            v.description(
              'An array listing data of the Assignees.\nRequired, if setting the `{status_name}.assignee` parameter.',
            ),
          ),
          type: v.pipe(
            v.picklist(['ONE', 'ALL', 'ANY']),
            v.description(
              'The Assignee List type of the Status.\n- `ONE` : User chooses one assignee from the list to take action\n- `ALL` : All Assignees in the list must take action\n- `ANY` : One assignee in the list must take action\nRequired, if setting the `{status_name}.assignee` parameter.',
            ),
          ),
        }),
        v.description('An object containing data of the Assignee settings.'),
      ),
    ),
  }),
  v.description(
    'An object containing the settings of each status.\n- To add a new status, specify a status name that does not exist.\n- To update a status, specify the name of the status to be updated.\n- To delete a status, omit it from `states`.\nA new status cannot be added as the first status. To change the first status, rename the existing one.',
  ),
)

export type PreviewAppStatusPutStateForm = v.InferOutput<typeof PreviewAppStatusPutStateFormSchema>

export const PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema = v.partial(
  v.object({
    date: v.string(),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sort: v.string(),
    title: v.string(),
    type: v.picklist(['LIST', 'CALENDAR', 'CUSTOM']),
    filterCond: v.string(),
    builtinType: v.literal('ASSIGNEE'),
  }),
)

export type PreviewAppViewsGetBuiltinCalendarViewOutputForm = v.InferOutput<
  typeof PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema
>

export const PreviewAppViewsGetBuiltinListViewOutputFormSchema = v.partial(
  v.object({
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sort: v.string(),
    fields: v.array(v.string()),
    type: v.picklist(['LIST', 'CALENDAR', 'CUSTOM']),
    filterCond: v.string(),
    builtinType: v.literal('ASSIGNEE'),
  }),
)

export type PreviewAppViewsGetBuiltinListViewOutputForm = v.InferOutput<
  typeof PreviewAppViewsGetBuiltinListViewOutputFormSchema
>

export const PreviewAppViewsGetCalendarViewOutputFormSchema = v.partial(
  v.object({
    date: v.string(),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sort: v.string(),
    title: v.string(),
    type: v.picklist(['LIST', 'CALENDAR', 'CUSTOM']),
    filterCond: v.string(),
  }),
)

export type PreviewAppViewsGetCalendarViewOutputForm = v.InferOutput<
  typeof PreviewAppViewsGetCalendarViewOutputFormSchema
>

export const PreviewAppViewsGetCustomViewOutputFormSchema = v.partial(
  v.object({
    pager: v.boolean(),
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    html: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sort: v.string(),
    type: v.picklist(['LIST', 'CALENDAR', 'CUSTOM']),
    filterCond: v.string(),
    device: v.picklist(['DESKTOP', 'ANY']),
  }),
)

export type PreviewAppViewsGetCustomViewOutputForm = v.InferOutput<
  typeof PreviewAppViewsGetCustomViewOutputFormSchema
>

export const PreviewAppViewsGetListViewOutputFormSchema = v.partial(
  v.object({
    name: v.string(),
    index: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sort: v.string(),
    fields: v.array(v.string()),
    type: v.picklist(['LIST', 'CALENDAR', 'CUSTOM']),
    filterCond: v.string(),
  }),
)

export type PreviewAppViewsGetListViewOutputForm = v.InferOutput<
  typeof PreviewAppViewsGetListViewOutputFormSchema
>

export const PreviewAppViewsPutCalendarViewFormSchema = v.object({
  date: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Used for Calendar Views.\nThe field to be used as the **Date Field** of the Calendar View.\nSpecify a date type field by their field code.\nIf ignored, the Updated datetime field will be set.',
      ),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
      ),
    ),
  ),
  index: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    ),
  ),
  sort: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
      ),
    ),
  ),
  title: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Used for Calendar views.\nThe field to be used as the **Title Field** of the Calendar View.\nSpecify a text type field by their field code.\nIf ignored, the Record number field will be set.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist(['LIST', 'CALENDAR', 'CUSTOM']),
    v.description(
      'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    ),
  ),
  filterCond: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
      ),
    ),
  ),
  builtinType: v.optional(v.literal('ASSIGNEE')),
})

export type PreviewAppViewsPutCalendarViewForm = v.InferOutput<
  typeof PreviewAppViewsPutCalendarViewFormSchema
>

export const PreviewAppViewsPutCustomViewFormSchema = v.object({
  pager: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Used for Custom Views.\nThe pagination settings.\nSpecify one of the following:\n- `true`: Enable (default)\n- `false`: Disable',
      ),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
      ),
    ),
  ),
  index: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    ),
  ),
  html: v.optional(
    v.pipe(
      v.string(),
      v.description('Used for Custom Views.\nThe HTML code to set for the Custom View.'),
    ),
  ),
  sort: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist(['LIST', 'CALENDAR', 'CUSTOM']),
    v.description(
      'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    ),
  ),
  filterCond: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
      ),
    ),
  ),
  device: v.optional(
    v.pipe(
      v.picklist(['DESKTOP', 'ANY']),
      v.description(
        'Used for Custom Views.\nThe scope of where the view is displayed.\nIf this parameter is not specified, the default is `DESKTOP`. If view settings are updated without specifying this parameter, this parameter does not change.\n- `DESKTOP`: Display only on desktop\n- `ANY`: Display on both desktop and mobile',
      ),
    ),
  ),
  builtinType: v.optional(v.literal('ASSIGNEE')),
})

export type PreviewAppViewsPutCustomViewForm = v.InferOutput<
  typeof PreviewAppViewsPutCustomViewFormSchema
>

export const PreviewAppViewsPutListViewFormSchema = v.object({
  name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
      ),
    ),
  ),
  index: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    ),
  ),
  sort: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
      ),
    ),
  ),
  fields: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Used for List Views.\nThe list of fields to be displayed in the list. Specify fields by their field codes.\nThis parameter is required, if adding a new List View.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist(['LIST', 'CALENDAR', 'CUSTOM']),
    v.description(
      'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    ),
  ),
  filterCond: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
      ),
    ),
  ),
  builtinType: v.optional(v.literal('ASSIGNEE')),
})

export type PreviewAppViewsPutListViewForm = v.InferOutput<
  typeof PreviewAppViewsPutListViewFormSchema
>

export const PreviewAppViewsPutResultSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PreviewAppViewsPutResult = v.InferOutput<typeof PreviewAppViewsPutResultSchema>

export const PreviewFieldAclGetEntityRightSchema = v.partial(
  v.object({
    accessibility: v.picklist(['WRITE', 'READ', 'NONE']),
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.string(),
        type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
      }),
    ),
  }),
)

export type PreviewFieldAclGetEntityRight = v.InferOutput<
  typeof PreviewFieldAclGetEntityRightSchema
>

export const PreviewFieldAclGetRightSchema = v.partial(
  v.object({ code: v.string(), entities: v.array(PreviewFieldAclGetEntityRightSchema) }),
)

export type PreviewFieldAclGetRight = v.InferOutput<typeof PreviewFieldAclGetRightSchema>

export const PreviewFieldAclPutFieldRightEntitySchema = v.object({
  accessibility: v.pipe(
    v.picklist(['WRITE', 'READ', 'NONE']),
    v.description(
      'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
    ),
  ),
  includeSubs: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
      ),
    ),
  ),
  entity: v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
        v.description(
          'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
        ),
      ),
    }),
    v.description('An object containing data of the entity the permission is granted to.'),
  ),
})

export type PreviewFieldAclPutFieldRightEntity = v.InferOutput<
  typeof PreviewFieldAclPutFieldRightEntitySchema
>

export const PreviewFieldAclPutRightSchema = v.object({
  code: v.pipe(v.string(), v.description('The field code of the field to set permissions around.')),
  entities: v.pipe(
    v.array(PreviewFieldAclPutFieldRightEntitySchema),
    v.description(
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
    ),
  ),
})

export type PreviewFieldAclPutRight = v.InferOutput<typeof PreviewFieldAclPutRightSchema>

export const PreviewFormGetBultinPropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
  }),
)

export type PreviewFormGetBultinProperties = v.InferOutput<
  typeof PreviewFormGetBultinPropertiesSchema
>

export const PreviewFormGetCalcSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    unit: v.nullable(v.string()),
    expression: v.string(),
    code: v.string(),
    format: v.picklist([
      'NUMBER',
      'NUMBER_DIGIT',
      'DATETIME',
      'DATE',
      'TIME',
      'HOUR_MINUTE',
      'DAY_HOUR_MINUTE',
    ]),
    unitPosition: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    displayScale: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hideExpression: v.boolean(),
    required: v.boolean(),
  }),
)

export type PreviewFormGetCalcSimpleProperties = v.InferOutput<
  typeof PreviewFormGetCalcSimplePropertiesSchema
>

export const PreviewFormGetDateSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    defaultExpression: v.nullable(v.string()),
    unique: v.boolean(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type PreviewFormGetDateSimpleProperties = v.InferOutput<
  typeof PreviewFormGetDateSimplePropertiesSchema
>

export const PreviewFormGetDatetimeSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    defaultExpression: v.nullable(v.string()),
    unique: v.boolean(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type PreviewFormGetDatetimeSimpleProperties = v.InferOutput<
  typeof PreviewFormGetDatetimeSimplePropertiesSchema
>

export const PreviewFormGetDecimalSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    maxValue: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    defaultValue: v.nullable(v.string()),
    unitPosition: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
    minValue: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    unit: v.nullable(v.string()),
    unique: v.boolean(),
    displayScale: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    digit: v.boolean(),
  }),
)

export type PreviewFormGetDecimalSimpleProperties = v.InferOutput<
  typeof PreviewFormGetDecimalSimplePropertiesSchema
>

export const PreviewFormGetEditorSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type PreviewFormGetEditorSimpleProperties = v.InferOutput<
  typeof PreviewFormGetEditorSimplePropertiesSchema
>

export const PreviewFormGetFileSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type PreviewFormGetFileSimpleProperties = v.InferOutput<
  typeof PreviewFormGetFileSimplePropertiesSchema
>

export const PreviewFormGetGroupSelectSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type PreviewFormGetGroupSelectSimpleProperties = v.InferOutput<
  typeof PreviewFormGetGroupSelectSimplePropertiesSchema
>

export const PreviewFormGetLabelPropertiesSchema = v.partial(
  v.object({
    label: v.string(),
    type: v.picklist([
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
    ]),
  }),
)

export type PreviewFormGetLabelProperties = v.InferOutput<
  typeof PreviewFormGetLabelPropertiesSchema
>

export const PreviewFormGetLayoutPropertiesSchema = v.partial(
  v.object({
    type: v.picklist([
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
    ]),
  }),
)

export type PreviewFormGetLayoutProperties = v.InferOutput<
  typeof PreviewFormGetLayoutPropertiesSchema
>

export const PreviewFormGetLinkSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    protocol: v.picklist(['WEB', 'CALL', 'MAIL']),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    minLength: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    unique: v.boolean(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    maxLength: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    required: v.boolean(),
  }),
)

export type PreviewFormGetLinkSimpleProperties = v.InferOutput<
  typeof PreviewFormGetLinkSimplePropertiesSchema
>

export const PreviewFormGetLookupSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    relatedApp: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type PreviewFormGetLookupSimpleProperties = v.InferOutput<
  typeof PreviewFormGetLookupSimplePropertiesSchema
>

export const PreviewFormGetMultipleLineTextSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type PreviewFormGetMultipleLineTextSimpleProperties = v.InferOutput<
  typeof PreviewFormGetMultipleLineTextSimplePropertiesSchema
>

export const PreviewFormGetMultipleSelectSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.array(v.string())),
    options: v.array(v.string()),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type PreviewFormGetMultipleSelectSimpleProperties = v.InferOutput<
  typeof PreviewFormGetMultipleSelectSimplePropertiesSchema
>

export const PreviewFormGetOrganizationSelectSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type PreviewFormGetOrganizationSelectSimpleProperties = v.InferOutput<
  typeof PreviewFormGetOrganizationSelectSimplePropertiesSchema
>

export const PreviewFormGetReferenceTableLayoutPropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    relatedApp: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    label: v.string(),
    type: v.picklist([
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
    ]),
  }),
)

export type PreviewFormGetReferenceTableLayoutProperties = v.InferOutput<
  typeof PreviewFormGetReferenceTableLayoutPropertiesSchema
>

export const PreviewFormGetSingleLineTextSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    expression: v.string(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    minLength: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    unique: v.boolean(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    maxLength: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hideExpression: v.boolean(),
    required: v.boolean(),
  }),
)

export type PreviewFormGetSingleLineTextSimpleProperties = v.InferOutput<
  typeof PreviewFormGetSingleLineTextSimplePropertiesSchema
>

export const PreviewFormGetSingleSelectSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    options: v.array(v.string()),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type PreviewFormGetSingleSelectSimpleProperties = v.InferOutput<
  typeof PreviewFormGetSingleSelectSimplePropertiesSchema
>

export const PreviewFormGetSpacerPropertiesSchema = v.partial(
  v.object({
    elementId: v.string(),
    type: v.picklist([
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
    ]),
  }),
)

export type PreviewFormGetSpacerProperties = v.InferOutput<
  typeof PreviewFormGetSpacerPropertiesSchema
>

export const PreviewFormGetTimeSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    defaultValue: v.nullable(v.string()),
    defaultExpression: v.nullable(v.string()),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type PreviewFormGetTimeSimpleProperties = v.InferOutput<
  typeof PreviewFormGetTimeSimplePropertiesSchema
>

export const PreviewFormGetUserSelectSimplePropertiesSchema = v.partial(
  v.object({
    noLabel: v.boolean(),
    code: v.string(),
    label: v.string(),
    type: v.picklist([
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
    ]),
    required: v.boolean(),
  }),
)

export type PreviewFormGetUserSelectSimpleProperties = v.InferOutput<
  typeof PreviewFormGetUserSelectSimplePropertiesSchema
>

type PreviewFormGetSubTableLayoutPropertiesType = {
  noLabel?: boolean | undefined
  code?: string | undefined
  label?: string | undefined
  fields?:
    | (
        | v.InferOutput<typeof PreviewFormGetLayoutPropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetLabelPropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetBultinPropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetCalcSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetDateSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetDatetimeSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetDecimalSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetEditorSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetFileSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetLinkSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetMultipleLineTextSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetMultipleSelectSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetSingleLineTextSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetSingleSelectSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetTimeSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetUserSelectSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetOrganizationSelectSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetGroupSelectSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetLookupSimplePropertiesSchema>
        | v.InferOutput<typeof PreviewFormGetReferenceTableLayoutPropertiesSchema>
        | PreviewFormGetSubTableLayoutPropertiesType
        | v.InferOutput<typeof PreviewFormGetSpacerPropertiesSchema>
      )[]
    | undefined
  type?:
    | 'LABEL'
    | 'SPACER'
    | 'HR'
    | 'CREATED_TIME'
    | 'CREATOR'
    | 'DATE'
    | 'DATETIME'
    | 'NUMBER'
    | 'CALC'
    | 'RICH_TEXT'
    | 'FILE'
    | 'UPDATED_TIME'
    | 'MODIFIER'
    | 'CHECK_BOX'
    | 'MULTI_LINE_TEXT'
    | 'MULTI_SELECT'
    | 'RECORD_NUMBER'
    | 'RADIO_BUTTON'
    | 'SINGLE_LINE_TEXT'
    | 'DROP_DOWN'
    | 'SUBTABLE'
    | 'TIME'
    | 'USER_SELECT'
    | 'ORGANIZATION_SELECT'
    | 'GROUP_SELECT'
    | 'REFERENCE_TABLE'
    | 'LINK'
    | undefined
}

export const PreviewFormGetSubTableLayoutPropertiesSchema: v.GenericSchema<PreviewFormGetSubTableLayoutPropertiesType> =
  v.partial(
    v.object({
      noLabel: v.boolean(),
      code: v.string(),
      label: v.string(),
      fields: v.array(
        v.union([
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
          v.lazy(() => PreviewFormGetSubTableLayoutPropertiesSchema),
          PreviewFormGetSpacerPropertiesSchema,
        ]),
      ),
      type: v.picklist([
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
      ]),
    }),
  )

export type PreviewFormGetSubTableLayoutProperties = v.InferOutput<
  typeof PreviewFormGetSubTableLayoutPropertiesSchema
>

export const PreviewRecordAclGetEntityRightSchema = v.partial(
  v.object({
    viewable: v.boolean(),
    editable: v.boolean(),
    deletable: v.boolean(),
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.string(),
        type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
      }),
    ),
  }),
)

export type PreviewRecordAclGetEntityRight = v.InferOutput<
  typeof PreviewRecordAclGetEntityRightSchema
>

export const PreviewRecordAclGetRightSchema = v.partial(
  v.object({ entities: v.array(PreviewRecordAclGetEntityRightSchema), filterCond: v.string() }),
)

export type PreviewRecordAclGetRight = v.InferOutput<typeof PreviewRecordAclGetRightSchema>

export const PreviewRecordAclPutEntityRightFormSchema = v.object({
  viewable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
      ),
    ),
  ),
  editable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
      ),
    ),
  ),
  deletable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
      ),
    ),
  ),
  includeSubs: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
      ),
    ),
  ),
  entity: v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
        v.description(
          'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
        ),
      ),
    }),
    v.description('An object containing data of the entity the permissions are granted to.'),
  ),
})

export type PreviewRecordAclPutEntityRightForm = v.InferOutput<
  typeof PreviewRecordAclPutEntityRightFormSchema
>

export const PreviewRecordAclPutRightFormSchema = v.object({
  entities: v.pipe(
    v.array(PreviewRecordAclPutEntityRightFormSchema),
    v.description(
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    ),
  ),
  filterCond: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
      ),
    ),
  ),
})

export type PreviewRecordAclPutRightForm = v.InferOutput<typeof PreviewRecordAclPutRightFormSchema>

export const RadioButtonSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('RADIO_BUTTON'), value: v.optional(v.string()) }),
  v.description('Radio button'),
  v.metadata({ examples: [{ type: 'RADIO_BUTTON', value: 'Choice 3' }] }),
)

export type RadioButtonSimpleValue = v.InferOutput<typeof RadioButtonSimpleValueSchema>

export const RawRecordIdSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('__ID__'), value: v.optional(v.string()) }),
  v.description('Record ID'),
  v.metadata({ examples: [{ type: '__ID__', value: '3' }] }),
)

export type RawRecordIdSimpleValue = v.InferOutput<typeof RawRecordIdSimpleValueSchema>

export const RecordAclGetEntityRightSchema = v.partial(
  v.object({
    viewable: v.boolean(),
    editable: v.boolean(),
    deletable: v.boolean(),
    includeSubs: v.boolean(),
    entity: v.partial(
      v.object({
        code: v.string(),
        type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
      }),
    ),
  }),
)

export type RecordAclGetEntityRight = v.InferOutput<typeof RecordAclGetEntityRightSchema>

export const RecordAclGetRightSchema = v.partial(
  v.object({ entities: v.array(RecordAclGetEntityRightSchema), filterCond: v.string() }),
)

export type RecordAclGetRight = v.InferOutput<typeof RecordAclGetRightSchema>

export const RecordAclPutEntityRightFormSchema = v.object({
  viewable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
      ),
    ),
  ),
  editable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
      ),
    ),
  ),
  deletable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
      ),
    ),
  ),
  includeSubs: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
      ),
    ),
  ),
  entity: v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
        v.description(
          'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
        ),
      ),
    }),
    v.description('An object containing data of the entity the permissions are granted to.'),
  ),
})

export type RecordAclPutEntityRightForm = v.InferOutput<typeof RecordAclPutEntityRightFormSchema>

export const RecordAclPutRightFormSchema = v.object({
  entities: v.pipe(
    v.array(RecordAclPutEntityRightFormSchema),
    v.description(
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    ),
  ),
  filterCond: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
      ),
    ),
  ),
})

export type RecordAclPutRightForm = v.InferOutput<typeof RecordAclPutRightFormSchema>

export const RecordCommentPostMentionFormSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'The code of the user, group or organization that will be mentioned.\nThe maximum number of mentions is 10.\nMentioned users will be displayed at the start of the comment text when the API succeeds.\nWhen specifying a guest user as the recipient, the `code` parameter must include the prefix `guest/` followed by the login email address.',
    ),
  ),
  type: v.pipe(
    v.picklist(['USER', 'ORGANIZATION', 'GROUP']),
    v.description(
      'The type of the mentioned target.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department',
    ),
  ),
})

export type RecordCommentPostMentionForm = v.InferOutput<typeof RecordCommentPostMentionFormSchema>

export const RecordCommentsGetMentionOutputFormSchema = v.partial(
  v.object({ code: v.string(), type: v.picklist(['USER', 'ORGANIZATION', 'GROUP']) }),
)

export type RecordCommentsGetMentionOutputForm = v.InferOutput<
  typeof RecordCommentsGetMentionOutputFormSchema
>

export const RecordCommentsGetCommentOutputFormSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    creator: v.partial(v.object({ code: v.string(), name: v.string() })),
    mentions: v.array(RecordCommentsGetMentionOutputFormSchema),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    text: v.string(),
  }),
)

export type RecordCommentsGetCommentOutputForm = v.InferOutput<
  typeof RecordCommentsGetCommentOutputFormSchema
>

export const RecordIdSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('RECORD_NUMBER'), value: v.optional(v.string()) }),
  v.description('Record number'),
  v.metadata({ examples: [{ type: 'RECORD_NUMBER', value: '7' }] }),
)

export type RecordIdSimpleValue = v.InferOutput<typeof RecordIdSimpleValueSchema>

export const RevisionSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('__REVISION__'), value: v.optional(v.string()) }),
  v.description('Revision'),
  v.metadata({ examples: [{ type: '__REVISION__', value: '9' }] }),
)

export type RevisionSimpleValue = v.InferOutput<typeof RevisionSimpleValueSchema>

export const SingleLineTextSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('SINGLE_LINE_TEXT'), value: v.optional(v.string()) }),
  v.description('Text'),
  v.metadata({ examples: [{ type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone' }] }),
)

export type SingleLineTextSimpleValue = v.InferOutput<typeof SingleLineTextSimpleValueSchema>

export const SingleSelectSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('DROP_DOWN'), value: v.optional(v.nullable(v.string())) }),
  v.description('Drop-down'),
  v.metadata({ examples: [{ type: 'DROP_DOWN', value: 'Choice 1' }] }),
)

export type SingleSelectSimpleValue = v.InferOutput<typeof SingleSelectSimpleValueSchema>

export const StatusAssigneeSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('STATUS_ASSIGNEE'), value: v.array(UserEntitySimpleValueSchema) }),
  v.description('Assignee (Assignee of the process management status)'),
  v.metadata({
    examples: [{ type: 'STATUS_ASSIGNEE', value: [{ code: 'john-d', name: 'John Doe' }] }],
  }),
)

export type StatusAssigneeSimpleValue = v.InferOutput<typeof StatusAssigneeSimpleValueSchema>

export const StatusSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('STATUS'), value: v.optional(v.string()) }),
  v.description('Status (Process management status)'),
  v.metadata({ examples: [{ type: 'STATUS', value: 'Not started' }] }),
)

export type StatusSimpleValue = v.InferOutput<typeof StatusSimpleValueSchema>

export const TimeSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('TIME'), value: v.optional(v.nullable(v.string())) }),
  v.description('Time'),
  v.metadata({ examples: [{ type: 'TIME', value: '09:00' }] }),
)

export type TimeSimpleValue = v.InferOutput<typeof TimeSimpleValueSchema>

export const UserSelectSimpleValueSchema = v.pipe(
  v.object({ type: v.literal('USER_SELECT'), value: v.array(UserEntitySimpleValueSchema) }),
  v.description('User selection'),
  v.metadata({
    examples: [
      {
        type: 'USER_SELECT',
        value: [
          { code: 'john-d', name: 'John Doe' },
          { code: 'jane-r', name: 'Jane Roe' },
        ],
      },
    ],
  }),
)

export type UserSelectSimpleValue = v.InferOutput<typeof UserSelectSimpleValueSchema>

type RecordObjectType =
  | v.InferOutput<typeof CalcSimpleValueSchema>
  | v.InferOutput<typeof CategorySimpleValueSchema>
  | v.InferOutput<typeof CheckBoxSimpleValueSchema>
  | v.InferOutput<typeof CreatedTimeSimpleValueSchema>
  | v.InferOutput<typeof CreatorSimpleValueSchema>
  | v.InferOutput<typeof DateSimpleValueSchema>
  | v.InferOutput<typeof DatetimeSimpleValueSchema>
  | v.InferOutput<typeof DecimalSimpleValueSchema>
  | v.InferOutput<typeof EditorSimpleValueSchema>
  | v.InferOutput<typeof FileSimpleValueSchema>
  | v.InferOutput<typeof GroupSelectSimpleValueSchema>
  | v.InferOutput<typeof LinkSimpleValueSchema>
  | v.InferOutput<typeof ModifiedAtSimpleValueSchema>
  | v.InferOutput<typeof ModifierSimpleValueSchema>
  | v.InferOutput<typeof MultipleLineTextSimpleValueSchema>
  | v.InferOutput<typeof MultipleSelectSimpleValueSchema>
  | v.InferOutput<typeof OrganizationSelectSimpleValueSchema>
  | v.InferOutput<typeof RadioButtonSimpleValueSchema>
  | v.InferOutput<typeof RawRecordIdSimpleValueSchema>
  | v.InferOutput<typeof RecordIdSimpleValueSchema>
  | v.InferOutput<typeof RevisionSimpleValueSchema>
  | v.InferOutput<typeof SimpleTableValueSchema>
  | v.InferOutput<typeof SingleLineTextSimpleValueSchema>
  | v.InferOutput<typeof SingleSelectSimpleValueSchema>
  | v.InferOutput<typeof StatusAssigneeSimpleValueSchema>
  | v.InferOutput<typeof StatusSimpleValueSchema>
  | v.InferOutput<typeof TimeSimpleValueSchema>
  | v.InferOutput<typeof UserSelectSimpleValueSchema>

export const RecordObjectSchema: v.GenericSchema<RecordObjectType> = v.union([
  v.intersect([CalcSimpleValueSchema, v.object({ type: v.literal('CALC') })]),
  v.intersect([CategorySimpleValueSchema, v.object({ type: v.literal('CATEGORY') })]),
  v.intersect([CheckBoxSimpleValueSchema, v.object({ type: v.literal('CHECK_BOX') })]),
  v.intersect([CreatedTimeSimpleValueSchema, v.object({ type: v.literal('CREATED_TIME') })]),
  v.intersect([CreatorSimpleValueSchema, v.object({ type: v.literal('CREATOR') })]),
  v.intersect([DateSimpleValueSchema, v.object({ type: v.literal('DATE') })]),
  v.intersect([DatetimeSimpleValueSchema, v.object({ type: v.literal('DATETIME') })]),
  v.intersect([DecimalSimpleValueSchema, v.object({ type: v.literal('NUMBER') })]),
  v.intersect([EditorSimpleValueSchema, v.object({ type: v.literal('RICH_TEXT') })]),
  v.intersect([FileSimpleValueSchema, v.object({ type: v.literal('FILE') })]),
  v.intersect([GroupSelectSimpleValueSchema, v.object({ type: v.literal('GROUP_SELECT') })]),
  v.intersect([LinkSimpleValueSchema, v.object({ type: v.literal('LINK') })]),
  v.intersect([ModifiedAtSimpleValueSchema, v.object({ type: v.literal('UPDATED_TIME') })]),
  v.intersect([ModifierSimpleValueSchema, v.object({ type: v.literal('MODIFIER') })]),
  v.intersect([
    MultipleLineTextSimpleValueSchema,
    v.object({ type: v.literal('MULTI_LINE_TEXT') }),
  ]),
  v.intersect([MultipleSelectSimpleValueSchema, v.object({ type: v.literal('MULTI_SELECT') })]),
  v.intersect([
    OrganizationSelectSimpleValueSchema,
    v.object({ type: v.literal('ORGANIZATION_SELECT') }),
  ]),
  v.intersect([RadioButtonSimpleValueSchema, v.object({ type: v.literal('RADIO_BUTTON') })]),
  v.intersect([RawRecordIdSimpleValueSchema, v.object({ type: v.literal('__ID__') })]),
  v.intersect([RecordIdSimpleValueSchema, v.object({ type: v.literal('RECORD_NUMBER') })]),
  v.intersect([RevisionSimpleValueSchema, v.object({ type: v.literal('__REVISION__') })]),
  v.intersect([v.lazy(() => SimpleTableValueSchema), v.object({ type: v.literal('SUBTABLE') })]),
  v.intersect([SingleLineTextSimpleValueSchema, v.object({ type: v.literal('SINGLE_LINE_TEXT') })]),
  v.intersect([SingleSelectSimpleValueSchema, v.object({ type: v.literal('DROP_DOWN') })]),
  v.intersect([StatusAssigneeSimpleValueSchema, v.object({ type: v.literal('STATUS_ASSIGNEE') })]),
  v.intersect([StatusSimpleValueSchema, v.object({ type: v.literal('STATUS') })]),
  v.intersect([TimeSimpleValueSchema, v.object({ type: v.literal('TIME') })]),
  v.intersect([UserSelectSimpleValueSchema, v.object({ type: v.literal('USER_SELECT') })]),
])

export type RecordObject = v.InferOutput<typeof RecordObjectSchema>

type SimpleTableValueType = {
  type: 'SUBTABLE'
  value?: v.InferOutput<typeof SimpleRowValueSchema>[] | undefined
}

export const SimpleTableValueSchema: v.GenericSchema<SimpleTableValueType> = v.pipe(
  v.object({
    type: v.literal('SUBTABLE'),
    value: v.optional(v.array(v.lazy(() => SimpleRowValueSchema))),
  }),
  v.description('Table'),
  v.metadata({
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
  }),
)

export type SimpleTableValue = v.InferOutput<typeof SimpleTableValueSchema>

type SimpleRowValueType = {
  id?: string | undefined
  value?: { [key: string]: v.InferOutput<typeof RecordObjectSchema> } | undefined
}

export const SimpleRowValueSchema: v.GenericSchema<SimpleRowValueType> = v.partial(
  v.object({
    id: v.string(),
    value: v.record(
      v.string(),
      v.lazy(() => RecordObjectSchema),
    ),
  }),
)

export type SimpleRowValue = v.InferOutput<typeof SimpleRowValueSchema>

export const RecordPutUpdateKeySchema = v.object({
  field: v.pipe(
    v.string(),
    v.description('The field code of the unique key.\nRequired, if _updateKey_ will be specified.'),
  ),
  value: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(64)),
    v.description('The value of the unique key.\nRequired, if _updateKey_ will be specified.'),
  ),
})

export type RecordPutUpdateKey = v.InferOutput<typeof RecordPutUpdateKeySchema>

export const RecordsAclEvaluateGetFieldSchema = v.partial(
  v.object({ viewable: v.boolean(), editable: v.boolean() }),
)

export type RecordsAclEvaluateGetField = v.InferOutput<typeof RecordsAclEvaluateGetFieldSchema>

export const RecordsAclEvaluateGetRightSchema = v.partial(
  v.object({
    record: v.partial(
      v.object({ viewable: v.boolean(), editable: v.boolean(), deletable: v.boolean() }),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    fields: v.record(v.string(), RecordsAclEvaluateGetFieldSchema),
  }),
)

export type RecordsAclEvaluateGetRight = v.InferOutput<typeof RecordsAclEvaluateGetRightSchema>

export const RecordsPutRecordBeanSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    revision: v.string(),
  }),
)

export type RecordsPutRecordBean = v.InferOutput<typeof RecordsPutRecordBeanSchema>

export const RecordsPutUpdateKeySchema = v.pipe(
  v.object({
    field: v.pipe(
      v.string(),
      v.description(
        'The field code of the unique key. Required, if `updateKey` will be specified.',
      ),
    ),
    value: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description('The value of the unique key. Required, if `updateKey` will be specified.'),
    ),
  }),
  v.description(
    'The unique key of the record to be updated. Required, if `id` will not be specified.\nFields that can be specified:\n- Text fields, with the **Prohibit duplicate values** option turned on\n- Number fields, with the **Prohibit duplicate values** option turned on\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record',
  ),
)

export type RecordsPutUpdateKey = v.InferOutput<typeof RecordsPutUpdateKeySchema>

export const RecordsPutRecordFormSchema = v.partial(
  v.object({
    updateKey: RecordsPutUpdateKeySchema,
    record: v.pipe(
      v.record(v.string(), RecordWritableObjectSchema),
      v.description(
        'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The Record ID of the record to be updated. Required, if `updateKey` will not be specified.\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record. The specified ID will be ignored, and a new ID will be set to the new record.',
      ),
    ),
    revision: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The expected revision number. If the value does not match, an error will occur and all records will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
      ),
    ),
  }),
)

export type RecordsPutRecordForm = v.InferOutput<typeof RecordsPutRecordFormSchema>

export const RecordsPutUpsertRecordBeanSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    operation: v.picklist(['INSERT', 'UPDATE']),
    revision: v.string(),
  }),
)

export type RecordsPutUpsertRecordBean = v.InferOutput<typeof RecordsPutUpsertRecordBeanSchema>

export const RecordsStatusPutRecordsStatusPutFormRecordSchema = v.object({
  action: v.pipe(
    v.string(),
    v.description(
      'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The Record ID.'),
  ),
  assignee: v.optional(
    v.pipe(v.string(), v.description("The next Assignee. Specify the Assignee's log in name.")),
  ),
  revision: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      ),
    ),
  ),
})

export type RecordsStatusPutRecordsStatusPutFormRecord = v.InferOutput<
  typeof RecordsStatusPutRecordsStatusPutFormRecordSchema
>

export const RecordsStatusPutRecordsStatusPutOutputFormRecordSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    revision: v.string(),
  }),
)

export type RecordsStatusPutRecordsStatusPutOutputFormRecord = v.InferOutput<
  typeof RecordsStatusPutRecordsStatusPutOutputFormRecordSchema
>

export const SearchPostFieldSchema = v.partial(v.object({ code: v.string(), label: v.string() }))

export type SearchPostField = v.InferOutput<typeof SearchPostFieldSchema>

export const SearchPostHitSchema = v.partial(
  v.object({
    messageComment: v.partial(
      v.object({
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        creator: v.partial(v.object({ code: v.string(), name: v.string() })),
        recipient: v.partial(v.object({ code: v.string(), name: v.string() })),
        commentId: v.string(),
      }),
    ),
    attachment: v.partial(
      v.object({
        createdAt: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        creator: v.nullable(v.partial(v.object({ code: v.string(), name: v.string() }))),
        name: v.string(),
        fileKey: v.string(),
        attachedTo: v.picklist([
          'RECORD',
          'SPACE',
          'THREAD',
          'THREAD_COMMENT',
          'PEOPLE_COMMENT',
          'MESSAGE_COMMENT',
        ]),
      }),
    ),
    snippets: v.array(v.string()),
    record: v.partial(
      v.object({
        recordId: v.string(),
        spaceName: v.nullable(v.string()),
        recordTitle: v.string(),
        createdAt: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        spaceId: v.nullable(v.string()),
        creator: v.nullable(v.partial(v.object({ code: v.string(), name: v.string() }))),
        matchedFields: v.array(SearchPostFieldSchema),
        appName: v.string(),
        appId: v.string(),
      }),
    ),
    threadComment: v.partial(
      v.object({
        spaceName: v.string(),
        threadId: v.string(),
        spaceId: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        creator: v.partial(v.object({ code: v.string(), name: v.string() })),
        replyId: v.nullable(v.string()),
        commentId: v.string(),
        threadName: v.string(),
      }),
    ),
    peopleComment: v.partial(
      v.object({
        owner: v.partial(v.object({ code: v.string(), name: v.string() })),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        creator: v.partial(v.object({ code: v.string(), name: v.string() })),
        replyId: v.nullable(v.string()),
        commentId: v.string(),
      }),
    ),
    recordComment: v.partial(
      v.object({
        recordId: v.string(),
        spaceName: v.nullable(v.string()),
        recordTitle: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        spaceId: v.nullable(v.string()),
        creator: v.partial(v.object({ code: v.string(), name: v.string() })),
        appName: v.string(),
        appId: v.string(),
        commentId: v.string(),
      }),
    ),
    thread: v.partial(
      v.object({
        spaceName: v.string(),
        threadId: v.string(),
        spaceId: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        creator: v.partial(v.object({ code: v.string(), name: v.string() })),
        threadName: v.string(),
      }),
    ),
    type: v.picklist([
      'RECORD',
      'RECORD_COMMENT',
      'SPACE',
      'THREAD',
      'THREAD_COMMENT',
      'PEOPLE_COMMENT',
      'MESSAGE_COMMENT',
      'ATTACHMENT',
    ]),
    url: v.string(),
    space: v.partial(
      v.object({
        spaceName: v.string(),
        spaceId: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        creator: v.partial(v.object({ code: v.string(), name: v.string() })),
      }),
    ),
  }),
)

export type SearchPostHit = v.InferOutput<typeof SearchPostHitSchema>

export const SearchPostQueryFormSchema = v.object({
  keywords: v.pipe(
    v.array(v.string()),
    v.description(
      'An array of keywords.\nSpecify between 1 and 20 keywords.\nEach keyword must be between 1 and 50 characters.\nThe maximum limit is 20 keywords across the entire `query`. The request will fail if this limit is exceeded.',
    ),
  ),
  operator: v.pipe(
    v.picklist(['AND', 'OR', 'NOT']),
    v.description(
      'How the search condition is evaluated.\nSpecify one of the following values:\n- `AND`: Returns data that contains all keywords.\n- `OR`: Returns data that contains any of the keywords.\n- `NOT`: Returns data that does not contain the keywords.\nThe search result will be empty if `query` contains no conditions that use `AND` or `OR`.',
    ),
  ),
})

export type SearchPostQueryForm = v.InferOutput<typeof SearchPostQueryFormSchema>

export const SearchPostScopeFormSchema = v.object({
  codes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The log in names of users.\nThe maximum limit is 20 log in names.\nIf `scopes[].scope` is `PEOPLE` or `MESSAGE`, specify the log in names of People owners or Message partners. This limits the search scope to those People or Messages. If ignored, all People or all Messages are searched.\nThis parameter cannot be specified if `scopes[].scope` is `APP` or `SPACE`.',
      ),
    ),
  ),
  scope: v.pipe(
    v.picklist(['SPACE', 'APP', 'PEOPLE', 'MESSAGE']),
    v.description(
      'The type of search scope.\nSpecify one of the following values:\n- `APP`: Apps\n- `SPACE`: Spaces\n- `PEOPLE`: People\n- `MESSAGE`: Messages\nRequired if `scopes` is specified.',
    ),
  ),
  ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'The App IDs or Space IDs.\nThe maximum limit is 20 IDs.\nIf `scopes[].scope` is `APP` or `SPACE`, specify App IDs or Space IDs to limit the search scope to those Apps or Spaces. If ignored, all Apps or all Spaces are searched.\nThis parameter cannot be specified if `scopes[].scope` is `PEOPLE` or `MESSAGE`.',
      ),
    ),
  ),
})

export type SearchPostScopeForm = v.InferOutput<typeof SearchPostScopeFormSchema>

export const SpaceGetAttachedAppSchema = v.partial(
  v.object({
    threadId: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    creator: v.partial(v.object({ code: v.string(), name: v.string() })),
    code: v.string(),
    modifiedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    appId: v.string(),
    modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
    name: v.string(),
    description: v.string(),
  }),
)

export type SpaceGetAttachedApp = v.InferOutput<typeof SpaceGetAttachedAppSchema>

export const SpaceMembersGetGroupBeanSchema = v.partial(
  v.object({
    isAdmin: v.boolean(),
    entity: v.partial(v.object({ code: v.string(), type: v.string() })),
  }),
)

export type SpaceMembersGetGroupBean = v.InferOutput<typeof SpaceMembersGetGroupBeanSchema>

export const SpaceMembersGetOrganizationBeanSchema = v.partial(
  v.object({
    isAdmin: v.boolean(),
    includeSubs: v.boolean(),
    entity: v.partial(v.object({ code: v.string(), type: v.string() })),
  }),
)

export type SpaceMembersGetOrganizationBean = v.InferOutput<
  typeof SpaceMembersGetOrganizationBeanSchema
>

export const SpaceMembersGetUserBeanSchema = v.partial(
  v.object({
    isImplicit: v.boolean(),
    isAdmin: v.boolean(),
    entity: v.partial(v.object({ code: v.string(), type: v.string() })),
  }),
)

export type SpaceMembersGetUserBean = v.InferOutput<typeof SpaceMembersGetUserBeanSchema>

export const SpaceMembersPutMemberFormSchema = v.object({
  isAdmin: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is false.',
      ),
    ),
  ),
  includeSubs: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The "Include Affiliated Departments" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is false.',
      ),
    ),
  ),
  entity: v.pipe(
    v.object({
      code: v.pipe(v.string(), v.description('The code of the entity.')),
      type: v.pipe(
        v.picklist(['USER', 'GROUP', 'ORGANIZATION']),
        v.description(
          'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
        ),
      ),
    }),
    v.description('The entity information of the Space member.\nGuest users cannot be specified.'),
  ),
})

export type SpaceMembersPutMemberForm = v.InferOutput<typeof SpaceMembersPutMemberFormSchema>

export const SpacesStatisticsGetSpaceFormSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    creator: v.partial(v.object({ code: v.string(), name: v.string() })),
    isGuest: v.boolean(),
    modifiedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    memberCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
    name: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    isPrivate: v.boolean(),
    administratorCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SpacesStatisticsGetSpaceForm = v.InferOutput<typeof SpacesStatisticsGetSpaceFormSchema>

export const SpaceThreadCommentPostFileFormSchema = v.object({
  width: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A width can be specified if the attachment file is an image.\nThe minimum is 100, and the maximum is 750.\nIf this parameter is ignored, the original width will be set (this width is the same size as the size when "Original" is chosen when adding an image to a thread via GUI). This parameter is ignored if the file is not an image.',
      ),
    ),
  ),
  fileKey: v.pipe(
    v.string(),
    v.description(
      'The fileKey of the attachment file.\nfileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.',
    ),
  ),
})

export type SpaceThreadCommentPostFileForm = v.InferOutput<
  typeof SpaceThreadCommentPostFileFormSchema
>

export const SpaceThreadCommentPostMentionFormSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'The code of the user, group or department that will be mentioned.\nThe maximum number of mentions is 10.\nThe mentioned users will be placed in front of the comment text in the output.',
    ),
  ),
  type: v.pipe(
    v.picklist(['USER', 'ORGANIZATION', 'GROUP']),
    v.description(
      'The entity type of the mentioned target.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department',
    ),
  ),
})

export type SpaceThreadCommentPostMentionForm = v.InferOutput<
  typeof SpaceThreadCommentPostMentionFormSchema
>

export const TemplateSpacePostMemberFormSchema = v.object({
  isAdmin: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is `false`.',
      ),
    ),
  ),
  includeSubs: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The "**Include Affiliated Departments**" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is `false`.',
      ),
    ),
  ),
  entity: v.pipe(
    v.object({
      code: v.pipe(v.string(), v.description('The code of the entity.')),
      type: v.pipe(
        v.picklist(['USER', 'GROUP', 'ORGANIZATION']),
        v.description(
          'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
        ),
      ),
    }),
    v.description('The entity information of the Space member.\nGuest users cannot be specified.'),
  ),
})

export type TemplateSpacePostMemberForm = v.InferOutput<typeof TemplateSpacePostMemberFormSchema>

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
      schema: KintoneErrorSchema,
      example: { id: '1505999166-897850006', code: 'CB_IJ01', message: 'Invalid JSON string.' },
    },
  },
}

export const getKGuestGuestSpaceIdV1AppJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({
    threadId: v.nullable(v.string()),
    spaceId: v.nullable(v.string()),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    creator: v.partial(v.object({ code: v.string(), name: v.string() })),
    code: v.string(),
    modifiedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    appId: v.string(),
    modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
    name: v.string(),
    description: v.string(),
  }),
})

export const getKGuestGuestSpaceIdV1AppAclJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({ rights: v.array(AppAclGetRightSchema), revision: v.optional(v.string()) }),
})

export const putKGuestGuestSpaceIdV1AppAclJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    rights: v.pipe(
      v.array(AppAclPutRightSchema),
      v.description(
        'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const getKGuestGuestSpaceIdV1AppActionsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    actions: v.record(v.string(), AppActionsGetActionSchema),
    revision: v.optional(v.string()),
  }),
})

export const getKGuestGuestSpaceIdV1AppAdminNotesJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ app: v.string() }),
  response: v.object({
    content: v.string(),
    includeInTemplateAndDuplicates: v.optional(v.boolean()),
    revision: v.optional(v.string()),
  }),
})

export const getKGuestGuestSpaceIdV1AppCustomizeJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({
    desktop: v.optional(
      v.partial(
        v.object({
          css: v.array(
            v.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
          js: v.array(
            v.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
        }),
      ),
    ),
    scope: v.optional(v.picklist(['ALL', 'ADMIN', 'NONE'])),
    mobile: v.optional(
      v.partial(
        v.object({
          css: v.array(
            v.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
          js: v.array(
            v.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
        }),
      ),
    ),
    revision: v.string(),
  }),
})

export const getKGuestGuestSpaceIdV1AppFormFieldsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    properties: v.record(
      v.string(),
      v.union([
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
        AppFormFieldsGetTableFormSchema,
        AppFormFieldsGetTimeFieldFormSchema,
        AppFormFieldsGetUserSelectFieldFormSchema,
      ]),
    ),
    revision: v.string(),
  }),
})

export const getKGuestGuestSpaceIdV1AppFormLayoutJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({
    layout: v.array(
      v.union([
        AppFormLayoutGetRowSchema,
        AppFormLayoutGetGroupRowSchema,
        AppFormLayoutGetSubtableRowSchema,
      ]),
    ),
    revision: v.optional(v.string()),
  }),
})

export const postKGuestGuestSpaceIdV1AppMoveJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    space: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
        ),
      ),
    ),
  }),
  response: v.object({}),
})

export const getKGuestGuestSpaceIdV1AppNotificationsGeneralJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({
    notifyToCommenter: v.optional(v.boolean()),
    notifications: v.array(AppNotificationsGeneralGetNotificationSchema),
    revision: v.optional(v.string()),
  }),
})

export const getKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    notifications: v.array(AppNotificationsPerRecordGetNotificationSchema),
    revision: v.optional(v.string()),
  }),
})

export const getKGuestGuestSpaceIdV1AppNotificationsReminderJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    timezone: v.optional(v.nullable(v.string())),
    notifications: v.array(AppNotificationsReminderGetNotificationSchema),
    revision: v.optional(v.string()),
  }),
})

export const getKGuestGuestSpaceIdV1AppPluginsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['JA', 'EN', 'ZH', 'ES'])),
  }),
  response: v.partial(
    v.object({ plugins: v.array(AppPluginsGetPluginFormSchema), revision: v.string() }),
  ),
})

export const getKGuestGuestSpaceIdV1AppReportsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    reports: v.record(
      v.string(),
      v.union([AppReportsGetReportSchema, AppReportsGetReportWithChartModeSchema]),
    ),
    revision: v.optional(v.string()),
  }),
})

export const getKGuestGuestSpaceIdV1AppSettingsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    enableComments: v.boolean(),
    titleField: AppSettingsGetTitleFieldSchema,
    icon: v.union([AppSettingsGetIconPresetFormSchema, AppSettingsGetIconFileFormSchema]),
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    enableThumbnails: v.boolean(),
    enableDuplicateRecord: v.boolean(),
    revision: v.string(),
    enableInlineRecordEditing: v.boolean(),
    enableBulkDeletion: v.boolean(),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    theme: v.picklist([
      'WHITE',
      'CLIPBOARD',
      'BINDER',
      'PENCIL',
      'CLIPS',
      'RED',
      'GREEN',
      'BLUE',
      'YELLOW',
      'BLACK',
    ]),
    numberPrecision: AppSettingsGetNumberPrecisionSchema,
    firstMonthOfFiscalYear: v.string(),
  }),
})

export const getKGuestGuestSpaceIdV1AppStatusJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      enable: v.boolean(),
      actions: v.nullable(v.array(AppStatusGetActionFormSchema)),
      states: v.nullable(v.record(v.string(), AppStatusGetStateFormSchema)),
      revision: v.string(),
    }),
  ),
})

export const getKGuestGuestSpaceIdV1AppViewsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    views: v.record(
      v.string(),
      v.union([
        AppViewsGetBuiltinListViewOutputFormSchema,
        AppViewsGetBuiltinCalendarViewOutputFormSchema,
        AppViewsGetListViewOutputFormSchema,
        AppViewsGetCalendarViewOutputFormSchema,
        AppViewsGetCustomViewOutputFormSchema,
      ]),
    ),
    revision: v.optional(v.string()),
  }),
})

export const getKGuestGuestSpaceIdV1AppsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      codes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.maxCodePoints(64)),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      spaceIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.object({ apps: v.array(AppsGetAppWithSpaceIdFormSchema) }),
})

export const getKGuestGuestSpaceIdV1AppsStatisticsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ offset: v.string(), limit: v.string() })),
  response: v.partial(v.object({ apps: v.array(AppsStatisticsGetAppFormSchema) })),
})

export const postKGuestGuestSpaceIdV1BulkRequestJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    requests: v.pipe(
      v.array(BulkRequestPostRequestFormSchema),
      v.description('An array of requests. The maximum number of requests is 20.'),
    ),
  }),
  response: v.object({
    results: v.array(
      v.union([
        BulkRequestPostRecordPostOutputFormSchema,
        BulkRequestPostRecordPutOutputFormSchema,
        BulkRequestPostRecordStatusPutOutputFormSchema,
        BulkRequestPostRecordAssigneesPutOutputFormSchema,
        BulkRequestPostRecordsDeleteOutputFormSchema,
        BulkRequestPostRecordsPostOutputFormSchema,
        BulkRequestPostRecordsPutOutputFormSchema,
        BulkRequestPostRecordsStatusPutOutputFormSchema,
      ]),
    ),
  }),
})

export const getKGuestGuestSpaceIdV1FieldAclJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({ rights: v.array(FieldAclGetRightSchema), revision: v.optional(v.string()) }),
})

export const putKGuestGuestSpaceIdV1FieldAclJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The App ID.'),
      ),
    ),
    rights: v.pipe(
      v.array(FieldAclPutRightSchema),
      v.description('An array listing data of field permissions. List in order of priority.'),
    ),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const getKGuestGuestSpaceIdV1FileJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ fileKey: v.string() }),
})

export const postKGuestGuestSpaceIdV1FileJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({ file: v.file() }),
  response: v.object({ fileKey: v.string() }),
})

export const getKGuestGuestSpaceIdV1FormJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      properties: v.array(
        v.union([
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
          FormGetSubTableLayoutPropertiesSchema,
          FormGetSpacerPropertiesSchema,
        ]),
      ),
    }),
  ),
})

export const postKGuestGuestSpaceIdV1GuestsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    guests: v.pipe(
      v.array(GuestsPostGuestUserFormSchema),
      v.description('A list of Guest user data.'),
    ),
  }),
  response: v.object({}),
})

export const deleteKGuestGuestSpaceIdV1GuestsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    guests: v.pipe(
      v.array(v.pipe(v.string(), v.email())),
      v.description('A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.'),
    ),
  }),
  response: v.object({}),
})

export const putKGuestGuestSpaceIdV1PluginJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    fileKey: v.pipe(
      v.string(),
      v.description(
        'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
      ),
    ),
    id: v.pipe(v.string(), v.description('The ID of the plug-in to be updated.')),
  }),
  response: v.partial(v.object({ id: v.string(), version: v.string() })),
})

export const postKGuestGuestSpaceIdV1PluginJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    fileKey: v.pipe(
      v.string(),
      v.description(
        'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
      ),
    ),
  }),
  response: v.partial(v.object({ id: v.string(), version: v.string() })),
})

export const deleteKGuestGuestSpaceIdV1PluginJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({ id: v.pipe(v.string(), v.description('The ID of the plug-in.')) }),
  response: v.object({}),
})

export const getKGuestGuestSpaceIdV1PluginAppsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    offset: v.optional(v.string()),
    limit: v.optional(v.string()),
    id: v.string(),
  }),
  response: v.partial(v.object({ apps: v.array(PluginAppsGetAppDtoSchema) })),
})

export const getKGuestGuestSpaceIdV1PluginsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.string(),
      limit: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ plugins: v.array(PluginsGetPluginDtoSchema) })),
})

export const getKGuestGuestSpaceIdV1PluginsRequiredJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ offset: v.string(), limit: v.string() })),
  response: v.partial(v.object({ plugins: v.array(PluginsRequiredGetPluginDtoSchema) })),
})

export const postKGuestGuestSpaceIdV1PreviewAppJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    name: v.pipe(v.string(), v.description('The App name.\nThe maximum length is 64 characters.')),
    thread: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
        ),
      ),
    ),
    space: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The Space ID of where the App will be created.'),
      ),
    ),
  }),
  response: v.partial(v.object({ app: v.string(), revision: v.string() })),
})

export const getKGuestGuestSpaceIdV1PreviewAppAclJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({ rights: v.array(PreviewAppAclGetRightSchema), revision: v.string() }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewAppAclJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    rights: v.pipe(
      v.array(PreviewAppAclPutRightSchema),
      v.description(
        'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppActionsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      actions: v.record(v.string(), PreviewAppActionsGetActionSchema),
      revision: v.string(),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewAppActionsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    actions: v.pipe(
      v.record(v.string(), PreviewAppActionsPutActionSchema),
      v.description(
        "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({
    actions: v.optional(v.record(v.string(), PreviewAppActionsPutActionResultSchema)),
    revision: v.string(),
  }),
})

export const getKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ app: v.string() }),
  response: v.partial(
    v.object({
      content: v.string(),
      includeInTemplateAndDuplicates: v.boolean(),
      revision: v.string(),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    content: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description(
          'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
        ),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
        ),
      ),
    ),
    includeInTemplateAndDuplicates: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppCustomizeJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      desktop: v.partial(
        v.object({
          css: v.array(
            v.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
          js: v.array(
            v.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
        }),
      ),
      scope: v.picklist(['ALL', 'ADMIN', 'NONE']),
      mobile: v.partial(
        v.object({
          css: v.array(
            v.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
          js: v.array(
            v.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
        }),
      ),
      revision: v.string(),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewAppCustomizeJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    desktop: v.optional(
      v.pipe(
        v.partial(
          v.object({
            css: v.pipe(
              v.array(
                v.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              ),
              v.description('An array listing data of CSS files for desktop.'),
            ),
            js: v.pipe(
              v.array(
                v.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              ),
              v.description('An array listing data of JavaScript files.'),
            ),
          }),
        ),
        v.description('An object containing data of JavaScript and CSS files for the desktop.'),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.picklist(['ALL', 'ADMIN', 'NONE']),
        v.description(
          'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
        ),
      ),
    ),
    mobile: v.optional(
      v.pipe(
        v.partial(
          v.object({
            css: v.pipe(
              v.array(
                v.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              ),
              v.description('An array listing data of CSS files for mobile.'),
            ),
            js: v.pipe(
              v.array(
                v.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              ),
              v.description('An array listing data of JavaScript files.'),
            ),
          }),
        ),
        v.description('An object containing data of JavaScript and CSS files for the mobile.'),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppDeployJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    apps: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.object({ apps: v.array(PreviewAppDeployGetAppFormSchema) }),
})

export const postKGuestGuestSpaceIdV1PreviewAppDeployJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    revert: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
        ),
      ),
    ),
    apps: v.pipe(
      v.array(PreviewAppDeployPostAppFormSchema),
      v.description(
        'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
      ),
    ),
  }),
  response: v.object({}),
})

export const getKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      properties: v.record(
        v.string(),
        v.union([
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
          PreviewAppFormFieldsGetTableFormSchema,
          PreviewAppFormFieldsGetTimeFieldFormSchema,
          PreviewAppFormFieldsGetUserSelectFieldFormSchema,
        ]),
      ),
      revision: v.string(),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    properties: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.union([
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
            PreviewAppFormFieldsPutTableFormSchema,
            PreviewAppFormFieldsPutTimeFieldFormSchema,
            PreviewAppFormFieldsPutUserSelectFieldFormSchema,
          ]),
          v.description(
            'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
          ),
        ),
      ),
      v.description('An object with data of the field settings.'),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const postKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    properties: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.union([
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
            PreviewAppFormFieldsPostTableFormSchema,
            PreviewAppFormFieldsPostTimeFieldFormSchema,
            PreviewAppFormFieldsPostUserSelectFieldFormSchema,
          ]),
          v.description(
            'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
          ),
        ),
      ),
      v.description('An object with data of the field settings.'),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const deleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    fields: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      layout: v.array(
        v.union([
          PreviewAppFormLayoutGetRowSchema,
          PreviewAppFormLayoutGetGroupRowSchema,
          PreviewAppFormLayoutGetSubtableRowSchema,
        ]),
      ),
      revision: v.string(),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    layout: v.pipe(
      v.array(
        v.union([
          PreviewAppFormLayoutPutRowSchema,
          PreviewAppFormLayoutPutGroupRowSchema,
          PreviewAppFormLayoutPutSubtableRowSchema,
        ]),
      ),
      v.description('A list of field layouts for each row.'),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      notifyToCommenter: v.boolean(),
      notifications: v.array(PreviewAppNotificationsGeneralGetNotificationSchema),
      revision: v.string(),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    notifyToCommenter: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
        ),
      ),
    ),
    notifications: v.optional(
      v.pipe(
        v.array(PreviewAppNotificationsGeneralPutNotificationSchema),
        v.description(
          'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
        ),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      notifications: v.array(PreviewAppNotificationsPerRecordGetNotificationSchema),
      revision: v.string(),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    notifications: v.pipe(
      v.array(PreviewAppNotificationsPerRecordPutNotificationSchema),
      v.description(
        'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      timezone: v.nullable(v.string()),
      notifications: v.array(PreviewAppNotificationsReminderGetNotificationSchema),
      revision: v.string(),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    timezone: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
        ),
      ),
    ),
    notifications: v.optional(
      v.pipe(
        v.array(PreviewAppNotificationsReminderPutNotificationSchema),
        v.description(
          'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
        ),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppPluginsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['JA', 'EN', 'ZH', 'ES'])),
  }),
  response: v.partial(
    v.object({ plugins: v.array(PreviewAppPluginsGetPluginFormSchema), revision: v.string() }),
  ),
})

export const postKGuestGuestSpaceIdV1PreviewAppPluginsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    ids: v.pipe(
      v.array(v.string()),
      v.description('The Plug-in IDs that will be added to the App.'),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const getKGuestGuestSpaceIdV1PreviewAppReportsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      reports: v.record(
        v.string(),
        v.union([PreviewAppReportsGetReportSchema, PreviewAppReportsGetReportWithChartModeSchema]),
      ),
      revision: v.string(),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewAppReportsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    reports: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.union([
            PreviewAppReportsPutReportSchema,
            PreviewAppReportsPutReportWithChartModeSchema,
          ]),
          v.description(
            'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
          ),
        ),
      ),
      v.description(
        "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.object({
    reports: v.optional(v.record(v.string(), PreviewAppReportsPutReportResultSchema)),
    revision: v.string(),
  }),
})

export const getKGuestGuestSpaceIdV1PreviewAppSettingsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      enableComments: v.boolean(),
      titleField: PreviewAppSettingsGetTitleFieldSchema,
      icon: v.union([
        PreviewAppSettingsGetIconPresetFormSchema,
        PreviewAppSettingsGetIconFileFormSchema,
      ]),
      description: v.pipe(v.string(), v.maxCodePoints(10000)),
      enableThumbnails: v.boolean(),
      enableDuplicateRecord: v.boolean(),
      revision: v.string(),
      enableInlineRecordEditing: v.boolean(),
      enableBulkDeletion: v.boolean(),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      theme: v.picklist([
        'WHITE',
        'CLIPBOARD',
        'BINDER',
        'PENCIL',
        'CLIPS',
        'RED',
        'GREEN',
        'BLUE',
        'YELLOW',
        'BLACK',
      ]),
      numberPrecision: PreviewAppSettingsGetNumberPrecisionSchema,
      firstMonthOfFiscalYear: v.string(),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewAppSettingsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    enableComments: v.optional(
      v.pipe(v.string(), v.description('The **Enable comments** setting.')),
    ),
    titleField: v.optional(
      v.pipe(PreviewAppSettingsPutTitleFieldSchema, v.description('The record title.')),
    ),
    icon: v.optional(
      v.pipe(
        v.union([
          PreviewAppSettingsPutIconPresetFormSchema,
          PreviewAppSettingsPutIconFileFormSchema,
        ]),
        v.description('An object containing information of the App icon.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description(
          'The App description. The maximum character limit is 10,000. HTML tags can be used.',
        ),
      ),
    ),
    enableThumbnails: v.optional(
      v.pipe(v.string(), v.description('The **Show thumbnails** setting.')),
    ),
    enableDuplicateRecord: v.optional(
      v.pipe(
        v.string(),
        v.description('The **Enable the feature to "duplicate record"** setting.'),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
    enableInlineRecordEditing: v.optional(
      v.pipe(v.string(), v.description('The **Enable inline record editing** setting.')),
    ),
    enableBulkDeletion: v.optional(
      v.pipe(v.string(), v.description('The **Enable bulk deletion of records** setting.')),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The App name. The maximum character limit is 64.'),
      ),
    ),
    theme: v.optional(
      v.pipe(
        v.picklist([
          'WHITE',
          'CLIPBOARD',
          'BINDER',
          'PENCIL',
          'CLIPS',
          'RED',
          'GREEN',
          'BLUE',
          'YELLOW',
          'BLACK',
        ]),
        v.description(
          'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
        ),
      ),
    ),
    numberPrecision: v.optional(
      v.pipe(
        PreviewAppSettingsPutNumberPrecisionSchema,
        v.description(
          'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
        ),
      ),
    ),
    firstMonthOfFiscalYear: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppStatusJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      enable: v.boolean(),
      actions: v.nullable(v.array(PreviewAppStatusGetActionFormSchema)),
      states: v.nullable(v.record(v.string(), PreviewAppStatusGetStateFormSchema)),
      revision: v.string(),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewAppStatusJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    enable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
        ),
      ),
    ),
    actions: v.optional(
      v.pipe(
        v.array(PreviewAppStatusPutActionFormSchema),
        v.description('An array containing data of the Actions.'),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
        ),
      ),
    ),
    states: v.optional(
      v.pipe(
        v.record(v.string(), PreviewAppStatusPutStateFormSchema),
        v.description(
          'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const getKGuestGuestSpaceIdV1PreviewAppViewsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      views: v.record(
        v.string(),
        v.union([
          PreviewAppViewsGetBuiltinListViewOutputFormSchema,
          PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
          PreviewAppViewsGetListViewOutputFormSchema,
          PreviewAppViewsGetCalendarViewOutputFormSchema,
          PreviewAppViewsGetCustomViewOutputFormSchema,
        ]),
      ),
      revision: v.string(),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewAppViewsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    views: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.union([
            PreviewAppViewsPutListViewFormSchema,
            PreviewAppViewsPutCalendarViewFormSchema,
            PreviewAppViewsPutCustomViewFormSchema,
          ]),
          v.description(
            'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
          ),
        ),
      ),
      v.description(
        'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({
    views: v.optional(v.record(v.string(), PreviewAppViewsPutResultSchema)),
    revision: v.string(),
  }),
})

export const getKGuestGuestSpaceIdV1PreviewFieldAclJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({ rights: v.array(PreviewFieldAclGetRightSchema), revision: v.string() }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewFieldAclJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The App ID.'),
      ),
    ),
    rights: v.pipe(
      v.array(PreviewFieldAclPutRightSchema),
      v.description('An array listing data of field permissions. List in order of priority.'),
    ),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewFormJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      properties: v.array(
        v.union([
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
          PreviewFormGetSubTableLayoutPropertiesSchema,
          PreviewFormGetSpacerPropertiesSchema,
        ]),
      ),
    }),
  ),
})

export const getKGuestGuestSpaceIdV1PreviewRecordAclJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({ rights: v.array(PreviewRecordAclGetRightSchema), revision: v.string() }),
  ),
})

export const putKGuestGuestSpaceIdV1PreviewRecordAclJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The App ID.'),
      ),
    ),
    rights: v.pipe(
      v.array(PreviewRecordAclPutRightFormSchema),
      v.description('An array listing data of record permissions. List in order of priority.'),
    ),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKGuestGuestSpaceIdV1RecordJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({ record: v.record(v.string(), RecordObjectSchema) }),
})

export const putKGuestGuestSpaceIdV1RecordJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    updateKey: v.optional(
      v.pipe(
        RecordPutUpdateKeySchema,
        v.description(
          'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
        ),
      ),
    ),
    record: v.optional(
      v.pipe(
        v.record(v.string(), RecordWritableObjectSchema),
        v.description(
          'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
        ),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const postKGuestGuestSpaceIdV1RecordJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    record: v.pipe(
      v.record(v.string(), RecordWritableObjectSchema),
      v.description(
        "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
      ),
    ),
  }),
  response: v.object({ id: v.string(), revision: v.string() }),
})

export const getKGuestGuestSpaceIdV1RecordAclJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    rights: v.array(RecordAclGetRightSchema),
    revision: v.optional(v.string()),
  }),
})

export const putKGuestGuestSpaceIdV1RecordAclJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The App ID.'),
      ),
    ),
    rights: v.pipe(
      v.array(RecordAclPutRightFormSchema),
      v.description('An array listing data of record permissions. List in order of priority.'),
    ),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const putKGuestGuestSpaceIdV1RecordAssigneesJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    assignees: v.pipe(
      v.array(v.string()),
      v.description(
        'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Record ID.'),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const postKGuestGuestSpaceIdV1RecordCommentJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    record: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Record ID.'),
    ),
    comment: v.pipe(
      v.object({
        mentions: v.optional(
          v.pipe(
            v.array(RecordCommentPostMentionFormSchema),
            v.description('An array including information to mention other users.'),
          ),
        ),
        text: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
          v.description('The comment text.\nThe maximum length is 65,535 characters.'),
        ),
      }),
      v.description('An object including comment details.'),
    ),
  }),
  response: v.object({ id: v.string() }),
})

export const deleteKGuestGuestSpaceIdV1RecordCommentJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    record: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Record ID.'),
    ),
    comment: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Comment ID.'),
    ),
  }),
  response: v.object({}),
})

export const getKGuestGuestSpaceIdV1RecordCommentsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    record: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    order: v.optional(v.picklist(['ASC', 'DESC'])),
  }),
  response: v.object({
    newer: v.boolean(),
    comments: v.array(RecordCommentsGetCommentOutputFormSchema),
    older: v.boolean(),
  }),
})

export const putKGuestGuestSpaceIdV1RecordStatusJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    action: v.pipe(
      v.string(),
      v.description(
        'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The record ID.'),
    ),
    assignee: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
        ),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const getKGuestGuestSpaceIdV1RecordsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    query: v.optional(v.string()),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    totalCount: v.optional(v.string()),
  }),
  response: v.object({
    records: v.array(v.record(v.string(), RecordObjectSchema)),
    totalCount: v.optional(v.nullable(v.string())),
  }),
})

export const putKGuestGuestSpaceIdV1RecordsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    records: v.pipe(
      v.array(RecordsPutRecordFormSchema),
      v.description(
        'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
      ),
    ),
    upsert: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'A mode where adding and updating records can be processed at the same time.',
        ),
      ),
    ),
  }),
  response: v.object({
    records: v.union([
      v.array(RecordsPutRecordBeanSchema),
      v.array(RecordsPutUpsertRecordBeanSchema),
    ]),
  }),
})

export const postKGuestGuestSpaceIdV1RecordsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    records: v.pipe(
      v.array(v.record(v.string(), RecordWritableObjectSchema)),
      v.description(
        'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
      ),
    ),
  }),
  response: v.object({ ids: v.array(v.string()), revisions: v.array(v.string()) }),
})

export const deleteKGuestGuestSpaceIdV1RecordsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The app ID.'),
    ),
    ids: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
      ),
    ),
    revisions: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
        ),
      ),
    ),
  }),
  response: v.object({}),
})

export const getKGuestGuestSpaceIdV1RecordsAclEvaluateJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.partial(v.object({ rights: v.array(RecordsAclEvaluateGetRightSchema) })),
})

export const getKGuestGuestSpaceIdV1RecordsCursorJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ id: v.string() }),
  response: v.object({
    next: v.boolean(),
    records: v.array(v.record(v.string(), RecordObjectSchema)),
  }),
})

export const postKGuestGuestSpaceIdV1RecordsCursorJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
        ),
      ),
    ),
    query: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
        ),
      ),
    ),
  }),
  response: v.object({ id: v.string(), totalCount: v.string() }),
})

export const deleteKGuestGuestSpaceIdV1RecordsCursorJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({ id: v.pipe(v.string(), v.description('The cursor ID.')) }),
  response: v.object({}),
})

export const putKGuestGuestSpaceIdV1RecordsStatusJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    records: v.pipe(
      v.array(RecordsStatusPutRecordsStatusPutFormRecordSchema),
      v.description(
        'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
      ),
    ),
  }),
  response: v.partial(
    v.object({ records: v.array(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema) }),
  ),
})

export const postKGuestGuestSpaceIdV1SearchJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    types: v.optional(
      v.pipe(
        v.array(
          v.picklist([
            'RECORD',
            'RECORD_COMMENT',
            'SPACE',
            'THREAD',
            'THREAD_COMMENT',
            'PEOPLE_COMMENT',
            'MESSAGE_COMMENT',
            'ATTACHMENT',
          ]),
        ),
        v.description(
          'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
        ),
      ),
    ),
    excludeScopes: v.optional(
      v.pipe(
        v.array(SearchPostScopeFormSchema),
        v.description(
          'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
        ),
      ),
    ),
    creators: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The log in names of the creators.\nThe maximum limit is 20 log in names.'),
      ),
    ),
    includeSynonyms: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
        ),
      ),
    ),
    query: v.pipe(
      v.array(SearchPostQueryFormSchema),
      v.description(
        'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
        ),
      ),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(SearchPostScopeFormSchema),
        v.description(
          'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
        ),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
      ),
    ),
    sort: v.optional(
      v.pipe(
        v.partial(
          v.object({
            by: v.pipe(
              v.picklist(['RELEVANCE', 'CREATED_AT']),
              v.description(
                'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
              ),
            ),
            order: v.pipe(
              v.picklist(['ASC', 'DESC']),
              v.description(
                'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
              ),
            ),
          }),
        ),
        v.description('The sort conditions.'),
      ),
    ),
    pageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({ hits: v.array(SearchPostHitSchema), nextPageToken: v.nullable(v.string()) }),
  ),
})

export const getKGuestGuestSpaceIdV1SpaceJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      coverKey: v.string(),
      creator: v.partial(v.object({ code: v.string(), name: v.string() })),
      isGuest: v.boolean(),
      modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
      memberCount: v.string(),
      attachedApps: v.array(SpaceGetAttachedAppSchema),
      isPrivate: v.boolean(),
      body: v.nullable(v.string()),
      showAppList: v.nullable(v.boolean()),
      coverUrl: v.string(),
      coverType: v.picklist(['BLOB', 'PRESET']),
      fixedMember: v.boolean(),
      permissions: v.partial(v.object({ createApp: v.picklist(['EVERYONE', 'ADMIN']) })),
      name: v.string(),
      useMultiThread: v.boolean(),
      showMemberList: v.nullable(v.boolean()),
      showRelatedLinkList: v.nullable(v.boolean()),
      id: v.string(),
      showAnnouncement: v.nullable(v.boolean()),
      showThreadList: v.nullable(v.boolean()),
      defaultThread: v.string(),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1SpaceJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    fixedMember: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
        ),
      ),
    ),
    permissions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            createApp: v.pipe(
              v.picklist(['EVERYONE', 'ADMIN']),
              v.description(
                'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
              ),
            ),
          }),
        ),
        v.description("An object containing information of the space's permission settings."),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('The new name of the Space.'),
      ),
    ),
    useMultiThread: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
        ),
      ),
    ),
    showMemberList: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
        ),
      ),
    ),
    showRelatedLinkList: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Space ID.'),
    ),
    isPrivate: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
        ),
      ),
    ),
    showAnnouncement: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
        ),
      ),
    ),
    showThreadList: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
        ),
      ),
    ),
    showAppList: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
        ),
      ),
    ),
  }),
  response: v.object({}),
})

export const deleteKGuestGuestSpaceIdV1SpaceJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Space ID.'),
    ),
  }),
  response: v.object({}),
})

export const putKGuestGuestSpaceIdV1SpaceBodyJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Space ID.'),
    ),
    body: v.pipe(
      v.string(),
      v.description(
        'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
      ),
    ),
  }),
  response: v.object({}),
})

export const putKGuestGuestSpaceIdV1SpaceGuestsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    guests: v.array(v.pipe(v.string(), v.email())),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({}),
})

export const getKGuestGuestSpaceIdV1SpaceMembersJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      members: v.array(
        v.union([
          SpaceMembersGetUserBeanSchema,
          SpaceMembersGetOrganizationBeanSchema,
          SpaceMembersGetGroupBeanSchema,
        ]),
      ),
    }),
  ),
})

export const putKGuestGuestSpaceIdV1SpaceMembersJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    members: v.optional(
      v.pipe(
        v.array(SpaceMembersPutMemberFormSchema),
        v.description(
          'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Space ID.'),
    ),
  }),
  response: v.object({}),
})

export const putKGuestGuestSpaceIdV1SpaceThreadJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
      ),
    ),
    body: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
        ),
      ),
    ),
  }),
  response: v.object({}),
})

export const postKGuestGuestSpaceIdV1SpaceThreadJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The new name of the Thread.\nMust be between 1 - 128 characters.'),
    ),
    space: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Space ID.'),
    ),
  }),
  response: v.partial(v.object({ id: v.string() })),
})

export const postKGuestGuestSpaceIdV1SpaceThreadCommentJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    comment: v.pipe(
      v.partial(
        v.object({
          mentions: v.pipe(
            v.array(SpaceThreadCommentPostMentionFormSchema),
            v.description('An array including mentions, that notify other Kintone users.'),
          ),
          files: v.pipe(
            v.array(SpaceThreadCommentPostFileFormSchema),
            v.description(
              'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
            ),
          ),
          text: v.pipe(
            v.string(),
            v.description(
              'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
            ),
          ),
        }),
      ),
      v.description('An object including comment details.'),
    ),
    thread: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Thread ID.'),
    ),
    space: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Space ID.'),
    ),
  }),
  response: v.partial(v.object({ id: v.string() })),
})

export const getKGuestGuestSpaceIdV1SpacesStatisticsJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ offset: v.string(), limit: v.string() })),
  response: v.partial(v.object({ spaces: v.array(SpacesStatisticsGetSpaceFormSchema) })),
})

export const postKGuestGuestSpaceIdV1TemplateSpaceJsonHandler = defineHandler({
  param: v.object({
    guestSpaceId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    fixedMember: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
        ),
      ),
    ),
    isGuest: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
        ),
      ),
    ),
    members: v.optional(
      v.pipe(
        v.array(TemplateSpacePostMemberFormSchema),
        v.description(
          'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
        ),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The new name of the Space.'),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
      ),
    ),
    isPrivate: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ id: v.string() })),
})

export const postKGuestV1SearchJsonHandler = defineHandler({
  json: v.object({
    types: v.optional(
      v.pipe(
        v.array(
          v.picklist([
            'RECORD',
            'RECORD_COMMENT',
            'SPACE',
            'THREAD',
            'THREAD_COMMENT',
            'PEOPLE_COMMENT',
            'MESSAGE_COMMENT',
            'ATTACHMENT',
          ]),
        ),
        v.description(
          'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
        ),
      ),
    ),
    excludeScopes: v.optional(
      v.pipe(
        v.array(SearchPostScopeFormSchema),
        v.description(
          'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
        ),
      ),
    ),
    creators: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The log in names of the creators.\nThe maximum limit is 20 log in names.'),
      ),
    ),
    includeSynonyms: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
        ),
      ),
    ),
    query: v.pipe(
      v.array(SearchPostQueryFormSchema),
      v.description(
        'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
        ),
      ),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(SearchPostScopeFormSchema),
        v.description(
          'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
        ),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
      ),
    ),
    sort: v.optional(
      v.pipe(
        v.partial(
          v.object({
            by: v.pipe(
              v.picklist(['RELEVANCE', 'CREATED_AT']),
              v.description(
                'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
              ),
            ),
            order: v.pipe(
              v.picklist(['ASC', 'DESC']),
              v.description(
                'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
              ),
            ),
          }),
        ),
        v.description('The sort conditions.'),
      ),
    ),
    pageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({ hits: v.array(SearchPostHitSchema), nextPageToken: v.nullable(v.string()) }),
  ),
})

export const getKV1AppJsonHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({
    threadId: v.nullable(v.string()),
    spaceId: v.nullable(v.string()),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    creator: v.partial(v.object({ code: v.string(), name: v.string() })),
    code: v.string(),
    modifiedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    appId: v.string(),
    modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
    name: v.string(),
    description: v.string(),
  }),
})

export const getKV1AppAclJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({ rights: v.array(AppAclGetRightSchema), revision: v.optional(v.string()) }),
})

export const putKV1AppAclJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    rights: v.pipe(
      v.array(AppAclPutRightSchema),
      v.description(
        'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const getKV1AppActionsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    actions: v.record(v.string(), AppActionsGetActionSchema),
    revision: v.optional(v.string()),
  }),
})

export const getKV1AppAdminNotesJsonHandler = defineHandler({
  query: v.object({ app: v.string() }),
  response: v.object({
    content: v.string(),
    includeInTemplateAndDuplicates: v.optional(v.boolean()),
    revision: v.optional(v.string()),
  }),
})

export const getKV1AppCustomizeJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({
    desktop: v.optional(
      v.partial(
        v.object({
          css: v.array(
            v.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
          js: v.array(
            v.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
        }),
      ),
    ),
    scope: v.optional(v.picklist(['ALL', 'ADMIN', 'NONE'])),
    mobile: v.optional(
      v.partial(
        v.object({
          css: v.array(
            v.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
          js: v.array(
            v.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
        }),
      ),
    ),
    revision: v.string(),
  }),
})

export const getKV1AppFormFieldsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    properties: v.record(
      v.string(),
      v.union([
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
        AppFormFieldsGetTableFormSchema,
        AppFormFieldsGetTimeFieldFormSchema,
        AppFormFieldsGetUserSelectFieldFormSchema,
      ]),
    ),
    revision: v.string(),
  }),
})

export const getKV1AppFormLayoutJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({
    layout: v.array(
      v.union([
        AppFormLayoutGetRowSchema,
        AppFormLayoutGetGroupRowSchema,
        AppFormLayoutGetSubtableRowSchema,
      ]),
    ),
    revision: v.optional(v.string()),
  }),
})

export const postKV1AppMoveJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    space: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
        ),
      ),
    ),
  }),
  response: v.object({}),
})

export const getKV1AppNotificationsGeneralJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({
    notifyToCommenter: v.optional(v.boolean()),
    notifications: v.array(AppNotificationsGeneralGetNotificationSchema),
    revision: v.optional(v.string()),
  }),
})

export const getKV1AppNotificationsPerRecordJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    notifications: v.array(AppNotificationsPerRecordGetNotificationSchema),
    revision: v.optional(v.string()),
  }),
})

export const getKV1AppNotificationsReminderJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    timezone: v.optional(v.nullable(v.string())),
    notifications: v.array(AppNotificationsReminderGetNotificationSchema),
    revision: v.optional(v.string()),
  }),
})

export const getKV1AppPluginsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['JA', 'EN', 'ZH', 'ES'])),
  }),
  response: v.partial(
    v.object({ plugins: v.array(AppPluginsGetPluginFormSchema), revision: v.string() }),
  ),
})

export const getKV1AppReportsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    reports: v.record(
      v.string(),
      v.union([AppReportsGetReportSchema, AppReportsGetReportWithChartModeSchema]),
    ),
    revision: v.optional(v.string()),
  }),
})

export const getKV1AppSettingsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    enableComments: v.boolean(),
    titleField: AppSettingsGetTitleFieldSchema,
    icon: v.union([AppSettingsGetIconPresetFormSchema, AppSettingsGetIconFileFormSchema]),
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    enableThumbnails: v.boolean(),
    enableDuplicateRecord: v.boolean(),
    revision: v.string(),
    enableInlineRecordEditing: v.boolean(),
    enableBulkDeletion: v.boolean(),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    theme: v.picklist([
      'WHITE',
      'CLIPBOARD',
      'BINDER',
      'PENCIL',
      'CLIPS',
      'RED',
      'GREEN',
      'BLUE',
      'YELLOW',
      'BLACK',
    ]),
    numberPrecision: AppSettingsGetNumberPrecisionSchema,
    firstMonthOfFiscalYear: v.string(),
  }),
})

export const getKV1AppStatusJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      enable: v.boolean(),
      actions: v.nullable(v.array(AppStatusGetActionFormSchema)),
      states: v.nullable(v.record(v.string(), AppStatusGetStateFormSchema)),
      revision: v.string(),
    }),
  ),
})

export const getKV1AppViewsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    views: v.record(
      v.string(),
      v.union([
        AppViewsGetBuiltinListViewOutputFormSchema,
        AppViewsGetBuiltinCalendarViewOutputFormSchema,
        AppViewsGetListViewOutputFormSchema,
        AppViewsGetCalendarViewOutputFormSchema,
        AppViewsGetCustomViewOutputFormSchema,
      ]),
    ),
    revision: v.optional(v.string()),
  }),
})

export const getKV1AppsJsonHandler = defineHandler({
  query: v.partial(
    v.object({
      codes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.maxCodePoints(64)),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      spaceIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.object({ apps: v.array(AppsGetAppWithSpaceIdFormSchema) }),
})

export const getKV1AppsStatisticsJsonHandler = defineHandler({
  query: v.partial(v.object({ offset: v.string(), limit: v.string() })),
  response: v.partial(v.object({ apps: v.array(AppsStatisticsGetAppFormSchema) })),
})

export const postKV1BulkRequestJsonHandler = defineHandler({
  json: v.object({
    requests: v.pipe(
      v.array(BulkRequestPostRequestFormSchema),
      v.description('An array of requests. The maximum number of requests is 20.'),
    ),
  }),
  response: v.object({
    results: v.array(
      v.union([
        BulkRequestPostRecordPostOutputFormSchema,
        BulkRequestPostRecordPutOutputFormSchema,
        BulkRequestPostRecordStatusPutOutputFormSchema,
        BulkRequestPostRecordAssigneesPutOutputFormSchema,
        BulkRequestPostRecordsDeleteOutputFormSchema,
        BulkRequestPostRecordsPostOutputFormSchema,
        BulkRequestPostRecordsPutOutputFormSchema,
        BulkRequestPostRecordsStatusPutOutputFormSchema,
      ]),
    ),
  }),
})

export const getKV1FieldAclJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({ rights: v.array(FieldAclGetRightSchema), revision: v.optional(v.string()) }),
})

export const putKV1FieldAclJsonHandler = defineHandler({
  json: v.object({
    app: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The App ID.'),
      ),
    ),
    rights: v.pipe(
      v.array(FieldAclPutRightSchema),
      v.description('An array listing data of field permissions. List in order of priority.'),
    ),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const getKV1FileJsonHandler = defineHandler({ query: v.object({ fileKey: v.string() }) })

export const postKV1FileJsonHandler = defineHandler({
  form: v.object({ file: v.file() }),
  response: v.object({ fileKey: v.string() }),
})

export const getKV1FormJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      properties: v.array(
        v.union([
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
          FormGetSubTableLayoutPropertiesSchema,
          FormGetSpacerPropertiesSchema,
        ]),
      ),
    }),
  ),
})

export const postKV1GuestsJsonHandler = defineHandler({
  json: v.object({
    guests: v.pipe(
      v.array(GuestsPostGuestUserFormSchema),
      v.description('A list of Guest user data.'),
    ),
  }),
  response: v.object({}),
})

export const deleteKV1GuestsJsonHandler = defineHandler({
  json: v.object({
    guests: v.pipe(
      v.array(v.pipe(v.string(), v.email())),
      v.description('A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.'),
    ),
  }),
  response: v.object({}),
})

export const putKV1PluginJsonHandler = defineHandler({
  json: v.object({
    fileKey: v.pipe(
      v.string(),
      v.description(
        'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
      ),
    ),
    id: v.pipe(v.string(), v.description('The ID of the plug-in to be updated.')),
  }),
  response: v.partial(v.object({ id: v.string(), version: v.string() })),
})

export const postKV1PluginJsonHandler = defineHandler({
  json: v.object({
    fileKey: v.pipe(
      v.string(),
      v.description(
        'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
      ),
    ),
  }),
  response: v.partial(v.object({ id: v.string(), version: v.string() })),
})

export const deleteKV1PluginJsonHandler = defineHandler({
  json: v.object({ id: v.pipe(v.string(), v.description('The ID of the plug-in.')) }),
  response: v.object({}),
})

export const getKV1PluginAppsJsonHandler = defineHandler({
  query: v.object({
    offset: v.optional(v.string()),
    limit: v.optional(v.string()),
    id: v.string(),
  }),
  response: v.partial(v.object({ apps: v.array(PluginAppsGetAppDtoSchema) })),
})

export const getKV1PluginsJsonHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.string(),
      limit: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ plugins: v.array(PluginsGetPluginDtoSchema) })),
})

export const getKV1PluginsRequiredJsonHandler = defineHandler({
  query: v.partial(v.object({ offset: v.string(), limit: v.string() })),
  response: v.partial(v.object({ plugins: v.array(PluginsRequiredGetPluginDtoSchema) })),
})

export const postKV1PreviewAppJsonHandler = defineHandler({
  json: v.object({
    name: v.pipe(v.string(), v.description('The App name.\nThe maximum length is 64 characters.')),
    thread: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
        ),
      ),
    ),
    space: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The Space ID of where the App will be created.'),
      ),
    ),
  }),
  response: v.partial(v.object({ app: v.string(), revision: v.string() })),
})

export const getKV1PreviewAppAclJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({ rights: v.array(PreviewAppAclGetRightSchema), revision: v.string() }),
  ),
})

export const putKV1PreviewAppAclJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    rights: v.pipe(
      v.array(PreviewAppAclPutRightSchema),
      v.description(
        'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKV1PreviewAppActionsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      actions: v.record(v.string(), PreviewAppActionsGetActionSchema),
      revision: v.string(),
    }),
  ),
})

export const putKV1PreviewAppActionsJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    actions: v.pipe(
      v.record(v.string(), PreviewAppActionsPutActionSchema),
      v.description(
        "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({
    actions: v.optional(v.record(v.string(), PreviewAppActionsPutActionResultSchema)),
    revision: v.string(),
  }),
})

export const getKV1PreviewAppAdminNotesJsonHandler = defineHandler({
  query: v.object({ app: v.string() }),
  response: v.partial(
    v.object({
      content: v.string(),
      includeInTemplateAndDuplicates: v.boolean(),
      revision: v.string(),
    }),
  ),
})

export const putKV1PreviewAppAdminNotesJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    content: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description(
          'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
        ),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
        ),
      ),
    ),
    includeInTemplateAndDuplicates: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKV1PreviewAppCustomizeJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      desktop: v.partial(
        v.object({
          css: v.array(
            v.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
          js: v.array(
            v.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
        }),
      ),
      scope: v.picklist(['ALL', 'ADMIN', 'NONE']),
      mobile: v.partial(
        v.object({
          css: v.array(
            v.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
          js: v.array(
            v.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
        }),
      ),
      revision: v.string(),
    }),
  ),
})

export const putKV1PreviewAppCustomizeJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    desktop: v.optional(
      v.pipe(
        v.partial(
          v.object({
            css: v.pipe(
              v.array(
                v.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              ),
              v.description('An array listing data of CSS files for desktop.'),
            ),
            js: v.pipe(
              v.array(
                v.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              ),
              v.description('An array listing data of JavaScript files.'),
            ),
          }),
        ),
        v.description('An object containing data of JavaScript and CSS files for the desktop.'),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.picklist(['ALL', 'ADMIN', 'NONE']),
        v.description(
          'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
        ),
      ),
    ),
    mobile: v.optional(
      v.pipe(
        v.partial(
          v.object({
            css: v.pipe(
              v.array(
                v.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              ),
              v.description('An array listing data of CSS files for mobile.'),
            ),
            js: v.pipe(
              v.array(
                v.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              ),
              v.description('An array listing data of JavaScript files.'),
            ),
          }),
        ),
        v.description('An object containing data of JavaScript and CSS files for the mobile.'),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKV1PreviewAppDeployJsonHandler = defineHandler({
  query: v.object({
    apps: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.object({ apps: v.array(PreviewAppDeployGetAppFormSchema) }),
})

export const postKV1PreviewAppDeployJsonHandler = defineHandler({
  json: v.object({
    revert: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
        ),
      ),
    ),
    apps: v.pipe(
      v.array(PreviewAppDeployPostAppFormSchema),
      v.description(
        'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
      ),
    ),
  }),
  response: v.object({}),
})

export const getKV1PreviewAppFormFieldsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      properties: v.record(
        v.string(),
        v.union([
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
          PreviewAppFormFieldsGetTableFormSchema,
          PreviewAppFormFieldsGetTimeFieldFormSchema,
          PreviewAppFormFieldsGetUserSelectFieldFormSchema,
        ]),
      ),
      revision: v.string(),
    }),
  ),
})

export const putKV1PreviewAppFormFieldsJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    properties: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.union([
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
            PreviewAppFormFieldsPutTableFormSchema,
            PreviewAppFormFieldsPutTimeFieldFormSchema,
            PreviewAppFormFieldsPutUserSelectFieldFormSchema,
          ]),
          v.description(
            'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
          ),
        ),
      ),
      v.description('An object with data of the field settings.'),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const postKV1PreviewAppFormFieldsJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    properties: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.union([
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
            PreviewAppFormFieldsPostTableFormSchema,
            PreviewAppFormFieldsPostTimeFieldFormSchema,
            PreviewAppFormFieldsPostUserSelectFieldFormSchema,
          ]),
          v.description(
            'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
          ),
        ),
      ),
      v.description('An object with data of the field settings.'),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const deleteKV1PreviewAppFormFieldsJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    fields: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKV1PreviewAppFormLayoutJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      layout: v.array(
        v.union([
          PreviewAppFormLayoutGetRowSchema,
          PreviewAppFormLayoutGetGroupRowSchema,
          PreviewAppFormLayoutGetSubtableRowSchema,
        ]),
      ),
      revision: v.string(),
    }),
  ),
})

export const putKV1PreviewAppFormLayoutJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    layout: v.pipe(
      v.array(
        v.union([
          PreviewAppFormLayoutPutRowSchema,
          PreviewAppFormLayoutPutGroupRowSchema,
          PreviewAppFormLayoutPutSubtableRowSchema,
        ]),
      ),
      v.description('A list of field layouts for each row.'),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKV1PreviewAppNotificationsGeneralJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      notifyToCommenter: v.boolean(),
      notifications: v.array(PreviewAppNotificationsGeneralGetNotificationSchema),
      revision: v.string(),
    }),
  ),
})

export const putKV1PreviewAppNotificationsGeneralJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    notifyToCommenter: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
        ),
      ),
    ),
    notifications: v.optional(
      v.pipe(
        v.array(PreviewAppNotificationsGeneralPutNotificationSchema),
        v.description(
          'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
        ),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKV1PreviewAppNotificationsPerRecordJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      notifications: v.array(PreviewAppNotificationsPerRecordGetNotificationSchema),
      revision: v.string(),
    }),
  ),
})

export const putKV1PreviewAppNotificationsPerRecordJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    notifications: v.pipe(
      v.array(PreviewAppNotificationsPerRecordPutNotificationSchema),
      v.description(
        'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKV1PreviewAppNotificationsReminderJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      timezone: v.nullable(v.string()),
      notifications: v.array(PreviewAppNotificationsReminderGetNotificationSchema),
      revision: v.string(),
    }),
  ),
})

export const putKV1PreviewAppNotificationsReminderJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    timezone: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
        ),
      ),
    ),
    notifications: v.optional(
      v.pipe(
        v.array(PreviewAppNotificationsReminderPutNotificationSchema),
        v.description(
          'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
        ),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKV1PreviewAppPluginsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['JA', 'EN', 'ZH', 'ES'])),
  }),
  response: v.partial(
    v.object({ plugins: v.array(PreviewAppPluginsGetPluginFormSchema), revision: v.string() }),
  ),
})

export const postKV1PreviewAppPluginsJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    ids: v.pipe(
      v.array(v.string()),
      v.description('The Plug-in IDs that will be added to the App.'),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const getKV1PreviewAppReportsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      reports: v.record(
        v.string(),
        v.union([PreviewAppReportsGetReportSchema, PreviewAppReportsGetReportWithChartModeSchema]),
      ),
      revision: v.string(),
    }),
  ),
})

export const putKV1PreviewAppReportsJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    reports: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.union([
            PreviewAppReportsPutReportSchema,
            PreviewAppReportsPutReportWithChartModeSchema,
          ]),
          v.description(
            'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
          ),
        ),
      ),
      v.description(
        "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.object({
    reports: v.optional(v.record(v.string(), PreviewAppReportsPutReportResultSchema)),
    revision: v.string(),
  }),
})

export const getKV1PreviewAppSettingsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      enableComments: v.boolean(),
      titleField: PreviewAppSettingsGetTitleFieldSchema,
      icon: v.union([
        PreviewAppSettingsGetIconPresetFormSchema,
        PreviewAppSettingsGetIconFileFormSchema,
      ]),
      description: v.pipe(v.string(), v.maxCodePoints(10000)),
      enableThumbnails: v.boolean(),
      enableDuplicateRecord: v.boolean(),
      revision: v.string(),
      enableInlineRecordEditing: v.boolean(),
      enableBulkDeletion: v.boolean(),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      theme: v.picklist([
        'WHITE',
        'CLIPBOARD',
        'BINDER',
        'PENCIL',
        'CLIPS',
        'RED',
        'GREEN',
        'BLUE',
        'YELLOW',
        'BLACK',
      ]),
      numberPrecision: PreviewAppSettingsGetNumberPrecisionSchema,
      firstMonthOfFiscalYear: v.string(),
    }),
  ),
})

export const putKV1PreviewAppSettingsJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    enableComments: v.optional(
      v.pipe(v.string(), v.description('The **Enable comments** setting.')),
    ),
    titleField: v.optional(
      v.pipe(PreviewAppSettingsPutTitleFieldSchema, v.description('The record title.')),
    ),
    icon: v.optional(
      v.pipe(
        v.union([
          PreviewAppSettingsPutIconPresetFormSchema,
          PreviewAppSettingsPutIconFileFormSchema,
        ]),
        v.description('An object containing information of the App icon.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description(
          'The App description. The maximum character limit is 10,000. HTML tags can be used.',
        ),
      ),
    ),
    enableThumbnails: v.optional(
      v.pipe(v.string(), v.description('The **Show thumbnails** setting.')),
    ),
    enableDuplicateRecord: v.optional(
      v.pipe(
        v.string(),
        v.description('The **Enable the feature to "duplicate record"** setting.'),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
    enableInlineRecordEditing: v.optional(
      v.pipe(v.string(), v.description('The **Enable inline record editing** setting.')),
    ),
    enableBulkDeletion: v.optional(
      v.pipe(v.string(), v.description('The **Enable bulk deletion of records** setting.')),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The App name. The maximum character limit is 64.'),
      ),
    ),
    theme: v.optional(
      v.pipe(
        v.picklist([
          'WHITE',
          'CLIPBOARD',
          'BINDER',
          'PENCIL',
          'CLIPS',
          'RED',
          'GREEN',
          'BLUE',
          'YELLOW',
          'BLACK',
        ]),
        v.description(
          'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
        ),
      ),
    ),
    numberPrecision: v.optional(
      v.pipe(
        PreviewAppSettingsPutNumberPrecisionSchema,
        v.description(
          'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
        ),
      ),
    ),
    firstMonthOfFiscalYear: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKV1PreviewAppStatusJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      enable: v.boolean(),
      actions: v.nullable(v.array(PreviewAppStatusGetActionFormSchema)),
      states: v.nullable(v.record(v.string(), PreviewAppStatusGetStateFormSchema)),
      revision: v.string(),
    }),
  ),
})

export const putKV1PreviewAppStatusJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    enable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
        ),
      ),
    ),
    actions: v.optional(
      v.pipe(
        v.array(PreviewAppStatusPutActionFormSchema),
        v.description('An array containing data of the Actions.'),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
        ),
      ),
    ),
    states: v.optional(
      v.pipe(
        v.record(v.string(), PreviewAppStatusPutStateFormSchema),
        v.description(
          'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const getKV1PreviewAppViewsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({
      views: v.record(
        v.string(),
        v.union([
          PreviewAppViewsGetBuiltinListViewOutputFormSchema,
          PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
          PreviewAppViewsGetListViewOutputFormSchema,
          PreviewAppViewsGetCalendarViewOutputFormSchema,
          PreviewAppViewsGetCustomViewOutputFormSchema,
        ]),
      ),
      revision: v.string(),
    }),
  ),
})

export const putKV1PreviewAppViewsJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    views: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.union([
            PreviewAppViewsPutListViewFormSchema,
            PreviewAppViewsPutCalendarViewFormSchema,
            PreviewAppViewsPutCustomViewFormSchema,
          ]),
          v.description(
            'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
          ),
        ),
      ),
      v.description(
        'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({
    views: v.optional(v.record(v.string(), PreviewAppViewsPutResultSchema)),
    revision: v.string(),
  }),
})

export const getKV1PreviewFieldAclJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({ rights: v.array(PreviewFieldAclGetRightSchema), revision: v.string() }),
  ),
})

export const putKV1PreviewFieldAclJsonHandler = defineHandler({
  json: v.object({
    app: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The App ID.'),
      ),
    ),
    rights: v.pipe(
      v.array(PreviewFieldAclPutRightSchema),
      v.description('An array listing data of field permissions. List in order of priority.'),
    ),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKV1PreviewFormJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      properties: v.array(
        v.union([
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
          PreviewFormGetSubTableLayoutPropertiesSchema,
          PreviewFormGetSpacerPropertiesSchema,
        ]),
      ),
    }),
  ),
})

export const getKV1PreviewRecordAclJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.partial(
    v.object({ rights: v.array(PreviewRecordAclGetRightSchema), revision: v.string() }),
  ),
})

export const putKV1PreviewRecordAclJsonHandler = defineHandler({
  json: v.object({
    app: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The App ID.'),
      ),
    ),
    rights: v.pipe(
      v.array(PreviewRecordAclPutRightFormSchema),
      v.description('An array listing data of record permissions. List in order of priority.'),
    ),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const getKV1RecordJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({ record: v.record(v.string(), RecordObjectSchema) }),
})

export const putKV1RecordJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    updateKey: v.optional(
      v.pipe(
        RecordPutUpdateKeySchema,
        v.description(
          'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
        ),
      ),
    ),
    record: v.optional(
      v.pipe(
        v.record(v.string(), RecordWritableObjectSchema),
        v.description(
          'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
        ),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
        ),
      ),
    ),
  }),
  response: v.object({ revision: v.string() }),
})

export const postKV1RecordJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    record: v.pipe(
      v.record(v.string(), RecordWritableObjectSchema),
      v.description(
        "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
      ),
    ),
  }),
  response: v.object({ id: v.string(), revision: v.string() }),
})

export const getKV1RecordAclJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
  }),
  response: v.object({
    rights: v.array(RecordAclGetRightSchema),
    revision: v.optional(v.string()),
  }),
})

export const putKV1RecordAclJsonHandler = defineHandler({
  json: v.object({
    app: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The App ID.'),
      ),
    ),
    rights: v.pipe(
      v.array(RecordAclPutRightFormSchema),
      v.description('An array listing data of record permissions. List in order of priority.'),
    ),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const putKV1RecordAssigneesJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    assignees: v.pipe(
      v.array(v.string()),
      v.description(
        'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Record ID.'),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const postKV1RecordAsyncTokenJsonHandler = defineHandler({
  json: v.object({ app: v.string() }),
  response: v.partial(
    v.object({
      expiresIn: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      token: v.string(),
    }),
  ),
})

export const postKV1RecordCommentJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    record: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Record ID.'),
    ),
    comment: v.pipe(
      v.object({
        mentions: v.optional(
          v.pipe(
            v.array(RecordCommentPostMentionFormSchema),
            v.description('An array including information to mention other users.'),
          ),
        ),
        text: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
          v.description('The comment text.\nThe maximum length is 65,535 characters.'),
        ),
      }),
      v.description('An object including comment details.'),
    ),
  }),
  response: v.object({ id: v.string() }),
})

export const deleteKV1RecordCommentJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    record: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Record ID.'),
    ),
    comment: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Comment ID.'),
    ),
  }),
  response: v.object({}),
})

export const getKV1RecordCommentsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    record: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    order: v.optional(v.picklist(['ASC', 'DESC'])),
  }),
  response: v.object({
    newer: v.boolean(),
    comments: v.array(RecordCommentsGetCommentOutputFormSchema),
    older: v.boolean(),
  }),
})

export const putKV1RecordStatusJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    action: v.pipe(
      v.string(),
      v.description(
        'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The record ID.'),
    ),
    assignee: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
        ),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ revision: v.string() })),
})

export const getKV1RecordsJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    query: v.optional(v.string()),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    totalCount: v.optional(v.string()),
  }),
  response: v.object({
    records: v.array(v.record(v.string(), RecordObjectSchema)),
    totalCount: v.optional(v.nullable(v.string())),
  }),
})

export const putKV1RecordsJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    records: v.pipe(
      v.array(RecordsPutRecordFormSchema),
      v.description(
        'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
      ),
    ),
    upsert: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'A mode where adding and updating records can be processed at the same time.',
        ),
      ),
    ),
  }),
  response: v.object({
    records: v.union([
      v.array(RecordsPutRecordBeanSchema),
      v.array(RecordsPutUpsertRecordBeanSchema),
    ]),
  }),
})

export const postKV1RecordsJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    records: v.pipe(
      v.array(v.record(v.string(), RecordWritableObjectSchema)),
      v.description(
        'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
      ),
    ),
  }),
  response: v.object({ ids: v.array(v.string()), revisions: v.array(v.string()) }),
})

export const deleteKV1RecordsJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The app ID.'),
    ),
    ids: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
      ),
    ),
    revisions: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
        ),
      ),
    ),
  }),
  response: v.object({}),
})

export const getKV1RecordsAclEvaluateJsonHandler = defineHandler({
  query: v.object({
    app: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.partial(v.object({ rights: v.array(RecordsAclEvaluateGetRightSchema) })),
})

export const getKV1RecordsCursorJsonHandler = defineHandler({
  query: v.object({ id: v.string() }),
  response: v.object({
    next: v.boolean(),
    records: v.array(v.record(v.string(), RecordObjectSchema)),
  }),
})

export const postKV1RecordsCursorJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
        ),
      ),
    ),
    query: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
        ),
      ),
    ),
  }),
  response: v.object({ id: v.string(), totalCount: v.string() }),
})

export const deleteKV1RecordsCursorJsonHandler = defineHandler({
  json: v.object({ id: v.pipe(v.string(), v.description('The cursor ID.')) }),
  response: v.object({}),
})

export const putKV1RecordsStatusJsonHandler = defineHandler({
  json: v.object({
    app: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The App ID.'),
    ),
    records: v.pipe(
      v.array(RecordsStatusPutRecordsStatusPutFormRecordSchema),
      v.description(
        'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
      ),
    ),
  }),
  response: v.partial(
    v.object({ records: v.array(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema) }),
  ),
})

export const postKV1SearchJsonHandler = defineHandler({
  json: v.object({
    types: v.optional(
      v.pipe(
        v.array(
          v.picklist([
            'RECORD',
            'RECORD_COMMENT',
            'SPACE',
            'THREAD',
            'THREAD_COMMENT',
            'PEOPLE_COMMENT',
            'MESSAGE_COMMENT',
            'ATTACHMENT',
          ]),
        ),
        v.description(
          'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
        ),
      ),
    ),
    excludeScopes: v.optional(
      v.pipe(
        v.array(SearchPostScopeFormSchema),
        v.description(
          'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
        ),
      ),
    ),
    creators: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The log in names of the creators.\nThe maximum limit is 20 log in names.'),
      ),
    ),
    includeSynonyms: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
        ),
      ),
    ),
    query: v.pipe(
      v.array(SearchPostQueryFormSchema),
      v.description(
        'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
        ),
      ),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(SearchPostScopeFormSchema),
        v.description(
          'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
        ),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
      ),
    ),
    sort: v.optional(
      v.pipe(
        v.partial(
          v.object({
            by: v.pipe(
              v.picklist(['RELEVANCE', 'CREATED_AT']),
              v.description(
                'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
              ),
            ),
            order: v.pipe(
              v.picklist(['ASC', 'DESC']),
              v.description(
                'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
              ),
            ),
          }),
        ),
        v.description('The sort conditions.'),
      ),
    ),
    pageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({ hits: v.array(SearchPostHitSchema), nextPageToken: v.nullable(v.string()) }),
  ),
})

export const getKV1SpaceJsonHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      coverKey: v.string(),
      creator: v.partial(v.object({ code: v.string(), name: v.string() })),
      isGuest: v.boolean(),
      modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
      memberCount: v.string(),
      attachedApps: v.array(SpaceGetAttachedAppSchema),
      isPrivate: v.boolean(),
      body: v.nullable(v.string()),
      showAppList: v.nullable(v.boolean()),
      coverUrl: v.string(),
      coverType: v.picklist(['BLOB', 'PRESET']),
      fixedMember: v.boolean(),
      permissions: v.partial(v.object({ createApp: v.picklist(['EVERYONE', 'ADMIN']) })),
      name: v.string(),
      useMultiThread: v.boolean(),
      showMemberList: v.nullable(v.boolean()),
      showRelatedLinkList: v.nullable(v.boolean()),
      id: v.string(),
      showAnnouncement: v.nullable(v.boolean()),
      showThreadList: v.nullable(v.boolean()),
      defaultThread: v.string(),
    }),
  ),
})

export const putKV1SpaceJsonHandler = defineHandler({
  json: v.object({
    fixedMember: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
        ),
      ),
    ),
    permissions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            createApp: v.pipe(
              v.picklist(['EVERYONE', 'ADMIN']),
              v.description(
                'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
              ),
            ),
          }),
        ),
        v.description("An object containing information of the space's permission settings."),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('The new name of the Space.'),
      ),
    ),
    useMultiThread: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
        ),
      ),
    ),
    showMemberList: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
        ),
      ),
    ),
    showRelatedLinkList: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Space ID.'),
    ),
    isPrivate: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
        ),
      ),
    ),
    showAnnouncement: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
        ),
      ),
    ),
    showThreadList: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
        ),
      ),
    ),
    showAppList: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
        ),
      ),
    ),
  }),
  response: v.object({}),
})

export const deleteKV1SpaceJsonHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Space ID.'),
    ),
  }),
  response: v.object({}),
})

export const putKV1SpaceBodyJsonHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Space ID.'),
    ),
    body: v.pipe(
      v.string(),
      v.description(
        'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
      ),
    ),
  }),
  response: v.object({}),
})

export const getKV1SpaceMembersJsonHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.partial(
    v.object({
      members: v.array(
        v.union([
          SpaceMembersGetUserBeanSchema,
          SpaceMembersGetOrganizationBeanSchema,
          SpaceMembersGetGroupBeanSchema,
        ]),
      ),
    }),
  ),
})

export const putKV1SpaceMembersJsonHandler = defineHandler({
  json: v.object({
    members: v.optional(
      v.pipe(
        v.array(SpaceMembersPutMemberFormSchema),
        v.description(
          'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Space ID.'),
    ),
  }),
  response: v.object({}),
})

export const putKV1SpaceThreadJsonHandler = defineHandler({
  json: v.object({
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
      ),
    ),
    body: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
        ),
      ),
    ),
  }),
  response: v.object({}),
})

export const postKV1SpaceThreadJsonHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The new name of the Thread.\nMust be between 1 - 128 characters.'),
    ),
    space: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Space ID.'),
    ),
  }),
  response: v.partial(v.object({ id: v.string() })),
})

export const postKV1SpaceThreadCommentJsonHandler = defineHandler({
  json: v.object({
    comment: v.pipe(
      v.partial(
        v.object({
          mentions: v.pipe(
            v.array(SpaceThreadCommentPostMentionFormSchema),
            v.description('An array including mentions, that notify other Kintone users.'),
          ),
          files: v.pipe(
            v.array(SpaceThreadCommentPostFileFormSchema),
            v.description(
              'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
            ),
          ),
          text: v.pipe(
            v.string(),
            v.description(
              'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
            ),
          ),
        }),
      ),
      v.description('An object including comment details.'),
    ),
    thread: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Thread ID.'),
    ),
    space: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Space ID.'),
    ),
  }),
  response: v.partial(v.object({ id: v.string() })),
})

export const getKV1SpacesStatisticsJsonHandler = defineHandler({
  query: v.partial(v.object({ offset: v.string(), limit: v.string() })),
  response: v.partial(v.object({ spaces: v.array(SpacesStatisticsGetSpaceFormSchema) })),
})

export const postKV1TemplateSpaceJsonHandler = defineHandler({
  json: v.object({
    fixedMember: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
        ),
      ),
    ),
    isGuest: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
        ),
      ),
    ),
    members: v.optional(
      v.pipe(
        v.array(TemplateSpacePostMemberFormSchema),
        v.description(
          'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
        ),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The new name of the Space.'),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
      ),
    ),
    isPrivate: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ id: v.string() })),
})
