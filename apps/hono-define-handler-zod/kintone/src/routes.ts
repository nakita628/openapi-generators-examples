import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AppAclGetRightSchema = z.object({
  recordImportable: z.boolean().exactOptional(),
  appEditable: z.boolean().exactOptional(),
  recordExportable: z.boolean().exactOptional(),
  recordAddable: z.boolean().exactOptional(),
  recordViewable: z.boolean().exactOptional(),
  recordEditable: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  recordDeletable: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().nullable().exactOptional(),
      type: z.enum(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR']).exactOptional(),
    })
    .exactOptional(),
})

export type AppAclGetRight = z.infer<typeof AppAclGetRightSchema>

export const AppAclPutRightSchema = z.object({
  recordImportable: z
    .boolean()
    .meta({
      description:
        'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
    })
    .exactOptional(),
  appEditable: z
    .boolean()
    .meta({
      description:
        "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
    })
    .exactOptional(),
  recordExportable: z
    .boolean()
    .meta({
      description:
        'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordAddable: z
    .boolean()
    .meta({
      description:
        'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordViewable: z
    .boolean()
    .meta({
      description:
        'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordEditable: z
    .boolean()
    .meta({
      description:
        'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordDeletable: z
    .boolean()
    .meta({
      description:
        'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR'])
        .meta({
          description:
            'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
        }),
    })
    .meta({ description: 'An object containing data of the entity the permission is granted to.' }),
})

export type AppAclPutRight = z.infer<typeof AppAclPutRightSchema>

export const AppActionsGetUrlMappingSchema = z.object({
  destField: z.string().exactOptional(),
  srcType: z.literal('RECORD_URL').exactOptional(),
})

export type AppActionsGetUrlMapping = z.infer<typeof AppActionsGetUrlMappingSchema>

export const AppActionsGetFieldMappingSchema = z.object({
  destField: z.string().exactOptional(),
  srcType: z.literal('FIELD').exactOptional(),
  srcField: z.string().exactOptional(),
})

export type AppActionsGetFieldMapping = z.infer<typeof AppActionsGetFieldMappingSchema>

export const AppActionsGetEntitySchema = z.object({
  code: z.string().exactOptional(),
  type: z.enum(['USER', 'GROUP', 'ORGANIZATION']).exactOptional(),
})

export type AppActionsGetEntity = z.infer<typeof AppActionsGetEntitySchema>

export const AppActionsGetActionSchema = z.object({
  mappings: z
    .array(z.union([AppActionsGetUrlMappingSchema, AppActionsGetFieldMappingSchema]))
    .exactOptional(),
  entities: z.array(AppActionsGetEntitySchema).exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  filterCond: z.string().exactOptional(),
  destApp: z
    .object({
      app: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      code: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type AppActionsGetAction = z.infer<typeof AppActionsGetActionSchema>

export const AppCustomizeGetFileContentFormSchema = z.object({
  file: z.object({
    size: z.string().exactOptional(),
    name: z.string().exactOptional(),
    fileKey: z.string(),
    contentType: z.string().exactOptional(),
  }),
  type: z.enum(['URL', 'FILE']),
})

export type AppCustomizeGetFileContentForm = z.infer<typeof AppCustomizeGetFileContentFormSchema>

export const AppCustomizeGetUrlContentFormSchema = z.object({
  type: z.enum(['URL', 'FILE']),
  url: z.string(),
})

export type AppCustomizeGetUrlContentForm = z.infer<typeof AppCustomizeGetUrlContentFormSchema>

export const AppFormFieldsGetCalcFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  unit: z.string().max(128).exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  format: z
    .enum(['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'])
    .exactOptional(),
  unitPosition: z.enum(['BEFORE', 'AFTER']).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetCalcFieldForm = z.infer<typeof AppFormFieldsGetCalcFieldFormSchema>

export const AppFormFieldsGetCategoryFieldFormSchema = z.object({
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  enabled: z.boolean().exactOptional(),
})

export type AppFormFieldsGetCategoryFieldForm = z.infer<
  typeof AppFormFieldsGetCategoryFieldFormSchema
>

export const AppFormFieldsGetDateFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  unique: z.boolean().exactOptional(),
  defaultNowValue: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetDateFieldForm = z.infer<typeof AppFormFieldsGetDateFieldFormSchema>

export const AppFormFieldsGetDatetimeFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  unique: z.boolean().exactOptional(),
  defaultNowValue: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetDatetimeFieldForm = z.infer<
  typeof AppFormFieldsGetDatetimeFieldFormSchema
>

export const AppFormFieldsGetDecimalFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  maxValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  defaultValue: z.string().max(1000).exactOptional(),
  unitPosition: z.enum(['BEFORE', 'AFTER']).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
  minValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unit: z.string().max(128).exactOptional(),
  unique: z.boolean().exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  digit: z.boolean().exactOptional(),
})

export type AppFormFieldsGetDecimalFieldForm = z.infer<
  typeof AppFormFieldsGetDecimalFieldFormSchema
>

export const AppFormFieldsGetEditorFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetEditorFieldForm = z.infer<typeof AppFormFieldsGetEditorFieldFormSchema>

export const AppFormFieldsGetEntityFormSchema = z.object({
  code: z.string(),
  type: z.enum(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']),
})

export type AppFormFieldsGetEntityForm = z.infer<typeof AppFormFieldsGetEntityFormSchema>

export const AppFormFieldsGetFieldMappingFormSchema = z.object({
  relatedField: z.string().exactOptional(),
  field: z.string().exactOptional(),
})

export type AppFormFieldsGetFieldMappingForm = z.infer<
  typeof AppFormFieldsGetFieldMappingFormSchema
>

export const AppFormFieldsGetFileFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  thumbnailSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetFileFieldForm = z.infer<typeof AppFormFieldsGetFileFieldFormSchema>

export const AppFormFieldsGetGroupFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  openGroup: z.boolean().exactOptional(),
})

export type AppFormFieldsGetGroupFieldForm = z.infer<typeof AppFormFieldsGetGroupFieldFormSchema>

export const AppFormFieldsGetGroupSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  entities: z.array(AppFormFieldsGetEntityFormSchema).exactOptional(),
  defaultValue: z.array(AppFormFieldsGetEntityFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetGroupSelectFieldForm = z.infer<
  typeof AppFormFieldsGetGroupSelectFieldFormSchema
>

export const AppFormFieldsGetLinkFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  protocol: z.enum(['WEB', 'CALL', 'MAIL']).exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetLinkFieldForm = z.infer<typeof AppFormFieldsGetLinkFieldFormSchema>

export const AppFormFieldsGetLookupFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  lookup: z
    .object({
      lookupPickerFields: z.array(z.string()).exactOptional(),
      relatedKeyField: z.string().exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          code: z.string().exactOptional(),
        })
        .exactOptional(),
      fieldMappings: z.array(AppFormFieldsGetFieldMappingFormSchema).exactOptional(),
      sort: z.string().exactOptional(),
      filterCond: z.string().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetLookupFieldForm = z.infer<typeof AppFormFieldsGetLookupFieldFormSchema>

export const AppFormFieldsGetModifiedAtFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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

export type AppFormFieldsGetModifiedAtFieldForm = z.infer<
  typeof AppFormFieldsGetModifiedAtFieldFormSchema
>

export const AppFormFieldsGetModifierFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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

export type AppFormFieldsGetModifierFieldForm = z.infer<
  typeof AppFormFieldsGetModifierFieldFormSchema
>

export const AppFormFieldsGetOptionFormSchema = z.object({
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  label: z.string().min(1).max(128).exactOptional(),
})

export type AppFormFieldsGetOptionForm = z.infer<typeof AppFormFieldsGetOptionFormSchema>

export const AppFormFieldsGetMultipleCheckFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.array(z.string()).exactOptional(),
  options: z.record(z.string(), AppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  align: z.enum(['HORIZONTAL', 'VERTICAL']).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetMultipleCheckFieldForm = z.infer<
  typeof AppFormFieldsGetMultipleCheckFieldFormSchema
>

export const AppFormFieldsGetMultipleLineTextFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetMultipleLineTextFieldForm = z.infer<
  typeof AppFormFieldsGetMultipleLineTextFieldFormSchema
>

export const AppFormFieldsGetMultipleSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.array(z.string()).exactOptional(),
  options: z.record(z.string(), AppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetMultipleSelectFieldForm = z.infer<
  typeof AppFormFieldsGetMultipleSelectFieldFormSchema
>

export const AppFormFieldsGetOrganizationSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  entities: z.array(AppFormFieldsGetEntityFormSchema).exactOptional(),
  defaultValue: z.array(AppFormFieldsGetEntityFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetOrganizationSelectFieldForm = z.infer<
  typeof AppFormFieldsGetOrganizationSelectFieldFormSchema
>

export const AppFormFieldsGetRecordIdFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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

export type AppFormFieldsGetRecordIdFieldForm = z.infer<
  typeof AppFormFieldsGetRecordIdFieldFormSchema
>

export const AppFormFieldsGetReferenceTableFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  referenceTable: z
    .object({
      condition: z
        .object({ relatedField: z.string().exactOptional(), field: z.string().exactOptional() })
        .exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          code: z.string().exactOptional(),
        })
        .exactOptional(),
      sort: z.string().exactOptional(),
      filterCond: z.string().exactOptional(),
      displayFields: z.array(z.string()).exactOptional(),
    })
    .nullable()
    .exactOptional(),
})

export type AppFormFieldsGetReferenceTableFieldForm = z.infer<
  typeof AppFormFieldsGetReferenceTableFieldFormSchema
>

export const AppFormFieldsGetSingleCheckFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().min(1).max(128).exactOptional(),
  options: z.record(z.string(), AppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  align: z.enum(['HORIZONTAL', 'VERTICAL']).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetSingleCheckFieldForm = z.infer<
  typeof AppFormFieldsGetSingleCheckFieldFormSchema
>

export const AppFormFieldsGetSingleLineTextFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetSingleLineTextFieldForm = z.infer<
  typeof AppFormFieldsGetSingleLineTextFieldFormSchema
>

export const AppFormFieldsGetSingleSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().max(128).exactOptional(),
  options: z.record(z.string(), AppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetSingleSelectFieldForm = z.infer<
  typeof AppFormFieldsGetSingleSelectFieldFormSchema
>

export const AppFormFieldsGetStatusAssigneeFieldFormSchema = z.object({
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  enabled: z.boolean().exactOptional(),
})

export type AppFormFieldsGetStatusAssigneeFieldForm = z.infer<
  typeof AppFormFieldsGetStatusAssigneeFieldFormSchema
>

export const AppFormFieldsGetStatusFieldFormSchema = z.object({
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  enabled: z.boolean().exactOptional(),
})

export type AppFormFieldsGetStatusFieldForm = z.infer<typeof AppFormFieldsGetStatusFieldFormSchema>

export const AppFormFieldsGetTimeFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  defaultNowValue: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetTimeFieldForm = z.infer<typeof AppFormFieldsGetTimeFieldFormSchema>

export const AppFormFieldsGetUserSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  entities: z.array(AppFormFieldsGetEntityFormSchema).exactOptional(),
  defaultValue: z.array(AppFormFieldsGetEntityFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetUserSelectFieldForm = z.infer<
  typeof AppFormFieldsGetUserSelectFieldFormSchema
>

type AppFormFieldsGetTableFormType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: {
    [key: string]:
      | z.infer<typeof AppFormFieldsGetCalcFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetCategoryFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetDateFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetDatetimeFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetDecimalFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetEditorFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetFileFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetGroupFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetGroupSelectFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetLinkFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetLookupFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetModifiedAtFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetModifierFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetMultipleCheckFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetMultipleLineTextFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetMultipleSelectFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetOrganizationSelectFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetRecordIdFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetReferenceTableFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetSingleCheckFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetSingleLineTextFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetSingleSelectFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetStatusAssigneeFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetStatusFieldFormSchema>
      | AppFormFieldsGetTableFormType
      | z.infer<typeof AppFormFieldsGetTimeFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetUserSelectFieldFormSchema>
  }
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

export const AppFormFieldsGetTableFormSchema: z.ZodType<AppFormFieldsGetTableFormType> = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  fields: z
    .record(
      z.string(),
      z.union([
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
        z.lazy(() => AppFormFieldsGetTableFormSchema),
        AppFormFieldsGetTimeFieldFormSchema,
        AppFormFieldsGetUserSelectFieldFormSchema,
      ]),
    )
    .exactOptional(),
  type: z.enum([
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

export type AppFormFieldsGetTableForm = z.infer<typeof AppFormFieldsGetTableFormSchema>

export const AppFormLayoutGetCalcFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetCalcField = z.infer<typeof AppFormLayoutGetCalcFieldSchema>

export const AppFormLayoutGetCreatedAtFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetCreatedAtField = z.infer<typeof AppFormLayoutGetCreatedAtFieldSchema>

export const AppFormLayoutGetCreatorFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetCreatorField = z.infer<typeof AppFormLayoutGetCreatorFieldSchema>

export const AppFormLayoutGetDateFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetDateField = z.infer<typeof AppFormLayoutGetDateFieldSchema>

export const AppFormLayoutGetDatetimeFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetDatetimeField = z.infer<typeof AppFormLayoutGetDatetimeFieldSchema>

export const AppFormLayoutGetDecimalFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetDecimalField = z.infer<typeof AppFormLayoutGetDecimalFieldSchema>

export const AppFormLayoutGetEditorFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      innerHeight: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetEditorField = z.infer<typeof AppFormLayoutGetEditorFieldSchema>

export const AppFormLayoutGetFileFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetFileField = z.infer<typeof AppFormLayoutGetFileFieldSchema>

export const AppFormLayoutGetLabelFieldSchema = z.object({
  elementId: z.string().max(64).exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetLabelField = z.infer<typeof AppFormLayoutGetLabelFieldSchema>

export const AppFormLayoutGetSingleLineTextFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetSingleLineTextField = z.infer<
  typeof AppFormLayoutGetSingleLineTextFieldSchema
>

export const AppFormLayoutGetMultipleLineTextFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      innerHeight: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetMultipleLineTextField = z.infer<
  typeof AppFormLayoutGetMultipleLineTextFieldSchema
>

export const AppFormLayoutGetMultipleCheckFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetMultipleCheckField = z.infer<
  typeof AppFormLayoutGetMultipleCheckFieldSchema
>

export const AppFormLayoutGetSingleCheckFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetSingleCheckField = z.infer<
  typeof AppFormLayoutGetSingleCheckFieldSchema
>

export const AppFormLayoutGetSingleSelectFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetSingleSelectField = z.infer<
  typeof AppFormLayoutGetSingleSelectFieldSchema
>

export const AppFormLayoutGetMultipleSelectFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetMultipleSelectField = z.infer<
  typeof AppFormLayoutGetMultipleSelectFieldSchema
>

export const AppFormLayoutGetTimeFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetTimeField = z.infer<typeof AppFormLayoutGetTimeFieldSchema>

export const AppFormLayoutGetUserSelectFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetUserSelectField = z.infer<typeof AppFormLayoutGetUserSelectFieldSchema>

export const AppFormLayoutGetLinkFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetLinkField = z.infer<typeof AppFormLayoutGetLinkFieldSchema>

export const AppFormLayoutGetLookupFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetLookupField = z.infer<typeof AppFormLayoutGetLookupFieldSchema>

export const AppFormLayoutGetReferenceTableFieldSchema = z.object({
  code: z.string().max(128),
  type: z.enum([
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

export type AppFormLayoutGetReferenceTableField = z.infer<
  typeof AppFormLayoutGetReferenceTableFieldSchema
>

export const AppFormLayoutGetSpacerFieldSchema = z.object({
  elementId: z.string().max(64).exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      height: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetSpacerField = z.infer<typeof AppFormLayoutGetSpacerFieldSchema>

export const AppFormLayoutGetHrFieldSchema = z.object({
  elementId: z.string().max(64).exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetHrField = z.infer<typeof AppFormLayoutGetHrFieldSchema>

export const AppFormLayoutGetRecordIdFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetRecordIdField = z.infer<typeof AppFormLayoutGetRecordIdFieldSchema>

export const AppFormLayoutGetModifierFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetModifierField = z.infer<typeof AppFormLayoutGetModifierFieldSchema>

export const AppFormLayoutGetModifiedAtFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type AppFormLayoutGetModifiedAtField = z.infer<typeof AppFormLayoutGetModifiedAtFieldSchema>

export const AppFormLayoutGetRowSchema = z.object({
  fields: z.array(
    z.union([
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
  type: z.enum(['ROW', 'SUBTABLE', 'GROUP']),
})

export type AppFormLayoutGetRow = z.infer<typeof AppFormLayoutGetRowSchema>

export const AppFormLayoutGetGroupRowSchema = z.object({
  layout: z.array(AppFormLayoutGetRowSchema).exactOptional(),
  code: z.string().max(128),
  type: z.enum(['ROW', 'SUBTABLE', 'GROUP']),
})

export type AppFormLayoutGetGroupRow = z.infer<typeof AppFormLayoutGetGroupRowSchema>

export const AppFormLayoutGetSubtableRowSchema = z.object({
  code: z.string().max(128),
  fields: z.array(
    z.union([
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
  type: z.enum(['ROW', 'SUBTABLE', 'GROUP']),
})

export type AppFormLayoutGetSubtableRow = z.infer<typeof AppFormLayoutGetSubtableRowSchema>

export const AppNotificationsGeneralGetNotificationSchema = z.object({
  recordEdited: z.boolean().exactOptional(),
  recordAdded: z.boolean().exactOptional(),
  statusChanged: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
  fileImported: z.boolean().exactOptional(),
  commentAdded: z.boolean().exactOptional(),
})

export type AppNotificationsGeneralGetNotification = z.infer<
  typeof AppNotificationsGeneralGetNotificationSchema
>

export const AppNotificationsPerRecordGetTargetSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type AppNotificationsPerRecordGetTarget = z.infer<
  typeof AppNotificationsPerRecordGetTargetSchema
>

export const AppNotificationsPerRecordGetNotificationSchema = z.object({
  filterCond: z.string().exactOptional(),
  title: z.string().exactOptional(),
  targets: z.array(AppNotificationsPerRecordGetTargetSchema).exactOptional(),
})

export type AppNotificationsPerRecordGetNotification = z.infer<
  typeof AppNotificationsPerRecordGetNotificationSchema
>

export const AppNotificationsReminderGetTimingRelativeSchema = z.object({
  hoursLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  code: z.string().exactOptional(),
  daysLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AppNotificationsReminderGetTimingRelative = z.infer<
  typeof AppNotificationsReminderGetTimingRelativeSchema
>

export const AppNotificationsReminderGetTimingAbsoluteSchema = z.object({
  code: z.string().exactOptional(),
  time: z.string().exactOptional(),
  daysLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AppNotificationsReminderGetTimingAbsolute = z.infer<
  typeof AppNotificationsReminderGetTimingAbsoluteSchema
>

export const AppNotificationsReminderGetTargetSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type AppNotificationsReminderGetTarget = z.infer<
  typeof AppNotificationsReminderGetTargetSchema
>

export const AppNotificationsReminderGetNotificationSchema = z.object({
  timing: z
    .union([
      AppNotificationsReminderGetTimingRelativeSchema,
      AppNotificationsReminderGetTimingAbsoluteSchema,
    ])
    .exactOptional(),
  filterCond: z.string().exactOptional(),
  title: z.string().exactOptional(),
  targets: z.array(AppNotificationsReminderGetTargetSchema).exactOptional(),
})

export type AppNotificationsReminderGetNotification = z.infer<
  typeof AppNotificationsReminderGetNotificationSchema
>

export const AppPluginsGetPluginFormSchema = z.object({
  name: z.string().exactOptional(),
  id: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type AppPluginsGetPluginForm = z.infer<typeof AppPluginsGetPluginFormSchema>

export const AppReportsGetFieldAggregationSchema = z.object({
  code: z.string().exactOptional(),
  type: z.enum(['SUM', 'AVERAGE', 'MAX', 'MIN']).exactOptional(),
})

export type AppReportsGetFieldAggregation = z.infer<typeof AppReportsGetFieldAggregationSchema>

export const AppReportsGetGroupSchema = z.object({ code: z.string().exactOptional() })

export type AppReportsGetGroup = z.infer<typeof AppReportsGetGroupSchema>

export const AppReportsGetGroupDateSchema = z.object({
  code: z.string().exactOptional(),
  per: z.enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY']).exactOptional(),
})

export type AppReportsGetGroupDate = z.infer<typeof AppReportsGetGroupDateSchema>

export const AppReportsGetGroupDateTimeSchema = z.object({
  code: z.string().exactOptional(),
  per: z.enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE']).exactOptional(),
})

export type AppReportsGetGroupDateTime = z.infer<typeof AppReportsGetGroupDateTimeSchema>

export const AppReportsGetGroupTimeSchema = z.object({
  code: z.string().exactOptional(),
  per: z.enum(['HOUR', 'MINUTE']).exactOptional(),
})

export type AppReportsGetGroupTime = z.infer<typeof AppReportsGetGroupTimeSchema>

export const AppReportsGetPeriodDaySchema = z.object({
  time: z.string().exactOptional(),
  every: z.literal('DAY').exactOptional(),
})

export type AppReportsGetPeriodDay = z.infer<typeof AppReportsGetPeriodDaySchema>

export const AppReportsGetPeriodHourSchema = z.object({
  every: z.literal('HOUR').exactOptional(),
  minute: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AppReportsGetPeriodHour = z.infer<typeof AppReportsGetPeriodHourSchema>

export const AppReportsGetPeriodMonthSchema = z.object({
  dayOfMonth: z.string().exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('MONTH').exactOptional(),
})

export type AppReportsGetPeriodMonth = z.infer<typeof AppReportsGetPeriodMonthSchema>

export const AppReportsGetPeriodQuarterSchema = z.object({
  dayOfMonth: z.string().exactOptional(),
  pattern: z.enum(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC']).exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('QUARTER').exactOptional(),
})

export type AppReportsGetPeriodQuarter = z.infer<typeof AppReportsGetPeriodQuarterSchema>

export const AppReportsGetPeriodWeekSchema = z.object({
  dayOfWeek: z
    .enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'])
    .exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('WEEK').exactOptional(),
})

export type AppReportsGetPeriodWeek = z.infer<typeof AppReportsGetPeriodWeekSchema>

export const AppReportsGetPeriodYearSchema = z.object({
  month: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dayOfMonth: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('YEAR').exactOptional(),
})

export type AppReportsGetPeriodYear = z.infer<typeof AppReportsGetPeriodYearSchema>

export const AppReportsGetRecordAggregationSchema = z.object({
  type: z.literal('COUNT').exactOptional(),
})

export type AppReportsGetRecordAggregation = z.infer<typeof AppReportsGetRecordAggregationSchema>

export const AppReportsGetSortSchema = z.object({
  by: z.enum(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3']).exactOptional(),
  order: z.enum(['ASC', 'DESC']).exactOptional(),
})

export type AppReportsGetSort = z.infer<typeof AppReportsGetSortSchema>

export const AppReportsGetReportSchema = z.object({
  periodicReport: z
    .object({
      period: z
        .union([
          AppReportsGetPeriodYearSchema,
          AppReportsGetPeriodQuarterSchema,
          AppReportsGetPeriodMonthSchema,
          AppReportsGetPeriodWeekSchema,
          AppReportsGetPeriodDaySchema,
          AppReportsGetPeriodHourSchema,
        ])
        .exactOptional(),
      active: z.boolean().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  chartType: z
    .enum(['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'])
    .exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  groups: z
    .array(
      z.union([
        AppReportsGetGroupSchema,
        AppReportsGetGroupDateTimeSchema,
        AppReportsGetGroupDateSchema,
        AppReportsGetGroupTimeSchema,
      ]),
    )
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  filterCond: z.string().exactOptional(),
  aggregations: z
    .array(z.union([AppReportsGetRecordAggregationSchema, AppReportsGetFieldAggregationSchema]))
    .exactOptional(),
  sorts: z.array(AppReportsGetSortSchema).exactOptional(),
})

export type AppReportsGetReport = z.infer<typeof AppReportsGetReportSchema>

export const AppReportsGetReportWithChartModeSchema = z.object({
  periodicReport: z
    .object({
      period: z
        .union([
          AppReportsGetPeriodYearSchema,
          AppReportsGetPeriodQuarterSchema,
          AppReportsGetPeriodMonthSchema,
          AppReportsGetPeriodWeekSchema,
          AppReportsGetPeriodDaySchema,
          AppReportsGetPeriodHourSchema,
        ])
        .exactOptional(),
      active: z.boolean().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  chartType: z
    .enum(['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'])
    .exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  groups: z
    .array(
      z.union([
        AppReportsGetGroupSchema,
        AppReportsGetGroupDateTimeSchema,
        AppReportsGetGroupDateSchema,
        AppReportsGetGroupTimeSchema,
      ]),
    )
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  chartMode: z.enum(['NORMAL', 'STACKED', 'PERCENTAGE']).exactOptional(),
  filterCond: z.string().exactOptional(),
  aggregations: z
    .array(z.union([AppReportsGetRecordAggregationSchema, AppReportsGetFieldAggregationSchema]))
    .exactOptional(),
  sorts: z.array(AppReportsGetSortSchema).exactOptional(),
})

export type AppReportsGetReportWithChartMode = z.infer<
  typeof AppReportsGetReportWithChartModeSchema
>

export const AppSettingsGetIconFileFormSchema = z.object({
  file: z.object({
    size: z.string().exactOptional(),
    name: z.string().exactOptional(),
    fileKey: z.string(),
    contentType: z.string().exactOptional(),
  }),
  type: z.enum(['FILE', 'PRESET']),
})

export type AppSettingsGetIconFileForm = z.infer<typeof AppSettingsGetIconFileFormSchema>

export const AppSettingsGetIconPresetFormSchema = z.object({
  type: z.enum(['FILE', 'PRESET']),
  key: z.enum([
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

export type AppSettingsGetIconPresetForm = z.infer<typeof AppSettingsGetIconPresetFormSchema>

export const AppSettingsGetNumberPrecisionSchema = z.object({
  roundingMode: z.enum(['HALF_EVEN', 'UP', 'DOWN']).exactOptional(),
  decimalPlaces: z.string().exactOptional(),
  digits: z.string().exactOptional(),
})

export type AppSettingsGetNumberPrecision = z.infer<typeof AppSettingsGetNumberPrecisionSchema>

export const AppSettingsGetTitleFieldSchema = z.object({
  code: z.string().exactOptional(),
  selectionMode: z.enum(['AUTO', 'MANUAL']),
})

export type AppSettingsGetTitleField = z.infer<typeof AppSettingsGetTitleFieldSchema>

export const AppsGetAppWithSpaceIdFormSchema = z.object({
  threadId: z.string().nullable().exactOptional(),
  spaceId: z.string().nullable().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  creator: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  code: z.string().exactOptional(),
  modifiedAt: z.iso.datetime({ offset: true }).exactOptional(),
  appId: z.string().exactOptional(),
  modifier: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
})

export type AppsGetAppWithSpaceIdForm = z.infer<typeof AppsGetAppWithSpaceIdFormSchema>

export const AppsStatisticsGetAppFormSchema = z.object({
  fieldCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  creator: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  customized: z.boolean().exactOptional(),
  modifiedAt: z.iso.datetime({ offset: true }).exactOptional(),
  recordCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  modifier: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  apiTokenCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  space: z
    .object({
      name: z.string().exactOptional(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  recordUpdatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  webhookCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dailyRequestCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  appGroup: z.string().exactOptional(),
  storageUsage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  status: z.enum(['NOT_ACTIVATED', 'ACTIVATED', 'CHANGED']).exactOptional(),
})

export type AppsStatisticsGetAppForm = z.infer<typeof AppsStatisticsGetAppFormSchema>

export const AppStatusGetExecutableUserEntityFormSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type AppStatusGetExecutableUserEntityForm = z.infer<
  typeof AppStatusGetExecutableUserEntityFormSchema
>

export const AppStatusGetActionFormSchema = z.object({
  name: z.string().exactOptional(),
  executableUser: z
    .object({ entities: z.array(AppStatusGetExecutableUserEntityFormSchema).exactOptional() })
    .exactOptional(),
  from: z.string().exactOptional(),
  to: z.string().exactOptional(),
  filterCond: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type AppStatusGetActionForm = z.infer<typeof AppStatusGetActionFormSchema>

export const AppStatusGetAssigneeEntityFormSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().nullable().exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY', 'CREATOR', 'CUSTOM_FIELD'])
        .exactOptional(),
    })
    .exactOptional(),
})

export type AppStatusGetAssigneeEntityForm = z.infer<typeof AppStatusGetAssigneeEntityFormSchema>

export const AppStatusGetStateFormSchema = z.object({
  instructions: z.string().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  assignee: z
    .object({
      entities: z.array(AppStatusGetAssigneeEntityFormSchema).exactOptional(),
      type: z.enum(['ONE', 'ALL', 'ANY']).exactOptional(),
    })
    .exactOptional(),
})

export type AppStatusGetStateForm = z.infer<typeof AppStatusGetStateFormSchema>

export const AppViewsGetBuiltinCalendarViewOutputFormSchema = z.object({
  date: z.string().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  title: z.string().exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type AppViewsGetBuiltinCalendarViewOutputForm = z.infer<
  typeof AppViewsGetBuiltinCalendarViewOutputFormSchema
>

export const AppViewsGetBuiltinListViewOutputFormSchema = z.object({
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  fields: z.array(z.string()).exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type AppViewsGetBuiltinListViewOutputForm = z.infer<
  typeof AppViewsGetBuiltinListViewOutputFormSchema
>

export const AppViewsGetCalendarViewOutputFormSchema = z.object({
  date: z.string().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  title: z.string().exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
})

export type AppViewsGetCalendarViewOutputForm = z.infer<
  typeof AppViewsGetCalendarViewOutputFormSchema
>

export const AppViewsGetCustomViewOutputFormSchema = z.object({
  pager: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  html: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
  device: z.enum(['DESKTOP', 'ANY']).exactOptional(),
})

export type AppViewsGetCustomViewOutputForm = z.infer<typeof AppViewsGetCustomViewOutputFormSchema>

export const AppViewsGetListViewOutputFormSchema = z.object({
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  fields: z.array(z.string()).exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
})

export type AppViewsGetListViewOutputForm = z.infer<typeof AppViewsGetListViewOutputFormSchema>

export const BulkRequestPostRecordAssigneesPutFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  assignees: z.array(z.string()),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type BulkRequestPostRecordAssigneesPutForm = z.infer<
  typeof BulkRequestPostRecordAssigneesPutFormSchema
>

export const BulkRequestPostRecordAssigneesPutOutputFormSchema = z.object({
  revision: z.string().exactOptional(),
})

export type BulkRequestPostRecordAssigneesPutOutputForm = z.infer<
  typeof BulkRequestPostRecordAssigneesPutOutputFormSchema
>

export const BulkRequestPostRecordBeanSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z.string().exactOptional(),
})

export type BulkRequestPostRecordBean = z.infer<typeof BulkRequestPostRecordBeanSchema>

export const BulkRequestPostUpdateKeySchema = z.object({
  field: z.string(),
  value: z.string().max(64),
})

export type BulkRequestPostUpdateKey = z.infer<typeof BulkRequestPostUpdateKeySchema>

export const SingleFileSimpleValueSchema = z.object({
  size: z.string().exactOptional(),
  name: z.string().exactOptional(),
  fileKey: z.string(),
  contentType: z.string().exactOptional(),
})

export type SingleFileSimpleValue = z.infer<typeof SingleFileSimpleValueSchema>

export const GroupEntitySimpleValueSchema = z.object({
  code: z.string(),
  name: z.string().exactOptional(),
})

export type GroupEntitySimpleValue = z.infer<typeof GroupEntitySimpleValueSchema>

export const OrganizationEntitySimpleValueSchema = z.object({
  code: z.string(),
  name: z.string().exactOptional(),
})

export type OrganizationEntitySimpleValue = z.infer<typeof OrganizationEntitySimpleValueSchema>

export const UserEntitySimpleValueSchema = z.object({
  code: z.string(),
  name: z.string().exactOptional(),
})

export type UserEntitySimpleValue = z.infer<typeof UserEntitySimpleValueSchema>

type RecordWritableObjectType =
  | { type?: 'CHECK_BOX'; value: string[] }
  | { type?: 'DATE'; value?: string | null }
  | { type?: 'DATETIME'; value?: string | null }
  | { type?: 'NUMBER'; value?: string }
  | { type?: 'RICH_TEXT'; value?: string }
  | { type?: 'FILE'; value: z.infer<typeof SingleFileSimpleValueSchema>[] }
  | { type?: 'GROUP_SELECT'; value: z.infer<typeof GroupEntitySimpleValueSchema>[] }
  | { type?: 'LINK'; value?: string }
  | { type?: 'MULTI_LINE_TEXT'; value?: string }
  | { type?: 'MULTI_SELECT'; value: string[] }
  | { type?: 'ORGANIZATION_SELECT'; value: z.infer<typeof OrganizationEntitySimpleValueSchema>[] }
  | { type?: 'RADIO_BUTTON'; value?: string }
  | { type?: 'SUBTABLE'; value?: z.infer<typeof SimpleRowWritableValueSchema>[] }
  | { type?: 'SINGLE_LINE_TEXT'; value?: string }
  | { type?: 'DROP_DOWN'; value?: string | null }
  | { type?: 'TIME'; value?: string | null }
  | { type?: 'USER_SELECT'; value: z.infer<typeof UserEntitySimpleValueSchema>[] }

export const RecordWritableObjectSchema: z.ZodType<RecordWritableObjectType> = z
  .union([
    z
      .object({ type: z.literal('CHECK_BOX').exactOptional(), value: z.array(z.string()) })
      .meta({ description: 'Check box' }),
    z
      .object({
        type: z.literal('DATE').exactOptional(),
        value: z.iso.date().nullable().exactOptional(),
      })
      .meta({ description: 'Date' }),
    z
      .object({
        type: z.literal('DATETIME').exactOptional(),
        value: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      })
      .meta({ description: 'Date and time' }),
    z
      .object({ type: z.literal('NUMBER').exactOptional(), value: z.string().exactOptional() })
      .meta({ description: 'Number' }),
    z
      .object({ type: z.literal('RICH_TEXT').exactOptional(), value: z.string().exactOptional() })
      .meta({ description: 'Rich text' }),
    z
      .object({
        type: z.literal('FILE').exactOptional(),
        value: z.array(SingleFileSimpleValueSchema),
      })
      .meta({ description: 'Attachment' }),
    z
      .object({
        type: z.literal('GROUP_SELECT').exactOptional(),
        value: z.array(GroupEntitySimpleValueSchema),
      })
      .meta({ description: 'Group Selection' }),
    z
      .object({ type: z.literal('LINK').exactOptional(), value: z.string().exactOptional() })
      .meta({ description: 'Link' }),
    z
      .object({
        type: z.literal('MULTI_LINE_TEXT').exactOptional(),
        value: z.string().exactOptional(),
      })
      .meta({ description: 'Text area' }),
    z
      .object({ type: z.literal('MULTI_SELECT').exactOptional(), value: z.array(z.string()) })
      .meta({ description: 'Multi-choice' }),
    z
      .object({
        type: z.literal('ORGANIZATION_SELECT').exactOptional(),
        value: z.array(OrganizationEntitySimpleValueSchema),
      })
      .meta({ description: 'Department Selection' }),
    z
      .object({
        type: z.literal('RADIO_BUTTON').exactOptional(),
        value: z.string().exactOptional(),
      })
      .meta({ description: 'Radio button' }),
    z
      .object({
        type: z.literal('SUBTABLE').exactOptional(),
        value: z.array(z.lazy(() => SimpleRowWritableValueSchema)).exactOptional(),
      })
      .meta({ description: 'Table' }),
    z
      .object({
        type: z.literal('SINGLE_LINE_TEXT').exactOptional(),
        value: z.string().exactOptional(),
      })
      .meta({ description: 'Text' }),
    z
      .object({
        type: z.literal('DROP_DOWN').exactOptional(),
        value: z.string().nullable().exactOptional(),
      })
      .meta({ description: 'Drop-down' }),
    z
      .object({
        type: z.literal('TIME').exactOptional(),
        value: z.string().nullable().exactOptional(),
      })
      .meta({ description: 'Time' }),
    z
      .object({
        type: z.literal('USER_SELECT').exactOptional(),
        value: z.array(UserEntitySimpleValueSchema),
      })
      .meta({ description: 'User selection' }),
  ])
  .meta({
    description:
      'The value of a single field when writing a record.\n\n**Always an object with a `value` property, never a bare value.**\n\n```\ncorrect: { "fieldCode": { "value": "ABC" } }\nwrong:   { "fieldCode": "ABC" }\n```\n\nSending a bare value returns HTTP 400. `type` is optional; when omitted, the App\'s field settings are used.\n\nThe shape of `value` depends on the field type, which `GET /k/v1/app/form/fields.json` reports:\n\n| Field type | shape of `value` |\n|---|---|\n| Single-line text, Multi-line text, Rich text, Link, Number, Date, Time, Date and time, Drop-down, Radio button | string — numbers and dates are strings too, e.g. `"1200000"`, `"2026-08-31"` |\n| Check box, Multi-choice | array of strings, each matching one of the App\'s choices exactly |\n| User selection, Department selection, Group selection | array of `{ "code": "..." }` |\n| Attachment | array of `{ "fileKey": "..." }` — upload the file first to obtain a key |\n| Table | array of `{ "id": "...", "value": { "<fieldCode>": { "value": ... } } }` |\n\nTo clear a field, send an empty string for the text-like types, or an empty array for the array types.\n\n**A field code that does not exist in the App is silently ignored.** The request still returns HTTP 200 and a new revision, so a typo looks like success even though nothing changed. Copy the codes from `GET /k/v1/app/form/fields.json` exactly.\n\n**Table and Attachment fields are replaced, not merged.** When updating an existing record, every table row and every `fileKey` the request does not list is deleted. To change one cell of a table, send the whole table including the `id` of each row to keep. Fields left out of the request entirely are untouched.',
  })

export type RecordWritableObject = z.infer<typeof RecordWritableObjectSchema>

type SimpleRowWritableValueType = {
  id?: string
  value?: { [key: string]: z.infer<typeof RecordWritableObjectSchema> }
}

export const SimpleRowWritableValueSchema: z.ZodType<SimpleRowWritableValueType> = z
  .object({
    id: z.string().exactOptional(),
    value: z
      .record(
        z.string(),
        z.lazy(() => RecordWritableObjectSchema),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'One row of a table when writing a record.\n\nInclude the `id` of an existing row to keep that row; omit `id` to add a new row. Rows the request does not list are deleted.\n\n`value` is keyed by the field codes inside the table, and each cell follows the same `{"value": ...}` rule as a top-level field.',
  })

export type SimpleRowWritableValue = z.infer<typeof SimpleRowWritableValueSchema>

export const BulkRequestPostRecordFormSchema = z.object({
  updateKey: BulkRequestPostUpdateKeySchema.exactOptional(),
  record: z.record(z.string(), RecordWritableObjectSchema).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type BulkRequestPostRecordForm = z.infer<typeof BulkRequestPostRecordFormSchema>

export const BulkRequestPostRecordPostFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  record: z.record(z.string(), RecordWritableObjectSchema),
})

export type BulkRequestPostRecordPostForm = z.infer<typeof BulkRequestPostRecordPostFormSchema>

export const BulkRequestPostRecordPostOutputFormSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z.string().exactOptional(),
})

export type BulkRequestPostRecordPostOutputForm = z.infer<
  typeof BulkRequestPostRecordPostOutputFormSchema
>

export const BulkRequestPostRecordPutFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  updateKey: BulkRequestPostUpdateKeySchema.exactOptional(),
  record: z.record(z.string(), RecordWritableObjectSchema).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type BulkRequestPostRecordPutForm = z.infer<typeof BulkRequestPostRecordPutFormSchema>

export const BulkRequestPostRecordPutOutputFormSchema = z.object({
  revision: z.string().exactOptional(),
})

export type BulkRequestPostRecordPutOutputForm = z.infer<
  typeof BulkRequestPostRecordPutOutputFormSchema
>

export const BulkRequestPostRecordsDeleteFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  ids: z.array(
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
  revisions: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type BulkRequestPostRecordsDeleteForm = z.infer<
  typeof BulkRequestPostRecordsDeleteFormSchema
>

export const BulkRequestPostRecordsDeleteOutputFormSchema = z.any()

export type BulkRequestPostRecordsDeleteOutputForm = z.infer<
  typeof BulkRequestPostRecordsDeleteOutputFormSchema
>

export const BulkRequestPostRecordsPostFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  records: z.array(z.record(z.string(), RecordWritableObjectSchema)),
})

export type BulkRequestPostRecordsPostForm = z.infer<typeof BulkRequestPostRecordsPostFormSchema>

export const BulkRequestPostRecordsPostOutputFormSchema = z.object({
  ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  revisions: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type BulkRequestPostRecordsPostOutputForm = z.infer<
  typeof BulkRequestPostRecordsPostOutputFormSchema
>

export const BulkRequestPostRecordsPutFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  records: z.array(BulkRequestPostRecordFormSchema),
  upsert: z.boolean().exactOptional(),
})

export type BulkRequestPostRecordsPutForm = z.infer<typeof BulkRequestPostRecordsPutFormSchema>

export const BulkRequestPostUpsertRecordBeanSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  operation: z.enum(['INSERT', 'UPDATE']).exactOptional(),
  revision: z.string().exactOptional(),
})

export type BulkRequestPostUpsertRecordBean = z.infer<typeof BulkRequestPostUpsertRecordBeanSchema>

export const BulkRequestPostRecordsPutOutputFormSchema = z.object({
  records: z
    .xor([z.array(BulkRequestPostRecordBeanSchema), z.array(BulkRequestPostUpsertRecordBeanSchema)])
    .exactOptional(),
})

export type BulkRequestPostRecordsPutOutputForm = z.infer<
  typeof BulkRequestPostRecordsPutOutputFormSchema
>

export const BulkRequestPostRecordsStatusPutFormRecordSchema = z.object({
  action: z.string(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  assignee: z.string().exactOptional(),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type BulkRequestPostRecordsStatusPutFormRecord = z.infer<
  typeof BulkRequestPostRecordsStatusPutFormRecordSchema
>

export const BulkRequestPostRecordsStatusPutFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  records: z.array(BulkRequestPostRecordsStatusPutFormRecordSchema),
})

export type BulkRequestPostRecordsStatusPutForm = z.infer<
  typeof BulkRequestPostRecordsStatusPutFormSchema
>

export const BulkRequestPostRecordsStatusPutOutputFormRecordSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z.string().exactOptional(),
})

export type BulkRequestPostRecordsStatusPutOutputFormRecord = z.infer<
  typeof BulkRequestPostRecordsStatusPutOutputFormRecordSchema
>

export const BulkRequestPostRecordsStatusPutOutputFormSchema = z.object({
  records: z.array(BulkRequestPostRecordsStatusPutOutputFormRecordSchema).exactOptional(),
})

export type BulkRequestPostRecordsStatusPutOutputForm = z.infer<
  typeof BulkRequestPostRecordsStatusPutOutputFormSchema
>

export const BulkRequestPostRecordStatusPutFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  action: z.string(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  assignee: z.string().exactOptional(),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type BulkRequestPostRecordStatusPutForm = z.infer<
  typeof BulkRequestPostRecordStatusPutFormSchema
>

export const BulkRequestPostRecordStatusPutOutputFormSchema = z.object({
  revision: z.string().exactOptional(),
})

export type BulkRequestPostRecordStatusPutOutputForm = z.infer<
  typeof BulkRequestPostRecordStatusPutOutputFormSchema
>

export const BulkRequestPostRequestFormSchema = z.object({
  method: z.string().meta({ description: 'The API method for the request.' }),
  payload: z
    .union([
      BulkRequestPostRecordPostFormSchema,
      BulkRequestPostRecordPutFormSchema,
      BulkRequestPostRecordStatusPutFormSchema,
      BulkRequestPostRecordAssigneesPutFormSchema,
      BulkRequestPostRecordsDeleteFormSchema,
      BulkRequestPostRecordsPostFormSchema,
      BulkRequestPostRecordsPutFormSchema,
      BulkRequestPostRecordsStatusPutFormSchema,
    ])
    .meta({
      description:
        'The parameters to be passed onto the API of the request.\nContents and formats will change depending on the API.',
    }),
  api: z.string().meta({ description: 'The path of the API for the request.' }),
})

export type BulkRequestPostRequestForm = z.infer<typeof BulkRequestPostRequestFormSchema>

export const CalcSimpleValueSchema = z
  .object({ type: z.literal('CALC'), value: z.string().exactOptional() })
  .meta({ description: 'Calculated', examples: [{ type: 'CALC', value: '777888999' }] })

export type CalcSimpleValue = z.infer<typeof CalcSimpleValueSchema>

export const CategorySimpleValueSchema = z
  .object({ type: z.literal('CATEGORY'), value: z.array(z.string()).exactOptional() })
  .meta({
    description: 'Categories',
    examples: [{ type: 'CATEGORY', value: ['category1', 'category2'] }],
  })

export type CategorySimpleValue = z.infer<typeof CategorySimpleValueSchema>

export const CheckBoxSimpleValueSchema = z
  .object({ type: z.literal('CHECK_BOX'), value: z.array(z.string()) })
  .meta({
    description: 'Check box',
    examples: [{ type: 'CHECK_BOX', value: ['Choice 1', 'Choice 2'] }],
  })

export type CheckBoxSimpleValue = z.infer<typeof CheckBoxSimpleValueSchema>

export const CreatedTimeSimpleValueSchema = z
  .object({ type: z.literal('CREATED_TIME'), value: z.iso.datetime({ offset: true }) })
  .meta({
    description: 'Created datetime',
    examples: [{ type: 'CREATED_TIME', value: '2015-01-22T15:07:00Z' }],
  })

export type CreatedTimeSimpleValue = z.infer<typeof CreatedTimeSimpleValueSchema>

export const CreatorSimpleValueSchema = z
  .object({ type: z.literal('CREATOR'), value: UserEntitySimpleValueSchema })
  .meta({
    description: 'Created by',
    examples: [{ type: 'CREATOR', value: { code: 'john-d', name: 'John Doe' } }],
  })

export type CreatorSimpleValue = z.infer<typeof CreatorSimpleValueSchema>

export const DateSimpleValueSchema = z
  .object({ type: z.literal('DATE'), value: z.iso.date().nullable().exactOptional() })
  .meta({ description: 'Date', examples: [{ type: 'DATE', value: '2015-04-15' }] })

export type DateSimpleValue = z.infer<typeof DateSimpleValueSchema>

export const DatetimeSimpleValueSchema = z
  .object({
    type: z.literal('DATETIME'),
    value: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({
    description: 'Date and time',
    examples: [{ type: 'DATETIME', value: '2015-03-17T10:20:00Z' }],
  })

export type DatetimeSimpleValue = z.infer<typeof DatetimeSimpleValueSchema>

export const DecimalSimpleValueSchema = z
  .object({ type: z.literal('NUMBER'), value: z.string().exactOptional() })
  .meta({ description: 'Number', examples: [{ type: 'NUMBER', value: '777' }] })

export type DecimalSimpleValue = z.infer<typeof DecimalSimpleValueSchema>

export const EditorSimpleValueSchema = z
  .object({ type: z.literal('RICH_TEXT'), value: z.string().exactOptional() })
  .meta({ description: 'Rich text' })

export type EditorSimpleValue = z.infer<typeof EditorSimpleValueSchema>

export const FieldAclGetEntityRightSchema = z.object({
  accessibility: z.enum(['WRITE', 'READ', 'NONE']).exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type FieldAclGetEntityRight = z.infer<typeof FieldAclGetEntityRightSchema>

export const FieldAclGetRightSchema = z.object({
  code: z.string().exactOptional(),
  entities: z.array(FieldAclGetEntityRightSchema).exactOptional(),
})

export type FieldAclGetRight = z.infer<typeof FieldAclGetRightSchema>

export const FieldAclPutFieldRightEntitySchema = z.object({
  accessibility: z
    .enum(['WRITE', 'READ', 'NONE'])
    .meta({
      description:
        'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
    }),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
        }),
    })
    .meta({ description: 'An object containing data of the entity the permission is granted to.' }),
})

export type FieldAclPutFieldRightEntity = z.infer<typeof FieldAclPutFieldRightEntitySchema>

export const FieldAclPutRightSchema = z.object({
  code: z.string().meta({ description: 'The field code of the field to set permissions around.' }),
  entities: z
    .array(FieldAclPutFieldRightEntitySchema)
    .meta({
      description:
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
})

export type FieldAclPutRight = z.infer<typeof FieldAclPutRightSchema>

export const FileSimpleValueSchema = z
  .object({ type: z.literal('FILE'), value: z.array(SingleFileSimpleValueSchema) })
  .meta({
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
  })

export type FileSimpleValue = z.infer<typeof FileSimpleValueSchema>

export const FormGetBultinPropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type FormGetBultinProperties = z.infer<typeof FormGetBultinPropertiesSchema>

export const FormGetCalcSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  unit: z.string().nullable().exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().exactOptional(),
  format: z
    .enum(['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'])
    .exactOptional(),
  unitPosition: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetCalcSimpleProperties = z.infer<typeof FormGetCalcSimplePropertiesSchema>

export const FormGetDateSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  defaultExpression: z.string().nullable().exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetDateSimpleProperties = z.infer<typeof FormGetDateSimplePropertiesSchema>

export const FormGetDatetimeSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  defaultExpression: z.string().nullable().exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetDatetimeSimpleProperties = z.infer<typeof FormGetDatetimeSimplePropertiesSchema>

export const FormGetDecimalSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  maxValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  unitPosition: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
  minValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unit: z.string().nullable().exactOptional(),
  unique: z.boolean().exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  digit: z.boolean().exactOptional(),
})

export type FormGetDecimalSimpleProperties = z.infer<typeof FormGetDecimalSimplePropertiesSchema>

export const FormGetEditorSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetEditorSimpleProperties = z.infer<typeof FormGetEditorSimplePropertiesSchema>

export const FormGetFileSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetFileSimpleProperties = z.infer<typeof FormGetFileSimplePropertiesSchema>

export const FormGetGroupSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetGroupSelectSimpleProperties = z.infer<
  typeof FormGetGroupSelectSimplePropertiesSchema
>

export const FormGetLabelPropertiesSchema = z.object({
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type FormGetLabelProperties = z.infer<typeof FormGetLabelPropertiesSchema>

export const FormGetLayoutPropertiesSchema = z.object({
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type FormGetLayoutProperties = z.infer<typeof FormGetLayoutPropertiesSchema>

export const FormGetLinkSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  protocol: z.enum(['WEB', 'CALL', 'MAIL']).exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetLinkSimpleProperties = z.infer<typeof FormGetLinkSimplePropertiesSchema>

export const FormGetLookupSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  relatedApp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetLookupSimpleProperties = z.infer<typeof FormGetLookupSimplePropertiesSchema>

export const FormGetMultipleLineTextSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetMultipleLineTextSimpleProperties = z.infer<
  typeof FormGetMultipleLineTextSimplePropertiesSchema
>

export const FormGetMultipleSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.array(z.string()).nullable().exactOptional(),
  options: z.array(z.string()).exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetMultipleSelectSimpleProperties = z.infer<
  typeof FormGetMultipleSelectSimplePropertiesSchema
>

export const FormGetOrganizationSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetOrganizationSelectSimpleProperties = z.infer<
  typeof FormGetOrganizationSelectSimplePropertiesSchema
>

export const FormGetReferenceTableLayoutPropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  relatedApp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type FormGetReferenceTableLayoutProperties = z.infer<
  typeof FormGetReferenceTableLayoutPropertiesSchema
>

export const FormGetSingleLineTextSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetSingleLineTextSimpleProperties = z.infer<
  typeof FormGetSingleLineTextSimplePropertiesSchema
>

export const FormGetSingleSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  options: z.array(z.string()).exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetSingleSelectSimpleProperties = z.infer<
  typeof FormGetSingleSelectSimplePropertiesSchema
>

export const FormGetSpacerPropertiesSchema = z.object({
  elementId: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type FormGetSpacerProperties = z.infer<typeof FormGetSpacerPropertiesSchema>

export const FormGetTimeSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  defaultExpression: z.string().nullable().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetTimeSimpleProperties = z.infer<typeof FormGetTimeSimplePropertiesSchema>

export const FormGetUserSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetUserSelectSimpleProperties = z.infer<
  typeof FormGetUserSelectSimplePropertiesSchema
>

type FormGetSubTableLayoutPropertiesType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: (
    | z.infer<typeof FormGetLayoutPropertiesSchema>
    | z.infer<typeof FormGetLabelPropertiesSchema>
    | z.infer<typeof FormGetBultinPropertiesSchema>
    | z.infer<typeof FormGetCalcSimplePropertiesSchema>
    | z.infer<typeof FormGetDateSimplePropertiesSchema>
    | z.infer<typeof FormGetDatetimeSimplePropertiesSchema>
    | z.infer<typeof FormGetDecimalSimplePropertiesSchema>
    | z.infer<typeof FormGetEditorSimplePropertiesSchema>
    | z.infer<typeof FormGetFileSimplePropertiesSchema>
    | z.infer<typeof FormGetLinkSimplePropertiesSchema>
    | z.infer<typeof FormGetMultipleLineTextSimplePropertiesSchema>
    | z.infer<typeof FormGetMultipleSelectSimplePropertiesSchema>
    | z.infer<typeof FormGetSingleLineTextSimplePropertiesSchema>
    | z.infer<typeof FormGetSingleSelectSimplePropertiesSchema>
    | z.infer<typeof FormGetTimeSimplePropertiesSchema>
    | z.infer<typeof FormGetUserSelectSimplePropertiesSchema>
    | z.infer<typeof FormGetOrganizationSelectSimplePropertiesSchema>
    | z.infer<typeof FormGetGroupSelectSimplePropertiesSchema>
    | z.infer<typeof FormGetLookupSimplePropertiesSchema>
    | z.infer<typeof FormGetReferenceTableLayoutPropertiesSchema>
    | FormGetSubTableLayoutPropertiesType
    | z.infer<typeof FormGetSpacerPropertiesSchema>
  )[]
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
}

export const FormGetSubTableLayoutPropertiesSchema: z.ZodType<FormGetSubTableLayoutPropertiesType> =
  z.object({
    noLabel: z.boolean().exactOptional(),
    code: z.string().exactOptional(),
    label: z.string().exactOptional(),
    fields: z
      .array(
        z.union([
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
          z.lazy(() => FormGetSubTableLayoutPropertiesSchema),
          FormGetSpacerPropertiesSchema,
        ]),
      )
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .exactOptional(),
  })

export type FormGetSubTableLayoutProperties = z.infer<typeof FormGetSubTableLayoutPropertiesSchema>

export const GroupSelectSimpleValueSchema = z
  .object({ type: z.literal('GROUP_SELECT'), value: z.array(GroupEntitySimpleValueSchema) })
  .meta({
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
  })

export type GroupSelectSimpleValue = z.infer<typeof GroupSelectSimpleValueSchema>

export const GuestsPostGuestUserFormSchema = z.object({
  division: z
    .string()
    .max(100)
    .meta({
      description:
        "The Department name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    })
    .exactOptional(),
  callto: z
    .string()
    .max(256)
    .meta({
      description: 'The Skype Name of the Guest user.\nThe maximum limit is 256 characters.',
    })
    .exactOptional(),
  image: z
    .string()
    .meta({
      description:
        'The profile image of the Guest user.\nSpecify a fileKey of an uploaded file. fileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.\nIf ignored, a default image will be set.',
    })
    .exactOptional(),
  password: z
    .string()
    .min(3)
    .max(64)
    .meta({ description: 'The log in password of the Guest user.' }),
  code: z.email().meta({ description: 'The email address (log in name) of the Guest user.' }),
  phone: z
    .string()
    .max(100)
    .meta({
      description:
        "The Phone number to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    })
    .exactOptional(),
  timezone: z.string().meta({ description: 'The timezone of the Guest user.' }),
  name: z
    .string()
    .min(1)
    .max(128)
    .meta({ description: 'The display name of the user.\nMust be between 1 - 128 characters.' }),
  surNameReading: z
    .string()
    .max(64)
    .meta({
      description:
        'The Phonetic Surname settings of the Guest User. The maximum limit is 64 characters.',
    })
    .exactOptional(),
  company: z
    .string()
    .max(100)
    .meta({
      description:
        "The Company name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    })
    .exactOptional(),
  locale: z.string().exactOptional(),
  givenNameReading: z
    .string()
    .max(64)
    .meta({
      description:
        'The Phonetic Given Name settings of the Guest User. The maximum limit is 64 characters.',
    })
    .exactOptional(),
})

export type GuestsPostGuestUserForm = z.infer<typeof GuestsPostGuestUserFormSchema>

export const KintoneErrorSchema = z
  .object({
    id: z.string().meta({ description: 'Error ID. Provide this when contacting support.' }),
    code: z
      .string()
      .meta({ description: 'A code that represents the type of error (e.g. CB_IJ01, GAIA_IL26).' }),
    message: z
      .string()
      .meta({
        description:
          'Error message. The output language depends on the display-language setting of the user who executed the API.',
      }),
  })
  .meta({
    description: 'Common error response of the Kintone REST API (shared body across all APIs).',
  })

export type KintoneError = z.infer<typeof KintoneErrorSchema>

export const LinkSimpleValueSchema = z
  .object({ type: z.literal('LINK'), value: z.string().exactOptional() })
  .meta({ description: 'Link', examples: [{ type: 'LINK', value: 'https://www.kintone.com/' }] })

export type LinkSimpleValue = z.infer<typeof LinkSimpleValueSchema>

export const ModifiedAtSimpleValueSchema = z
  .object({
    type: z.literal('UPDATED_TIME'),
    value: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    description: 'Updated datetime',
    examples: [{ type: 'UPDATED_TIME', value: '2015-01-22T15:07:00Z' }],
  })

export type ModifiedAtSimpleValue = z.infer<typeof ModifiedAtSimpleValueSchema>

export const ModifierSimpleValueSchema = z
  .object({
    type: z.literal('MODIFIER'),
    value: z.object({ code: z.string(), name: z.string().exactOptional() }),
  })
  .meta({
    description: 'Updated by',
    examples: [{ type: 'MODIFIER', value: { code: 'john-d', name: 'John Doe' } }],
  })

export type ModifierSimpleValue = z.infer<typeof ModifierSimpleValueSchema>

export const MultipleLineTextSimpleValueSchema = z
  .object({ type: z.literal('MULTI_LINE_TEXT'), value: z.string().exactOptional() })
  .meta({
    description: 'Text area',
    examples: [{ type: 'MULTI_LINE_TEXT', value: 'Hello\\nKintone' }],
  })

export type MultipleLineTextSimpleValue = z.infer<typeof MultipleLineTextSimpleValueSchema>

export const MultipleSelectSimpleValueSchema = z
  .object({ type: z.literal('MULTI_SELECT'), value: z.array(z.string()) })
  .meta({
    description: 'Multi-choice',
    examples: [{ type: 'MULTI_SELECT', value: ['Choice 1', 'Choice 2'] }],
  })

export type MultipleSelectSimpleValue = z.infer<typeof MultipleSelectSimpleValueSchema>

export const OrganizationSelectSimpleValueSchema = z
  .object({
    type: z.literal('ORGANIZATION_SELECT'),
    value: z.array(OrganizationEntitySimpleValueSchema),
  })
  .meta({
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
  })

export type OrganizationSelectSimpleValue = z.infer<typeof OrganizationSelectSimpleValueSchema>

export const PluginAppsGetAppDtoSchema = z.object({
  name: z.string().exactOptional(),
  id: z.string().exactOptional(),
})

export type PluginAppsGetAppDto = z.infer<typeof PluginAppsGetAppDtoSchema>

export const PluginsGetPluginDtoSchema = z.object({
  isMarketPlugin: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  version: z.string().exactOptional(),
})

export type PluginsGetPluginDto = z.infer<typeof PluginsGetPluginDtoSchema>

export const PluginsRequiredGetPluginDtoSchema = z.object({
  isMarketPlugin: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  id: z.string().exactOptional(),
})

export type PluginsRequiredGetPluginDto = z.infer<typeof PluginsRequiredGetPluginDtoSchema>

export const PreviewAppAclGetRightSchema = z.object({
  recordImportable: z.boolean().exactOptional(),
  appEditable: z.boolean().exactOptional(),
  recordExportable: z.boolean().exactOptional(),
  recordAddable: z.boolean().exactOptional(),
  recordViewable: z.boolean().exactOptional(),
  recordEditable: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  recordDeletable: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().nullable().exactOptional(),
      type: z.enum(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppAclGetRight = z.infer<typeof PreviewAppAclGetRightSchema>

export const PreviewAppAclPutRightSchema = z.object({
  recordImportable: z
    .boolean()
    .meta({
      description:
        'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
    })
    .exactOptional(),
  appEditable: z
    .boolean()
    .meta({
      description:
        "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
    })
    .exactOptional(),
  recordExportable: z
    .boolean()
    .meta({
      description:
        'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordAddable: z
    .boolean()
    .meta({
      description:
        'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordViewable: z
    .boolean()
    .meta({
      description:
        'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordEditable: z
    .boolean()
    .meta({
      description:
        'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordDeletable: z
    .boolean()
    .meta({
      description:
        'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR'])
        .meta({
          description:
            'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
        }),
    })
    .meta({ description: 'An object containing data of the entity the permission is granted to.' }),
})

export type PreviewAppAclPutRight = z.infer<typeof PreviewAppAclPutRightSchema>

export const PreviewAppActionsGetUrlMappingSchema = z.object({
  destField: z.string().exactOptional(),
  srcType: z.literal('RECORD_URL').exactOptional(),
})

export type PreviewAppActionsGetUrlMapping = z.infer<typeof PreviewAppActionsGetUrlMappingSchema>

export const PreviewAppActionsGetFieldMappingSchema = z.object({
  destField: z.string().exactOptional(),
  srcType: z.literal('FIELD').exactOptional(),
  srcField: z.string().exactOptional(),
})

export type PreviewAppActionsGetFieldMapping = z.infer<
  typeof PreviewAppActionsGetFieldMappingSchema
>

export const PreviewAppActionsGetEntitySchema = z.object({
  code: z.string().exactOptional(),
  type: z.enum(['USER', 'GROUP', 'ORGANIZATION']).exactOptional(),
})

export type PreviewAppActionsGetEntity = z.infer<typeof PreviewAppActionsGetEntitySchema>

export const PreviewAppActionsGetActionSchema = z.object({
  mappings: z
    .array(z.union([PreviewAppActionsGetUrlMappingSchema, PreviewAppActionsGetFieldMappingSchema]))
    .exactOptional(),
  entities: z.array(PreviewAppActionsGetEntitySchema).exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  filterCond: z.string().exactOptional(),
  destApp: z
    .object({
      app: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      code: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppActionsGetAction = z.infer<typeof PreviewAppActionsGetActionSchema>

export const PreviewAppActionsPutFieldMappingSchema = z.object({
  destField: z
    .string()
    .meta({
      description:
        'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
    }),
  srcType: z
    .literal('FIELD')
    .meta({
      description:
        "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
    }),
  srcField: z
    .string()
    .meta({
      description:
        'The field code of the field specified in the **Field Mappings** options as the source.\nRequired when the `actions.{actionname}.mappings[].srcType` is set to `FIELD`.',
    }),
})

export type PreviewAppActionsPutFieldMapping = z.infer<
  typeof PreviewAppActionsPutFieldMappingSchema
>

export const PreviewAppActionsPutUrlMappingSchema = z.object({
  destField: z
    .string()
    .meta({
      description:
        'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
    }),
  srcType: z
    .literal('RECORD_URL')
    .meta({
      description:
        "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
    }),
})

export type PreviewAppActionsPutUrlMapping = z.infer<typeof PreviewAppActionsPutUrlMappingSchema>

export const PreviewAppActionsPutEntitySchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The code of the entity the `Action` is granted to.\nFor guest users, add `guest/` before the login name.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
    }),
  type: z
    .enum(['USER', 'GROUP', 'ORGANIZATION'])
    .meta({
      description:
        'The type of the entity the `Action` is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
    }),
})

export type PreviewAppActionsPutEntity = z.infer<typeof PreviewAppActionsPutEntitySchema>

export const PreviewAppActionsPutActionSchema = z
  .object({
    mappings: z
      .array(
        z.union([PreviewAppActionsPutFieldMappingSchema, PreviewAppActionsPutUrlMappingSchema]),
      )
      .meta({
        description:
          'An array of objects containing the **Field Mappings** options.\nIf the array is empty, the `Action` will not have **Field Mappings** options set.\nRequired when specifying the `actions.{actionname}.destApp` parameter, or creating a new `Action`.',
      })
      .exactOptional(),
    entities: z
      .array(PreviewAppActionsPutEntitySchema)
      .meta({
        description:
          'An array of objects containing the entities the `Action` is granted to.\nThis reflects the **Available To** options.\nIf the array is empty, the `Action` will not be available to any users/departments/groups.\nRequired when creating a new `Action`.',
      })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          "The name of the `Action`.\n1 to 32 characters can be specified.\nWhen creating a new `Action`, the request will fail if this parameter's value is not the same as `actions.{actionname}`.\nRequired when updating an existing `Action`, or creating a new `Action`.",
      })
      .exactOptional(),
    index: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The order of the `Actions`.\nThe `Action` is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing `Action`, or creating a new `Action`.',
      }),
    filterCond: z
      .string()
      .meta({
        description:
          'The query string that App Action can be used.\nIf ignored, the condition will not be changed.\nIf an empty string is specified when creating or updating the `Action`, the condition will be set as `All records`.\nFor more information on query string, refer to the [Query string](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
      })
      .exactOptional(),
    destApp: z
      .object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The App ID of the copy destination App.\nRequired if the `actions.{actionname}.destApp.code` is not specified.',
          })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description:
              'The App Code of the copy destination App.\nRequired if the `actions.{actionname}.destApp.app` is not specified.\nIf both `actions.{actionname}.destApp.app` and `actions.{actionname}.destApp.code` are specified, code takes precedence.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'An object containing the Target option that specifies the destination App where data is to be copied.\nRequired when creating a new `Action`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object listing `Action` information of 1 `Action`.\nIf _actionname_ is equal to the name of an existing `Action`, the `Action` will be updated with the values in the object.\nIf _actionname_ is not equal to a name of an existing `Action`, a new `Action` will be created with the values in the object.\nAny existing `Action` that is not set for this parameter will be deleted.',
  })

export type PreviewAppActionsPutAction = z.infer<typeof PreviewAppActionsPutActionSchema>

export const PreviewAppActionsPutActionResultSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PreviewAppActionsPutActionResult = z.infer<
  typeof PreviewAppActionsPutActionResultSchema
>

export const PreviewAppCustomizeGetFileContentFormSchema = z.object({
  file: z.object({
    size: z.string().exactOptional(),
    name: z.string().exactOptional(),
    fileKey: z.string(),
    contentType: z.string().exactOptional(),
  }),
  type: z.enum(['URL', 'FILE']),
})

export type PreviewAppCustomizeGetFileContentForm = z.infer<
  typeof PreviewAppCustomizeGetFileContentFormSchema
>

export const PreviewAppCustomizeGetUrlContentFormSchema = z.object({
  type: z.enum(['URL', 'FILE']),
  url: z.string(),
})

export type PreviewAppCustomizeGetUrlContentForm = z.infer<
  typeof PreviewAppCustomizeGetUrlContentFormSchema
>

export const PreviewAppCustomizePutFileContentFormSchema = z.object({
  file: z
    .object({
      size: z.string().exactOptional(),
      name: z.string().exactOptional(),
      fileKey: z
        .string()
        .meta({
          description:
            'The fileKey of the CSS file.\nTo attach a file, specify the fileKey that is responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nTo keep the current CSS files that are attached to the App, specify the fileKeys that are responded when using the following API:\n[Get Customization](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-customization/)',
        }),
      contentType: z.string().exactOptional(),
    })
    .meta({
      description:
        'An Object containing data of CSS file uploads.\nSpecify, if `FILE` is selected for `desktop.css[].type` . Along with `desktop.css[].url`, up to 30 may be specified.',
    }),
  type: z
    .enum(['URL', 'FILE'])
    .meta({
      description:
        'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
    }),
})

export type PreviewAppCustomizePutFileContentForm = z.infer<
  typeof PreviewAppCustomizePutFileContentFormSchema
>

export const PreviewAppCustomizePutUrlContentFormSchema = z.object({
  type: z
    .enum(['URL', 'FILE'])
    .meta({
      description:
        'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
    }),
  url: z
    .string()
    .meta({
      description:
        'The URL of the CSS file.\nSpecify, if `URL` is selected for `desktop.css[].type` . Along with `desktop.css[].file`, up to 30 may be specified.',
    }),
})

export type PreviewAppCustomizePutUrlContentForm = z.infer<
  typeof PreviewAppCustomizePutUrlContentFormSchema
>

export const PreviewAppDeployGetAppFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  status: z.enum(['PROCESSING', 'SUCCESS', 'FAIL', 'CANCEL']).exactOptional(),
})

export type PreviewAppDeployGetAppForm = z.infer<typeof PreviewAppDeployGetAppFormSchema>

export const PreviewAppDeployPostAppFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The App ID.' }),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
    })
    .exactOptional(),
})

export type PreviewAppDeployPostAppForm = z.infer<typeof PreviewAppDeployPostAppFormSchema>

export const PreviewAppFormFieldsGetCalcFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  unit: z.string().max(128).exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  format: z
    .enum(['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'])
    .exactOptional(),
  unitPosition: z.enum(['BEFORE', 'AFTER']).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetCalcFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetCalcFieldFormSchema
>

export const PreviewAppFormFieldsGetCategoryFieldFormSchema = z.object({
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetCategoryFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetCategoryFieldFormSchema
>

export const PreviewAppFormFieldsGetDateFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  unique: z.boolean().exactOptional(),
  defaultNowValue: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetDateFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetDateFieldFormSchema
>

export const PreviewAppFormFieldsGetDatetimeFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  unique: z.boolean().exactOptional(),
  defaultNowValue: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetDatetimeFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsGetDecimalFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  maxValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  defaultValue: z.string().max(1000).exactOptional(),
  unitPosition: z.enum(['BEFORE', 'AFTER']).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
  minValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unit: z.string().max(128).exactOptional(),
  unique: z.boolean().exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  digit: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetDecimalFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetDecimalFieldFormSchema
>

export const PreviewAppFormFieldsGetEditorFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetEditorFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetEditorFieldFormSchema
>

export const PreviewAppFormFieldsGetEntityFormSchema = z.object({
  code: z.string(),
  type: z.enum(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']),
})

export type PreviewAppFormFieldsGetEntityForm = z.infer<
  typeof PreviewAppFormFieldsGetEntityFormSchema
>

export const PreviewAppFormFieldsGetFieldMappingFormSchema = z.object({
  relatedField: z.string().exactOptional(),
  field: z.string().exactOptional(),
})

export type PreviewAppFormFieldsGetFieldMappingForm = z.infer<
  typeof PreviewAppFormFieldsGetFieldMappingFormSchema
>

export const PreviewAppFormFieldsGetFileFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  thumbnailSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetFileFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetFileFieldFormSchema
>

export const PreviewAppFormFieldsGetGroupFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  openGroup: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetGroupFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetGroupFieldFormSchema
>

export const PreviewAppFormFieldsGetGroupSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  entities: z.array(PreviewAppFormFieldsGetEntityFormSchema).exactOptional(),
  defaultValue: z.array(PreviewAppFormFieldsGetEntityFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetGroupSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetLinkFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  protocol: z.enum(['WEB', 'CALL', 'MAIL']).exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetLinkFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetLinkFieldFormSchema
>

export const PreviewAppFormFieldsGetLookupFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  lookup: z
    .object({
      lookupPickerFields: z.array(z.string()).exactOptional(),
      relatedKeyField: z.string().exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          code: z.string().exactOptional(),
        })
        .exactOptional(),
      fieldMappings: z.array(PreviewAppFormFieldsGetFieldMappingFormSchema).exactOptional(),
      sort: z.string().exactOptional(),
      filterCond: z.string().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetLookupFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetLookupFieldFormSchema
>

export const PreviewAppFormFieldsGetModifiedAtFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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

export type PreviewAppFormFieldsGetModifiedAtFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsGetModifierFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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

export type PreviewAppFormFieldsGetModifierFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetModifierFieldFormSchema
>

export const PreviewAppFormFieldsGetOptionFormSchema = z.object({
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  label: z.string().min(1).max(128).exactOptional(),
})

export type PreviewAppFormFieldsGetOptionForm = z.infer<
  typeof PreviewAppFormFieldsGetOptionFormSchema
>

export const PreviewAppFormFieldsGetMultipleCheckFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.array(z.string()).exactOptional(),
  options: z.record(z.string(), PreviewAppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  align: z.enum(['HORIZONTAL', 'VERTICAL']).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetMultipleCheckFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetMultipleLineTextFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsGetMultipleSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.array(z.string()).exactOptional(),
  options: z.record(z.string(), PreviewAppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetMultipleSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  entities: z.array(PreviewAppFormFieldsGetEntityFormSchema).exactOptional(),
  defaultValue: z.array(PreviewAppFormFieldsGetEntityFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetOrganizationSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetRecordIdFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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

export type PreviewAppFormFieldsGetRecordIdFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsGetReferenceTableFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  referenceTable: z
    .object({
      condition: z
        .object({ relatedField: z.string().exactOptional(), field: z.string().exactOptional() })
        .exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          code: z.string().exactOptional(),
        })
        .exactOptional(),
      sort: z.string().exactOptional(),
      filterCond: z.string().exactOptional(),
      displayFields: z.array(z.string()).exactOptional(),
    })
    .nullable()
    .exactOptional(),
})

export type PreviewAppFormFieldsGetReferenceTableFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleCheckFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().min(1).max(128).exactOptional(),
  options: z.record(z.string(), PreviewAppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  align: z.enum(['HORIZONTAL', 'VERTICAL']).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetSingleCheckFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleLineTextFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetSingleLineTextFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().max(128).exactOptional(),
  options: z.record(z.string(), PreviewAppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetSingleSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema = z.object({
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetStatusAssigneeFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsGetStatusFieldFormSchema = z.object({
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetStatusFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetStatusFieldFormSchema
>

export const PreviewAppFormFieldsGetTimeFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  defaultNowValue: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetTimeFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetTimeFieldFormSchema
>

export const PreviewAppFormFieldsGetUserSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  entities: z.array(PreviewAppFormFieldsGetEntityFormSchema).exactOptional(),
  defaultValue: z.array(PreviewAppFormFieldsGetEntityFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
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
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetUserSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsGetUserSelectFieldFormSchema
>

type PreviewAppFormFieldsGetTableFormType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: {
    [key: string]:
      | z.infer<typeof PreviewAppFormFieldsGetCalcFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetCategoryFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetDateFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetDatetimeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetDecimalFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetEditorFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetFileFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetGroupFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetGroupSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetLinkFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetLookupFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetModifiedAtFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetModifierFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetMultipleCheckFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetMultipleSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetRecordIdFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetReferenceTableFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetSingleCheckFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetSingleLineTextFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetSingleSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetStatusFieldFormSchema>
      | PreviewAppFormFieldsGetTableFormType
      | z.infer<typeof PreviewAppFormFieldsGetTimeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetUserSelectFieldFormSchema>
  }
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

export const PreviewAppFormFieldsGetTableFormSchema: z.ZodType<PreviewAppFormFieldsGetTableFormType> =
  z.object({
    noLabel: z.boolean().exactOptional(),
    code: z.string().min(1).max(128).exactOptional(),
    label: z.string().min(1).max(128).exactOptional(),
    fields: z
      .record(
        z.string(),
        z.union([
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
          z.lazy(() => PreviewAppFormFieldsGetTableFormSchema),
          PreviewAppFormFieldsGetTimeFieldFormSchema,
          PreviewAppFormFieldsGetUserSelectFieldFormSchema,
        ]),
      )
      .exactOptional(),
    type: z.enum([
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

export type PreviewAppFormFieldsGetTableForm = z.infer<
  typeof PreviewAppFormFieldsGetTableFormSchema
>

export const PreviewAppFormFieldsPostCalcFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  unit: z
    .string()
    .max(128)
    .meta({ description: 'The Currency settings of the field.' })
    .exactOptional(),
  expression: z
    .string()
    .meta({
      description: 'The formula expression used in the field.\nRequired in the Calculated field.',
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  format: z
    .enum(['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'])
    .meta({
      description:
        'The display format for fields with calculations:\n- `NUMBER`: Number (e.g.: 1000)\n- `NUMBER_DIGIT`: Number with thousands separator (e.g.: 1,000)\n- `DATETIME`: Date & time (e.g.: Aug 06, 2012 2:03 PM)\n- `DATE`: Date (e.g.: Aug 06, 2012)\n- `TIME`: Time (e.g.: 2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (e.g.: 29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (e.g.: 1 day 5 hours 47 minutes)\nIf ignored, `NUMBER` will be set.',
    })
    .exactOptional(),
  unitPosition: z
    .enum(['BEFORE', 'AFTER'])
    .meta({
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of decimal places to display for the field.' })
    .exactOptional(),
  hideExpression: z
    .boolean()
    .meta({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostCalcFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostCalcFieldFormSchema
>

export const PreviewAppFormFieldsPostCategoryFieldFormSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsPostCategoryFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostCategoryFieldFormSchema
>

export const PreviewAppFormFieldsPostDateFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  defaultNowValue: z
    .boolean()
    .meta({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostDateFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostDateFieldFormSchema
>

export const PreviewAppFormFieldsPostDatetimeFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  defaultNowValue: z
    .boolean()
    .meta({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostDatetimeFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsPostDecimalFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  maxValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The maximum number of characters for the field.' })
    .exactOptional(),
  defaultValue: z
    .string()
    .max(1000)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  unitPosition: z
    .enum(['BEFORE', 'AFTER'])
    .meta({
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  minValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The minimum number of characters for the field.' })
    .exactOptional(),
  unit: z
    .string()
    .max(128)
    .meta({ description: 'The Currency settings of the field.' })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of decimal places to display for the field.' })
    .exactOptional(),
  digit: z
    .boolean()
    .meta({
      description:
        'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostDecimalFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostDecimalFieldFormSchema
>

export const PreviewAppFormFieldsPostEditorFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostEditorFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostEditorFieldFormSchema
>

export const PreviewAppFormFieldsPostEntityFormSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The code for the default value of User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- For User selection field, one of the following values can be specified:\n- User code (log-in name)\n- Group code\n- Department code\n- Function name `LOGINUSER()`\nDepartments cannot be specified for Apps in Guest spaces.\n- For Group selection field, a Group code can be specified.\n- For Department selection field, one of the following values can be specified:\n- Department code\n- Function name `PRIMARY_ORGANIZATION()`\nDeleted or inactive User/Group/Department cannot be specified.',
    }),
  type: z
    .enum(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION'])
    .meta({
      description:
        'The type of the default value of the User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
    }),
})

export type PreviewAppFormFieldsPostEntityForm = z.infer<
  typeof PreviewAppFormFieldsPostEntityFormSchema
>

export const PreviewAppFormFieldsPostFieldMappingFormSchema = z.object({
  relatedField: z
    .string()
    .meta({
      description:
        'The field code of the field set for the mapping source.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
    })
    .exactOptional(),
  field: z
    .string()
    .meta({
      description:
        'The field code of the field set for the mapping endpoint.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostFieldMappingForm = z.infer<
  typeof PreviewAppFormFieldsPostFieldMappingFormSchema
>

export const PreviewAppFormFieldsPostFileFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  thumbnailSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The size of the image thumbnail in pixels.\nSpecify one of the following:\n- `50`\n- `150`\n- `250`\n- `500`',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostFileFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostFileFieldFormSchema
>

export const PreviewAppFormFieldsPostGroupFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  openGroup: z
    .boolean()
    .meta({
      description:
        'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostGroupFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostGroupFieldFormSchema
>

export const PreviewAppFormFieldsPostGroupSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  entities: z
    .array(PreviewAppFormFieldsPostEntityFormSchema)
    .meta({
      description:
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    })
    .exactOptional(),
  defaultValue: z
    .array(PreviewAppFormFieldsPostEntityFormSchema)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostGroupSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostLinkFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  protocol: z
    .enum(['WEB', 'CALL', 'MAIL'])
    .meta({
      description:
        'The Link type settings for the field.\nRequired in the Link field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The minimum number of digits for the field.' })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The maximum number of digits for the field.' })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostLinkFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostLinkFieldFormSchema
>

export const PreviewAppFormFieldsPostLookupFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  lookup: z
    .object({
      lookupPickerFields: z
        .array(z.string())
        .meta({
          description:
            'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
        })
        .exactOptional(),
      relatedKeyField: z
        .string()
        .meta({
          description:
            'The field code of the **Lookup** field.\nRequired if setting the `lookup` parameter.',
        })
        .exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The App ID of the related App of the **Lookup** field.\nEither this parameter or the `lookup.relatedApp.code` parameter is required if setting the `lookup` parameter. If both parameters are set, the `lookup.relatedApp.code` parameter takes priority.',
            })
            .exactOptional(),
          code: z
            .string()
            .meta({
              description:
                'The App Code of the related App of the **Lookup** field. Either this parameter or the `lookup.relatedApp.app` parameter is required if setting the `lookup` parameter. If both parameters are set, this parameter takes priority.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An object containing the settings of the related App of the **Lookup** field.\nRequired if setting the `lookup` parameter.',
        })
        .exactOptional(),
      fieldMappings: z
        .array(PreviewAppFormFieldsPostFieldMappingFormSchema)
        .meta({ description: 'A list of data set for the **Field Mappings** setting.' })
        .exactOptional(),
      sort: z
        .string()
        .meta({
          description:
            'The default sort order for the **Filter** setting.\nSpecify in query format. For more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
        })
        .exactOptional(),
      filterCond: z
        .string()
        .meta({
          description:
            'The default filter query for the **Filter** setting.\nSpecify in query format. For more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'An object containing the settings of the **Lookup** field.\nRequired if adding a Lookup field.',
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostLookupFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostLookupFieldFormSchema
>

export const PreviewAppFormFieldsPostModifiedAtFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormFieldsPostModifiedAtFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsPostModifierFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormFieldsPostModifierFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostModifierFieldFormSchema
>

export const PreviewAppFormFieldsPostOptionFormSchema = z
  .object({
    index: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The display order (ascending) of the option, when listed with the other options.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
      }),
    label: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'The display name of the option.\nSpecify the same value as `{optionname}`.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nRequired if setting the `properties.{fieldcode}.options` parameter.\nIf a new option is specified for this parameter, it will be treated as a new option.',
  })

export type PreviewAppFormFieldsPostOptionForm = z.infer<
  typeof PreviewAppFormFieldsPostOptionFormSchema
>

export const PreviewAppFormFieldsPostMultipleCheckFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .array(z.string())
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPostOptionFormSchema)
    .meta({
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  align: z
    .enum(['HORIZONTAL', 'VERTICAL'])
    .meta({
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostMultipleCheckFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostMultipleLineTextFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPostMultipleSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .array(z.string())
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPostOptionFormSchema)
    .meta({
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostMultipleSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  entities: z
    .array(PreviewAppFormFieldsPostEntityFormSchema)
    .meta({
      description:
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    })
    .exactOptional(),
  defaultValue: z
    .array(PreviewAppFormFieldsPostEntityFormSchema)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostOrganizationSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostRecordIdFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormFieldsPostRecordIdFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsPostReferenceTableFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  referenceTable: z
    .object({
      condition: z
        .object({
          relatedField: z
            .string()
            .meta({
              description:
                'The field code of the field selected for **Field in datasource app**.\nRequired if setting the `referenceTable` parameter.',
            })
            .exactOptional(),
          field: z
            .string()
            .meta({
              description:
                'The field code of the field selected for **Field in this app**.\nRequired if setting the `referenceTable` parameter.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An object containing data of the **Fetch Criteria** setting.\nRequired if setting the `referenceTable` parameter.',
        })
        .exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The **Max Records to Display at a Time** setting.\nSpecify one of the following:\n- `1`\n- `3`\n- `5`\n- `10`\n- `20`\n- `30`\n- `40`\n- `50`\nIf ignored, `5` will be set.',
        })
        .exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The App ID of the **Datasource App**.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
            })
            .exactOptional(),
          code: z
            .string()
            .meta({
              description:
                'The App Code of the **Datasource App**.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An object containing data of the **Datasource App** setting.\nIf this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.\nRequired if setting the `referenceTable` parameter.',
        })
        .exactOptional(),
      sort: z
        .string()
        .meta({
          description:
            'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
        })
        .exactOptional(),
      filterCond: z
        .string()
        .meta({
          description:
            'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
        })
        .exactOptional(),
      displayFields: z
        .array(z.string())
        .meta({
          description:
            'A list of field codes of fields specified in the **Datasource App Fields to Display** setting.\nRequired if setting the `referenceTable` parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'An object containing the settings of the Related Records field.\nRequired when adding a Related Records field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostReferenceTableFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleCheckFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPostOptionFormSchema)
    .meta({
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  align: z
    .enum(['HORIZONTAL', 'VERTICAL'])
    .meta({
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostSingleCheckFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleLineTextFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  expression: z
    .string()
    .meta({
      description: 'The formula expression used in the field.\nRequired in the Calculated field.',
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The minimum number of digits for the field.' })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The maximum number of digits for the field.' })
    .exactOptional(),
  hideExpression: z
    .boolean()
    .meta({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostSingleLineTextFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .max(128)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPostOptionFormSchema)
    .meta({
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostSingleSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsPostStatusAssigneeFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsPostStatusFieldFormSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsPostStatusFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostStatusFieldFormSchema
>

export const PreviewAppFormFieldsPostTimeFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  defaultNowValue: z
    .boolean()
    .meta({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostTimeFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostTimeFieldFormSchema
>

export const PreviewAppFormFieldsPostUserSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  entities: z
    .array(PreviewAppFormFieldsPostEntityFormSchema)
    .meta({
      description:
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    })
    .exactOptional(),
  defaultValue: z
    .array(PreviewAppFormFieldsPostEntityFormSchema)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostUserSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsPostUserSelectFieldFormSchema
>

type PreviewAppFormFieldsPostTableFormType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: {
    [key: string]:
      | z.infer<typeof PreviewAppFormFieldsPostCalcFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostCategoryFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostDateFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostDatetimeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostDecimalFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostEditorFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostFileFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostGroupFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostGroupSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostLinkFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostLookupFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostModifiedAtFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostModifierFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostMultipleCheckFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostMultipleSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostRecordIdFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostReferenceTableFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostSingleCheckFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostSingleLineTextFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostSingleSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostStatusFieldFormSchema>
      | PreviewAppFormFieldsPostTableFormType
      | z.infer<typeof PreviewAppFormFieldsPostTimeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostUserSelectFieldFormSchema>
  }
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

export const PreviewAppFormFieldsPostTableFormSchema: z.ZodType<PreviewAppFormFieldsPostTableFormType> =
  z.object({
    noLabel: z
      .boolean()
      .meta({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      })
      .exactOptional(),
    code: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      })
      .exactOptional(),
    label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
    fields: z
      .record(
        z.string(),
        z.union([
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
          z.lazy(() => PreviewAppFormFieldsPostTableFormSchema),
          PreviewAppFormFieldsPostTimeFieldFormSchema,
          PreviewAppFormFieldsPostUserSelectFieldFormSchema,
        ]),
      )
      .meta({
        description:
          'An object containing data of fields in a table.\nThe parameters of this object are the same as the `properties` parameter.\nRequired when adding a table.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      }),
  })

export type PreviewAppFormFieldsPostTableForm = z.infer<
  typeof PreviewAppFormFieldsPostTableFormSchema
>

export const PreviewAppFormFieldsPutCalcFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  unit: z
    .string()
    .max(128)
    .meta({ description: 'The Currency settings of the field.' })
    .exactOptional(),
  expression: z
    .string()
    .meta({ description: 'The formula expression used in the field.' })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  format: z
    .enum(['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'])
    .meta({
      description:
        'The display format for fields with calculations:\n- `NUMBER`: Number (1000)\n- `NUMBER_DIGIT`: Number with thousands separator (1,000)\n- `DATETIME`: Date & time (Aug 06, 2012 2:03 PM)\n- `DATE`: Date (Aug 06, 2012)\n- `TIME`: Time (2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (1 day 5 hours 47 minutes)',
    })
    .exactOptional(),
  unitPosition: z
    .enum(['BEFORE', 'AFTER'])
    .meta({
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of decimal places to display for the field.' })
    .exactOptional(),
  hideExpression: z
    .boolean()
    .meta({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
    })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutCalcFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutCalcFieldFormSchema
>

export const PreviewAppFormFieldsPutCategoryFieldFormSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsPutCategoryFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutCategoryFieldFormSchema
>

export const PreviewAppFormFieldsPutDateFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    })
    .exactOptional(),
  defaultNowValue: z
    .boolean()
    .meta({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutDateFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutDateFieldFormSchema
>

export const PreviewAppFormFieldsPutDatetimeFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    })
    .exactOptional(),
  defaultNowValue: z
    .boolean()
    .meta({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutDatetimeFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsPutDecimalFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  maxValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The maximum number of characters for the field.' })
    .exactOptional(),
  defaultValue: z
    .string()
    .max(1000)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  unitPosition: z
    .enum(['BEFORE', 'AFTER'])
    .meta({
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
  minValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The minimum number of characters for the field.' })
    .exactOptional(),
  unit: z
    .string()
    .max(128)
    .meta({ description: 'The Currency settings of the field.' })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    })
    .exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of decimal places to display for the field.' })
    .exactOptional(),
  digit: z
    .boolean()
    .meta({
      description:
        'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutDecimalFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutDecimalFieldFormSchema
>

export const PreviewAppFormFieldsPutEditorFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutEditorFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutEditorFieldFormSchema
>

export const PreviewAppFormFieldsPutEntityFormSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The code of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- For User selection fields, specify one of:\n- User login name\n- Group code\n- Department code\n- Function name (`LOGINUSER()` only)\nFor Apps in Guest Spaces, only User, Group, and Function can be specified.\n- For Group selection fields, specify the Group code.\n- For Department selection fields, specify one of:\n- Department code\n- Function name (`PRIMARY_ORGANIZATION()` only)\nDeleted or disabled Users/Groups/Departments cannot be specified.',
    }),
  type: z
    .enum(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION'])
    .meta({
      description:
        'The type of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
    }),
})

export type PreviewAppFormFieldsPutEntityForm = z.infer<
  typeof PreviewAppFormFieldsPutEntityFormSchema
>

export const PreviewAppFormFieldsPutFieldMappingFormSchema = z.object({
  relatedField: z
    .string()
    .meta({
      description:
        'The field code of the field set for the mapping source.\nRequired, if setting the `lookup` parameter.',
    })
    .exactOptional(),
  field: z
    .string()
    .meta({
      description:
        'The field code of the field set for the mapping endpoint. Required, if setting the `lookup` parameter.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutFieldMappingForm = z.infer<
  typeof PreviewAppFormFieldsPutFieldMappingFormSchema
>

export const PreviewAppFormFieldsPutFileFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  thumbnailSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The size of the image thumbnail in pixels.\nSpecify one of the following: 50, 150, 250, 500',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutFileFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutFileFieldFormSchema
>

export const PreviewAppFormFieldsPutGroupFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  openGroup: z
    .boolean()
    .meta({
      description:
        'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutGroupFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutGroupFieldFormSchema
>

export const PreviewAppFormFieldsPutGroupSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  entities: z
    .array(PreviewAppFormFieldsPutEntityFormSchema)
    .meta({ description: 'An array listing the preset users for the field.' })
    .exactOptional(),
  defaultValue: z
    .array(PreviewAppFormFieldsPutEntityFormSchema)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutGroupSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutLinkFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  protocol: z
    .enum(['WEB', 'CALL', 'MAIL'])
    .meta({
      description:
        'The Link type settings for the field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The minimum number of digits for the field.' })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The maximum number of digits for the field.' })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutLinkFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutLinkFieldFormSchema
>

export const PreviewAppFormFieldsPutLookupFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  lookup: z
    .object({
      lookupPickerFields: z
        .array(z.string())
        .meta({
          description:
            'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
        })
        .exactOptional(),
      relatedKeyField: z.string().exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          code: z.string().exactOptional(),
        })
        .exactOptional(),
      fieldMappings: z
        .array(PreviewAppFormFieldsPutFieldMappingFormSchema)
        .meta({ description: 'A list of data set for the **Field Mappings** setting.' })
        .exactOptional(),
      sort: z
        .string()
        .meta({
          description:
            'The default sort order for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
        })
        .exactOptional(),
      filterCond: z
        .string()
        .meta({
          description:
            'The default filter query for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
        })
        .exactOptional(),
    })
    .meta({ description: 'An object containing the settings of the Lookup field.' })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutLookupFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutLookupFieldFormSchema
>

export const PreviewAppFormFieldsPutModifiedAtFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormFieldsPutModifiedAtFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsPutModifierFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormFieldsPutModifierFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutModifierFieldFormSchema
>

export const PreviewAppFormFieldsPutOptionFormSchema = z
  .object({
    index: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The display order (ascending) of the option, when listed with the other options.\nRequired, if setting the `properties.{fieldcode}.options` parameter.',
      }),
    label: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'The display name of the option.\nIf a new option is specified for `properties.{fieldcode}.options.{optionname}`, specify the same value for this parameter.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nIf a new option is specified for this parameter, it will be treated as a new option.',
  })

export type PreviewAppFormFieldsPutOptionForm = z.infer<
  typeof PreviewAppFormFieldsPutOptionFormSchema
>

export const PreviewAppFormFieldsPutMultipleCheckFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .array(z.string())
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPutOptionFormSchema)
    .meta({ description: "An object including data of the field's options." })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  align: z
    .enum(['HORIZONTAL', 'VERTICAL'])
    .meta({
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutMultipleCheckFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutMultipleLineTextFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPutMultipleSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .array(z.string())
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPutOptionFormSchema)
    .meta({ description: "An object including data of the field's options." })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutMultipleSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  entities: z
    .array(PreviewAppFormFieldsPutEntityFormSchema)
    .meta({ description: 'An array listing the preset users for the field.' })
    .exactOptional(),
  defaultValue: z
    .array(PreviewAppFormFieldsPutEntityFormSchema)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutOrganizationSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutRecordIdFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormFieldsPutRecordIdFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsPutReferenceTableFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  referenceTable: z
    .object({
      condition: z
        .object({
          relatedField: z
            .string()
            .meta({
              description: 'The field code of the field selected for **Field in datasource app**.',
            })
            .exactOptional(),
          field: z
            .string()
            .meta({
              description: 'The field code of the field selected for **Field in this app**.',
            })
            .exactOptional(),
        })
        .meta({ description: 'An object containing data of the **Fetch Criteria** setting.' })
        .exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The **Max Records to Display at a Time** setting.\nSpecify one of the following: 1, 3, 5, 10, 20, 30, 40, 50',
        })
        .exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The App ID of the Datasource App. If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
            })
            .exactOptional(),
          code: z
            .string()
            .meta({
              description:
                'The App Code of the Datasource App.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An object containing data of the **Datasource App** setting.\nIf this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.',
        })
        .exactOptional(),
      sort: z
        .string()
        .meta({
          description:
            'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
        })
        .exactOptional(),
      filterCond: z
        .string()
        .meta({
          description:
            'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
        })
        .exactOptional(),
      displayFields: z
        .array(z.string())
        .meta({
          description:
            'A list of field codes of fields specified in the **Datasource App Fields to Display** setting.',
        })
        .exactOptional(),
    })
    .meta({ description: 'An object containing the settings of the Related Records field.' })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutReferenceTableFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleCheckFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPutOptionFormSchema)
    .meta({ description: "An object including data of the field's options." })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  align: z
    .enum(['HORIZONTAL', 'VERTICAL'])
    .meta({
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutSingleCheckFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleLineTextFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  expression: z
    .string()
    .meta({ description: 'The formula expression used in the field.' })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The minimum number of digits for the field.' })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The maximum number of digits for the field.' })
    .exactOptional(),
  hideExpression: z
    .boolean()
    .meta({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
    })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutSingleLineTextFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .max(128)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPutOptionFormSchema)
    .meta({ description: "An object including data of the field's options." })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutSingleSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsPutStatusAssigneeFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsPutStatusFieldFormSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsPutStatusFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutStatusFieldFormSchema
>

export const PreviewAppFormFieldsPutTimeFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  defaultNowValue: z
    .boolean()
    .meta({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutTimeFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutTimeFieldFormSchema
>

export const PreviewAppFormFieldsPutUserSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  entities: z
    .array(PreviewAppFormFieldsPutEntityFormSchema)
    .meta({ description: 'An array listing the preset users for the field.' })
    .exactOptional(),
  defaultValue: z
    .array(PreviewAppFormFieldsPutEntityFormSchema)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutUserSelectFieldForm = z.infer<
  typeof PreviewAppFormFieldsPutUserSelectFieldFormSchema
>

type PreviewAppFormFieldsPutTableFormType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: {
    [key: string]:
      | z.infer<typeof PreviewAppFormFieldsPutCalcFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutCategoryFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutDateFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutDatetimeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutDecimalFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutEditorFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutFileFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutGroupFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutGroupSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutLinkFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutLookupFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutModifiedAtFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutModifierFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutMultipleCheckFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutMultipleSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutRecordIdFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutReferenceTableFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutSingleCheckFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutSingleLineTextFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutSingleSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutStatusFieldFormSchema>
      | PreviewAppFormFieldsPutTableFormType
      | z.infer<typeof PreviewAppFormFieldsPutTimeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutUserSelectFieldFormSchema>
  }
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

export const PreviewAppFormFieldsPutTableFormSchema: z.ZodType<PreviewAppFormFieldsPutTableFormType> =
  z.object({
    noLabel: z
      .boolean()
      .meta({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      })
      .exactOptional(),
    code: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      })
      .exactOptional(),
    label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
    fields: z
      .record(
        z.string(),
        z.union([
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
          z.lazy(() => PreviewAppFormFieldsPutTableFormSchema),
          PreviewAppFormFieldsPutTimeFieldFormSchema,
          PreviewAppFormFieldsPutUserSelectFieldFormSchema,
        ]),
      )
      .meta({
        description:
          'An object containing data of fields in a table.\nThe parameters of this object are the same as the properties parameter.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      }),
  })

export type PreviewAppFormFieldsPutTableForm = z.infer<
  typeof PreviewAppFormFieldsPutTableFormSchema
>

export const PreviewAppFormLayoutGetCalcFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetCalcField = z.infer<
  typeof PreviewAppFormLayoutGetCalcFieldSchema
>

export const PreviewAppFormLayoutGetCreatedAtFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetCreatedAtField = z.infer<
  typeof PreviewAppFormLayoutGetCreatedAtFieldSchema
>

export const PreviewAppFormLayoutGetCreatorFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetCreatorField = z.infer<
  typeof PreviewAppFormLayoutGetCreatorFieldSchema
>

export const PreviewAppFormLayoutGetDateFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetDateField = z.infer<
  typeof PreviewAppFormLayoutGetDateFieldSchema
>

export const PreviewAppFormLayoutGetDatetimeFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetDatetimeField = z.infer<
  typeof PreviewAppFormLayoutGetDatetimeFieldSchema
>

export const PreviewAppFormLayoutGetDecimalFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetDecimalField = z.infer<
  typeof PreviewAppFormLayoutGetDecimalFieldSchema
>

export const PreviewAppFormLayoutGetEditorFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      innerHeight: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetEditorField = z.infer<
  typeof PreviewAppFormLayoutGetEditorFieldSchema
>

export const PreviewAppFormLayoutGetFileFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetFileField = z.infer<
  typeof PreviewAppFormLayoutGetFileFieldSchema
>

export const PreviewAppFormLayoutGetLabelFieldSchema = z.object({
  elementId: z.string().max(64).exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetLabelField = z.infer<
  typeof PreviewAppFormLayoutGetLabelFieldSchema
>

export const PreviewAppFormLayoutGetSingleLineTextFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetSingleLineTextField = z.infer<
  typeof PreviewAppFormLayoutGetSingleLineTextFieldSchema
>

export const PreviewAppFormLayoutGetMultipleLineTextFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      innerHeight: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetMultipleLineTextField = z.infer<
  typeof PreviewAppFormLayoutGetMultipleLineTextFieldSchema
>

export const PreviewAppFormLayoutGetMultipleCheckFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetMultipleCheckField = z.infer<
  typeof PreviewAppFormLayoutGetMultipleCheckFieldSchema
>

export const PreviewAppFormLayoutGetSingleCheckFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetSingleCheckField = z.infer<
  typeof PreviewAppFormLayoutGetSingleCheckFieldSchema
>

export const PreviewAppFormLayoutGetSingleSelectFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetSingleSelectField = z.infer<
  typeof PreviewAppFormLayoutGetSingleSelectFieldSchema
>

export const PreviewAppFormLayoutGetMultipleSelectFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetMultipleSelectField = z.infer<
  typeof PreviewAppFormLayoutGetMultipleSelectFieldSchema
>

export const PreviewAppFormLayoutGetTimeFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetTimeField = z.infer<
  typeof PreviewAppFormLayoutGetTimeFieldSchema
>

export const PreviewAppFormLayoutGetUserSelectFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetUserSelectField = z.infer<
  typeof PreviewAppFormLayoutGetUserSelectFieldSchema
>

export const PreviewAppFormLayoutGetLinkFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetLinkField = z.infer<
  typeof PreviewAppFormLayoutGetLinkFieldSchema
>

export const PreviewAppFormLayoutGetLookupFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetLookupField = z.infer<
  typeof PreviewAppFormLayoutGetLookupFieldSchema
>

export const PreviewAppFormLayoutGetReferenceTableFieldSchema = z.object({
  code: z.string().max(128),
  type: z.enum([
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

export type PreviewAppFormLayoutGetReferenceTableField = z.infer<
  typeof PreviewAppFormLayoutGetReferenceTableFieldSchema
>

export const PreviewAppFormLayoutGetSpacerFieldSchema = z.object({
  elementId: z.string().max(64).exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      height: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetSpacerField = z.infer<
  typeof PreviewAppFormLayoutGetSpacerFieldSchema
>

export const PreviewAppFormLayoutGetHrFieldSchema = z.object({
  elementId: z.string().max(64).exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetHrField = z.infer<typeof PreviewAppFormLayoutGetHrFieldSchema>

export const PreviewAppFormLayoutGetRecordIdFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetRecordIdField = z.infer<
  typeof PreviewAppFormLayoutGetRecordIdFieldSchema
>

export const PreviewAppFormLayoutGetModifierFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetModifierField = z.infer<
  typeof PreviewAppFormLayoutGetModifierFieldSchema
>

export const PreviewAppFormLayoutGetModifiedAtFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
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

export type PreviewAppFormLayoutGetModifiedAtField = z.infer<
  typeof PreviewAppFormLayoutGetModifiedAtFieldSchema
>

export const PreviewAppFormLayoutGetRowSchema = z.object({
  fields: z.array(
    z.union([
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
  type: z.enum(['ROW', 'SUBTABLE', 'GROUP']),
})

export type PreviewAppFormLayoutGetRow = z.infer<typeof PreviewAppFormLayoutGetRowSchema>

export const PreviewAppFormLayoutGetGroupRowSchema = z.object({
  layout: z.array(PreviewAppFormLayoutGetRowSchema).exactOptional(),
  code: z.string().max(128),
  type: z.enum(['ROW', 'SUBTABLE', 'GROUP']),
})

export type PreviewAppFormLayoutGetGroupRow = z.infer<typeof PreviewAppFormLayoutGetGroupRowSchema>

export const PreviewAppFormLayoutGetSubtableRowSchema = z.object({
  code: z.string().max(128),
  fields: z.array(
    z.union([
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
  type: z.enum(['ROW', 'SUBTABLE', 'GROUP']),
})

export type PreviewAppFormLayoutGetSubtableRow = z.infer<
  typeof PreviewAppFormLayoutGetSubtableRowSchema
>

export const PreviewAppFormLayoutPutCalcFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutCalcField = z.infer<
  typeof PreviewAppFormLayoutPutCalcFieldSchema
>

export const PreviewAppFormLayoutPutCreatedAtFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutCreatedAtField = z.infer<
  typeof PreviewAppFormLayoutPutCreatedAtFieldSchema
>

export const PreviewAppFormLayoutPutCreatorFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutCreatorField = z.infer<
  typeof PreviewAppFormLayoutPutCreatorFieldSchema
>

export const PreviewAppFormLayoutPutDateFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutDateField = z.infer<
  typeof PreviewAppFormLayoutPutDateFieldSchema
>

export const PreviewAppFormLayoutPutDatetimeFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutDatetimeField = z.infer<
  typeof PreviewAppFormLayoutPutDatetimeFieldSchema
>

export const PreviewAppFormLayoutPutDecimalFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutDecimalField = z.infer<
  typeof PreviewAppFormLayoutPutDecimalFieldSchema
>

export const PreviewAppFormLayoutPutEditorFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      innerHeight: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
        })
        .exactOptional(),
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutEditorField = z.infer<
  typeof PreviewAppFormLayoutPutEditorFieldSchema
>

export const PreviewAppFormLayoutPutFileFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutFileField = z.infer<
  typeof PreviewAppFormLayoutPutFileFieldSchema
>

export const PreviewAppFormLayoutPutLabelFieldSchema = z.object({
  elementId: z
    .string()
    .max(64)
    .meta({
      description:
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    })
    .exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description:
        'The text to set into the Label field.\nOnly specify for Label fields. If ignored, an empty string is set.',
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutLabelField = z.infer<
  typeof PreviewAppFormLayoutPutLabelFieldSchema
>

export const PreviewAppFormLayoutPutSingleLineTextFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutSingleLineTextField = z.infer<
  typeof PreviewAppFormLayoutPutSingleLineTextFieldSchema
>

export const PreviewAppFormLayoutPutMultipleLineTextFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      innerHeight: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
        })
        .exactOptional(),
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutMultipleLineTextField = z.infer<
  typeof PreviewAppFormLayoutPutMultipleLineTextFieldSchema
>

export const PreviewAppFormLayoutPutMultipleCheckFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutMultipleCheckField = z.infer<
  typeof PreviewAppFormLayoutPutMultipleCheckFieldSchema
>

export const PreviewAppFormLayoutPutSingleCheckFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutSingleCheckField = z.infer<
  typeof PreviewAppFormLayoutPutSingleCheckFieldSchema
>

export const PreviewAppFormLayoutPutSingleSelectFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutSingleSelectField = z.infer<
  typeof PreviewAppFormLayoutPutSingleSelectFieldSchema
>

export const PreviewAppFormLayoutPutMultipleSelectFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutMultipleSelectField = z.infer<
  typeof PreviewAppFormLayoutPutMultipleSelectFieldSchema
>

export const PreviewAppFormLayoutPutTimeFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutTimeField = z.infer<
  typeof PreviewAppFormLayoutPutTimeFieldSchema
>

export const PreviewAppFormLayoutPutUserSelectFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutUserSelectField = z.infer<
  typeof PreviewAppFormLayoutPutUserSelectFieldSchema
>

export const PreviewAppFormLayoutPutLinkFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutLinkField = z.infer<
  typeof PreviewAppFormLayoutPutLinkFieldSchema
>

export const PreviewAppFormLayoutPutLookupFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutLookupField = z.infer<
  typeof PreviewAppFormLayoutPutLookupFieldSchema
>

export const PreviewAppFormLayoutPutReferenceTableFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutReferenceTableField = z.infer<
  typeof PreviewAppFormLayoutPutReferenceTableFieldSchema
>

export const PreviewAppFormLayoutPutSpacerFieldSchema = z.object({
  elementId: z
    .string()
    .max(64)
    .meta({
      description:
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    })
    .exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
      height: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The height of the field in pixels, including the height of the field name.\nOnly Blank space fields can use this parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutSpacerField = z.infer<
  typeof PreviewAppFormLayoutPutSpacerFieldSchema
>

export const PreviewAppFormLayoutPutHrFieldSchema = z.object({
  elementId: z
    .string()
    .max(64)
    .meta({
      description:
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    })
    .exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutHrField = z.infer<typeof PreviewAppFormLayoutPutHrFieldSchema>

export const PreviewAppFormLayoutPutRecordIdFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutRecordIdField = z.infer<
  typeof PreviewAppFormLayoutPutRecordIdFieldSchema
>

export const PreviewAppFormLayoutPutModifierFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutModifierField = z.infer<
  typeof PreviewAppFormLayoutPutModifierFieldSchema
>

export const PreviewAppFormLayoutPutModifiedAtFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutModifiedAtField = z.infer<
  typeof PreviewAppFormLayoutPutModifiedAtFieldSchema
>

export const PreviewAppFormLayoutPutRowSchema = z.object({
  fields: z
    .array(
      z.union([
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
    )
    .meta({ description: 'The list of fields in the row.' }),
  type: z
    .enum(['ROW', 'SUBTABLE', 'GROUP'])
    .meta({
      description:
        'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    }),
})

export type PreviewAppFormLayoutPutRow = z.infer<typeof PreviewAppFormLayoutPutRowSchema>

export const PreviewAppFormLayoutPutGroupRowSchema = z.object({
  layout: z
    .array(PreviewAppFormLayoutPutRowSchema)
    .meta({
      description:
        'A list of field layouts for each row inside a Group field.\nThe parameters for this are the same for the `layout` property.',
    })
    .exactOptional(),
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
    }),
  type: z
    .enum(['ROW', 'SUBTABLE', 'GROUP'])
    .meta({
      description:
        'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    }),
})

export type PreviewAppFormLayoutPutGroupRow = z.infer<typeof PreviewAppFormLayoutPutGroupRowSchema>

export const PreviewAppFormLayoutPutSubtableRowSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
    }),
  fields: z
    .array(
      z.union([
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
    )
    .meta({ description: 'The list of fields in the row.' }),
  type: z
    .enum(['ROW', 'SUBTABLE', 'GROUP'])
    .meta({
      description:
        'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    }),
})

export type PreviewAppFormLayoutPutSubtableRow = z.infer<
  typeof PreviewAppFormLayoutPutSubtableRowSchema
>

export const PreviewAppNotificationsGeneralGetNotificationSchema = z.object({
  recordEdited: z.boolean().exactOptional(),
  recordAdded: z.boolean().exactOptional(),
  statusChanged: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
  fileImported: z.boolean().exactOptional(),
  commentAdded: z.boolean().exactOptional(),
})

export type PreviewAppNotificationsGeneralGetNotification = z.infer<
  typeof PreviewAppNotificationsGeneralGetNotificationSchema
>

export const PreviewAppNotificationsGeneralPutNotificationSchema = z.object({
  recordEdited: z
    .boolean()
    .meta({
      description:
        'Option to notify the entity when a record is edited.\n- `true`: Notify when a record is edited\n- `false`: Do not notify when a record is edited\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordAdded: z
    .boolean()
    .meta({
      description:
        'Option to notify the entity when a record is added.\n- `true`: Notify when a record is added\n- `false`: Do not notify when a record is added\nIf ignored, this value is false.',
    })
    .exactOptional(),
  statusChanged: z
    .boolean()
    .meta({
      description:
        'Option to notify the entity when a status is changed.\n- `true`: Notify when a status is changed\n- `false`: Do not notify when a status is changed\nIf ignored, this value is false.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the General Notification settings\n- `false`: Affiliated departments do not inherit the General Notification settings\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the General Notification settings are configured to.\nSpecify the field code if the **notifications[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
        }),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the General Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
        }),
    })
    .meta({
      description:
        'An object containing data of the entity the General Notification settings are configured to.\nRequired when specifying the **notifications** parameter.',
    }),
  fileImported: z
    .boolean()
    .meta({
      description:
        'Option to notify the entity when a file is imported.\n- `true`: Notify when a file is imported\n- `false`: Do not notify when a file is imported\nIf ignored, this value is false.',
    })
    .exactOptional(),
  commentAdded: z
    .boolean()
    .meta({
      description:
        'Option to notify the entity when a comment is posted.\n- `true`: Notify when a comment is posted\n- `false`: Do not notify when a comment is posted\nIf ignored, this value is false.',
    })
    .exactOptional(),
})

export type PreviewAppNotificationsGeneralPutNotification = z.infer<
  typeof PreviewAppNotificationsGeneralPutNotificationSchema
>

export const PreviewAppNotificationsPerRecordGetTargetSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppNotificationsPerRecordGetTarget = z.infer<
  typeof PreviewAppNotificationsPerRecordGetTargetSchema
>

export const PreviewAppNotificationsPerRecordGetNotificationSchema = z.object({
  filterCond: z.string().exactOptional(),
  title: z.string().exactOptional(),
  targets: z.array(PreviewAppNotificationsPerRecordGetTargetSchema).exactOptional(),
})

export type PreviewAppNotificationsPerRecordGetNotification = z.infer<
  typeof PreviewAppNotificationsPerRecordGetNotificationSchema
>

export const PreviewAppNotificationsPerRecordPutTargetSchema = z.object({
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Per Record Notification settings\n- `false`: Affiliated departments do not inherit the Per Record Notification settings\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the Per Record Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
        }),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the Per Record Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
        }),
    })
    .meta({
      description:
        'An object containing entity details per recipient of the Per Record Notification.\nRequired when specifying the **notifications** parameter.',
    }),
})

export type PreviewAppNotificationsPerRecordPutTarget = z.infer<
  typeof PreviewAppNotificationsPerRecordPutTargetSchema
>

export const PreviewAppNotificationsPerRecordPutNotificationSchema = z.object({
  filterCond: z
    .string()
    .meta({
      description:
        "The record's filter condition in query string format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nRequired when specifying the **notifications** parameter.",
    }),
  title: z
    .string()
    .max(100)
    .meta({
      description:
        'The notification subject saved under "Summary".\nIf ignored, the notification subject will be an empty string.',
    })
    .exactOptional(),
  targets: z
    .array(PreviewAppNotificationsPerRecordPutTargetSchema)
    .meta({
      description:
        'An array of objects containing the recipients of the Per Record Notification.\nIf the array is empty, the Per Record Notification will not have a recipient.\nRequired when specifying the **notifications** parameter.',
    }),
})

export type PreviewAppNotificationsPerRecordPutNotification = z.infer<
  typeof PreviewAppNotificationsPerRecordPutNotificationSchema
>

export const PreviewAppNotificationsReminderGetTimingRelativeSchema = z.object({
  hoursLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  code: z.string().exactOptional(),
  daysLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PreviewAppNotificationsReminderGetTimingRelative = z.infer<
  typeof PreviewAppNotificationsReminderGetTimingRelativeSchema
>

export const PreviewAppNotificationsReminderGetTimingAbsoluteSchema = z.object({
  code: z.string().exactOptional(),
  time: z.string().exactOptional(),
  daysLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PreviewAppNotificationsReminderGetTimingAbsolute = z.infer<
  typeof PreviewAppNotificationsReminderGetTimingAbsoluteSchema
>

export const PreviewAppNotificationsReminderGetTargetSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppNotificationsReminderGetTarget = z.infer<
  typeof PreviewAppNotificationsReminderGetTargetSchema
>

export const PreviewAppNotificationsReminderGetNotificationSchema = z.object({
  timing: z
    .union([
      PreviewAppNotificationsReminderGetTimingRelativeSchema,
      PreviewAppNotificationsReminderGetTimingAbsoluteSchema,
    ])
    .exactOptional(),
  filterCond: z.string().exactOptional(),
  title: z.string().exactOptional(),
  targets: z.array(PreviewAppNotificationsReminderGetTargetSchema).exactOptional(),
})

export type PreviewAppNotificationsReminderGetNotification = z.infer<
  typeof PreviewAppNotificationsReminderGetNotificationSchema
>

export const PreviewAppNotificationsReminderPutTimingRelativeSchema = z.object({
  hoursLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The number of hours after the **notifications[].timing.code** datetime shifted by **daysLater** when the Reminder notification is sent.\nInput a negative value for the number of hours before the **notifications[].timing.code** datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.time** parameter.',
    }),
  code: z
    .string()
    .meta({
      description:
        "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
    }),
  daysLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
    }),
})

export type PreviewAppNotificationsReminderPutTimingRelative = z.infer<
  typeof PreviewAppNotificationsReminderPutTimingRelativeSchema
>

export const PreviewAppNotificationsReminderPutTimingAbsoluteSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
    }),
  time: z
    .string()
    .meta({
      description:
        'The time when the Reminder notification is sent.\nInput the time in **HH:MM** format.\nMM must be "00", "10", "20", "30", "40" or "50".\nExamples: "09:00", "14:30", or "23:50"\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.hoursLater** parameter.',
    }),
  daysLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
    }),
})

export type PreviewAppNotificationsReminderPutTimingAbsolute = z.infer<
  typeof PreviewAppNotificationsReminderPutTimingAbsoluteSchema
>

export const PreviewAppNotificationsReminderPutTargetSchema = z.object({
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Reminder Notification settings\n- `false`: Affiliated departments do not inherit the Reminder Notification settings\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the Reminder Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, the login name is preceded by **guest/**.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
        }),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the Reminder Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
        }),
    })
    .meta({
      description:
        'An object containing entity details per recipient of the Reminder Notification.\nRequired when specifying the **notifications[].targets** parameter.',
    }),
})

export type PreviewAppNotificationsReminderPutTarget = z.infer<
  typeof PreviewAppNotificationsReminderPutTargetSchema
>

export const PreviewAppNotificationsReminderPutNotificationSchema = z.object({
  timing: z
    .union([
      PreviewAppNotificationsReminderPutTimingRelativeSchema,
      PreviewAppNotificationsReminderPutTimingAbsoluteSchema,
    ])
    .meta({
      description:
        "An object containing the Reminder notification's timing.\nRequired when specifying the **notifications** parameter.",
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The record\'s filter condition in query string format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nThe following cases will have the same result:\n- "All records" is specified.\n- "null" is specified.\n- An empty string is specified.\n- The parameter is ignored.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
    })
    .exactOptional(),
  title: z
    .string()
    .max(100)
    .meta({
      description:
        'The notification subject that is saved under "Summary".\nThe maximum limit is 100 characters.\nIf ignored, the notification subject will be an empty string.',
    })
    .exactOptional(),
  targets: z
    .array(PreviewAppNotificationsReminderPutTargetSchema)
    .meta({
      description:
        'An array of objects containing the recipients of the Reminder Notification.\nRequired when specifying the **notifications** parameter.',
    }),
})

export type PreviewAppNotificationsReminderPutNotification = z.infer<
  typeof PreviewAppNotificationsReminderPutNotificationSchema
>

export const PreviewAppPluginsGetPluginFormSchema = z.object({
  name: z.string().exactOptional(),
  id: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppPluginsGetPluginForm = z.infer<typeof PreviewAppPluginsGetPluginFormSchema>

export const PreviewAppReportsGetFieldAggregationSchema = z.object({
  code: z.string().exactOptional(),
  type: z.enum(['SUM', 'AVERAGE', 'MAX', 'MIN']).exactOptional(),
})

export type PreviewAppReportsGetFieldAggregation = z.infer<
  typeof PreviewAppReportsGetFieldAggregationSchema
>

export const PreviewAppReportsGetGroupSchema = z.object({ code: z.string().exactOptional() })

export type PreviewAppReportsGetGroup = z.infer<typeof PreviewAppReportsGetGroupSchema>

export const PreviewAppReportsGetGroupDateSchema = z.object({
  code: z.string().exactOptional(),
  per: z.enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY']).exactOptional(),
})

export type PreviewAppReportsGetGroupDate = z.infer<typeof PreviewAppReportsGetGroupDateSchema>

export const PreviewAppReportsGetGroupDateTimeSchema = z.object({
  code: z.string().exactOptional(),
  per: z.enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE']).exactOptional(),
})

export type PreviewAppReportsGetGroupDateTime = z.infer<
  typeof PreviewAppReportsGetGroupDateTimeSchema
>

export const PreviewAppReportsGetGroupTimeSchema = z.object({
  code: z.string().exactOptional(),
  per: z.enum(['HOUR', 'MINUTE']).exactOptional(),
})

export type PreviewAppReportsGetGroupTime = z.infer<typeof PreviewAppReportsGetGroupTimeSchema>

export const PreviewAppReportsGetPeriodDaySchema = z.object({
  time: z.string().exactOptional(),
  every: z.literal('DAY').exactOptional(),
})

export type PreviewAppReportsGetPeriodDay = z.infer<typeof PreviewAppReportsGetPeriodDaySchema>

export const PreviewAppReportsGetPeriodHourSchema = z.object({
  every: z.literal('HOUR').exactOptional(),
  minute: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PreviewAppReportsGetPeriodHour = z.infer<typeof PreviewAppReportsGetPeriodHourSchema>

export const PreviewAppReportsGetPeriodMonthSchema = z.object({
  dayOfMonth: z.string().exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('MONTH').exactOptional(),
})

export type PreviewAppReportsGetPeriodMonth = z.infer<typeof PreviewAppReportsGetPeriodMonthSchema>

export const PreviewAppReportsGetPeriodQuarterSchema = z.object({
  dayOfMonth: z.string().exactOptional(),
  pattern: z.enum(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC']).exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('QUARTER').exactOptional(),
})

export type PreviewAppReportsGetPeriodQuarter = z.infer<
  typeof PreviewAppReportsGetPeriodQuarterSchema
>

export const PreviewAppReportsGetPeriodWeekSchema = z.object({
  dayOfWeek: z
    .enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'])
    .exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('WEEK').exactOptional(),
})

export type PreviewAppReportsGetPeriodWeek = z.infer<typeof PreviewAppReportsGetPeriodWeekSchema>

export const PreviewAppReportsGetPeriodYearSchema = z.object({
  month: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dayOfMonth: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('YEAR').exactOptional(),
})

export type PreviewAppReportsGetPeriodYear = z.infer<typeof PreviewAppReportsGetPeriodYearSchema>

export const PreviewAppReportsGetRecordAggregationSchema = z.object({
  type: z.literal('COUNT').exactOptional(),
})

export type PreviewAppReportsGetRecordAggregation = z.infer<
  typeof PreviewAppReportsGetRecordAggregationSchema
>

export const PreviewAppReportsGetSortSchema = z.object({
  by: z.enum(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3']).exactOptional(),
  order: z.enum(['ASC', 'DESC']).exactOptional(),
})

export type PreviewAppReportsGetSort = z.infer<typeof PreviewAppReportsGetSortSchema>

export const PreviewAppReportsGetReportSchema = z.object({
  periodicReport: z
    .object({
      period: z
        .union([
          PreviewAppReportsGetPeriodYearSchema,
          PreviewAppReportsGetPeriodQuarterSchema,
          PreviewAppReportsGetPeriodMonthSchema,
          PreviewAppReportsGetPeriodWeekSchema,
          PreviewAppReportsGetPeriodDaySchema,
          PreviewAppReportsGetPeriodHourSchema,
        ])
        .exactOptional(),
      active: z.boolean().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  chartType: z
    .enum(['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'])
    .exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  groups: z
    .array(
      z.union([
        PreviewAppReportsGetGroupSchema,
        PreviewAppReportsGetGroupDateTimeSchema,
        PreviewAppReportsGetGroupDateSchema,
        PreviewAppReportsGetGroupTimeSchema,
      ]),
    )
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  filterCond: z.string().exactOptional(),
  aggregations: z
    .array(
      z.union([
        PreviewAppReportsGetRecordAggregationSchema,
        PreviewAppReportsGetFieldAggregationSchema,
      ]),
    )
    .exactOptional(),
  sorts: z.array(PreviewAppReportsGetSortSchema).exactOptional(),
})

export type PreviewAppReportsGetReport = z.infer<typeof PreviewAppReportsGetReportSchema>

export const PreviewAppReportsGetReportWithChartModeSchema = z.object({
  periodicReport: z
    .object({
      period: z
        .union([
          PreviewAppReportsGetPeriodYearSchema,
          PreviewAppReportsGetPeriodQuarterSchema,
          PreviewAppReportsGetPeriodMonthSchema,
          PreviewAppReportsGetPeriodWeekSchema,
          PreviewAppReportsGetPeriodDaySchema,
          PreviewAppReportsGetPeriodHourSchema,
        ])
        .exactOptional(),
      active: z.boolean().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  chartType: z
    .enum(['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'])
    .exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  groups: z
    .array(
      z.union([
        PreviewAppReportsGetGroupSchema,
        PreviewAppReportsGetGroupDateTimeSchema,
        PreviewAppReportsGetGroupDateSchema,
        PreviewAppReportsGetGroupTimeSchema,
      ]),
    )
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  chartMode: z.enum(['NORMAL', 'STACKED', 'PERCENTAGE']).exactOptional(),
  filterCond: z.string().exactOptional(),
  aggregations: z
    .array(
      z.union([
        PreviewAppReportsGetRecordAggregationSchema,
        PreviewAppReportsGetFieldAggregationSchema,
      ]),
    )
    .exactOptional(),
  sorts: z.array(PreviewAppReportsGetSortSchema).exactOptional(),
})

export type PreviewAppReportsGetReportWithChartMode = z.infer<
  typeof PreviewAppReportsGetReportWithChartModeSchema
>

export const PreviewAppReportsPutFieldAggregationSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The field code of the field to be used in the "Function" option.\nElements with **type** set to **SUM** or **AVERAGE** can specify the following fields:\n- **Number** fields\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nElements with **type** set to **MAX** or **MIN** can specify the following fields:\n- **Number** field\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Date & time) within tables\n- **Calculated** fields (Date) within tables\n- **Calculated** fields (Time) within tables\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Date** fields within tables\n- **Date and time** fields within tables\n- **Time** fields within tables\n- **Created datetime** fields within tables\n- **Updated datetime** fields within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nRequired for each element of the **reports.{graphname}.aggregations** parameter, except for elements with **type** set to **COUNT**.',
    }),
  type: z
    .enum(['SUM', 'AVERAGE', 'MAX', 'MIN'])
    .meta({
      description:
        'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
    }),
})

export type PreviewAppReportsPutFieldAggregation = z.infer<
  typeof PreviewAppReportsPutFieldAggregationSchema
>

export const PreviewAppReportsPutGroupSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The field code of the field used to determine the "Group by" option.\nRequired when specifying the **reports.{graphname}.groups** parameter.',
    }),
  per: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE'])
    .meta({
      description:
        'The time unit used for the "Group by" option.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\n- **MINUTE**: by the minute\nThe following time units ​​can be specified for each field type set to **reports.{graphname}.groups[].code**:\n- Created datetime: All values\n- Updated datetime: All values\n- Date and time: All values\n- Date: **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**\n- Time: **HOUR** or **MINUTE**\nRequired if one of the fields above is specified in **reports.{graphname}.groups[].code**.',
    })
    .exactOptional(),
})

export type PreviewAppReportsPutGroup = z.infer<typeof PreviewAppReportsPutGroupSchema>

export const PreviewAppReportsPutPeriodDaySchema = z.object({
  time: z
    .string()
    .meta({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
  every: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'])
    .meta({
      description:
        'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    }),
})

export type PreviewAppReportsPutPeriodDay = z.infer<typeof PreviewAppReportsPutPeriodDaySchema>

export const PreviewAppReportsPutPeriodHourSchema = z.object({
  every: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'])
    .meta({
      description:
        'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    }),
  minute: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The minute when the hourly Periodic Report will be generated.\nSet as "0", "10", "20", "30", "40" or "50".\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **HOUR**.',
    }),
})

export type PreviewAppReportsPutPeriodHour = z.infer<typeof PreviewAppReportsPutPeriodHourSchema>

export const PreviewAppReportsPutPeriodYearSchema = z.object({
  month: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The month when the Periodic Report will be generated.\nSpecify the month as an integer, ranging from 1 (January) to 12 (December).\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**.',
    }),
  dayOfMonth: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    }),
  time: z
    .string()
    .meta({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
  every: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'])
    .meta({
      description:
        'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    }),
})

export type PreviewAppReportsPutPeriodYear = z.infer<typeof PreviewAppReportsPutPeriodYearSchema>

export const PreviewAppReportsPutPeriodQuarterSchema = z.object({
  dayOfMonth: z
    .string()
    .meta({
      description:
        'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    }),
  pattern: z
    .enum(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC'])
    .meta({
      description:
        'The months when the quarterly Periodic Report will be generated.\n- **JAN_APR_JUL_OCT**: January, April, July, October\n- **FEB_MAY_AUG_NOV**: February, May, August, November\n- **MAR_JUN_SEP_DEC**: March, June, September, December\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER**.',
    }),
  time: z
    .string()
    .meta({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
  every: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'])
    .meta({
      description:
        'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    }),
})

export type PreviewAppReportsPutPeriodQuarter = z.infer<
  typeof PreviewAppReportsPutPeriodQuarterSchema
>

export const PreviewAppReportsPutPeriodMonthSchema = z.object({
  dayOfMonth: z
    .string()
    .meta({
      description:
        'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    }),
  time: z
    .string()
    .meta({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
  every: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'])
    .meta({
      description:
        'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    }),
})

export type PreviewAppReportsPutPeriodMonth = z.infer<typeof PreviewAppReportsPutPeriodMonthSchema>

export const PreviewAppReportsPutPeriodWeekSchema = z.object({
  dayOfWeek: z
    .enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'])
    .meta({
      description:
        'The day of the week when the Periodic Report will be generated.\n- **SUNDAY**\n- **MONDAY**\n- **TUESDAY**\n- **WEDNESDAY**\n- **THURSDAY**\n- **FRIDAY**\n- **SATURDAY**\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **WEEK**.',
    }),
  time: z
    .string()
    .meta({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
  every: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'])
    .meta({
      description:
        'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    }),
})

export type PreviewAppReportsPutPeriodWeek = z.infer<typeof PreviewAppReportsPutPeriodWeekSchema>

export const PreviewAppReportsPutPeriodicReportSchema = z
  .object({
    period: z
      .union([
        PreviewAppReportsPutPeriodYearSchema,
        PreviewAppReportsPutPeriodQuarterSchema,
        PreviewAppReportsPutPeriodMonthSchema,
        PreviewAppReportsPutPeriodWeekSchema,
        PreviewAppReportsPutPeriodDaySchema,
        PreviewAppReportsPutPeriodHourSchema,
      ])
      .meta({
        description:
          'An object containing the "Period" options.\nWhen updating the Periodic Report, either ignore this parameter or keep the parameters the same. Otherwise, an error will be returned.\nRequired when adding a new graph.',
      })
      .exactOptional(),
    active: z
      .boolean()
      .meta({
        description:
          'The activation status of the "Periodic Reports" option.\n- `true`: Active\n- `false`: Inactive\nIf this parameter is ignored when creating a new Periodic Report, this value is set to true.\nIf this parameter is ignored when updating an existing Periodic Report, this value is not updated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing the "Periodic Reports" options.\nIf the "Periodic Reports" option is active, no graph settings can be updated except for the following:\n- **reports.{graphname}.name**\n- **reports.{graphname}.index**\n- **reports.{graphname}.periodicReport.active**\nIf this parameter is ignored, no changes will be made to the "Periodic Reports" options.',
  })

export type PreviewAppReportsPutPeriodicReport = z.infer<
  typeof PreviewAppReportsPutPeriodicReportSchema
>

export const PreviewAppReportsPutRecordAggregationSchema = z.object({
  type: z
    .literal('COUNT')
    .meta({
      description:
        'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
    }),
})

export type PreviewAppReportsPutRecordAggregation = z.infer<
  typeof PreviewAppReportsPutRecordAggregationSchema
>

export const PreviewAppReportsPutSortSchema = z.object({
  by: z
    .enum(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3'])
    .meta({
      description:
        'How the graph is sorted.\n- **TOTAL**: Total\n- **GROUP1**: Level 1\n- **GROUP2**: Level 2\n- **GROUP3**: Level 3\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
    }),
  order: z
    .enum(['ASC', 'DESC'])
    .meta({
      description:
        'The order of sorting.\n- **ASC**: Ascending order\n- **DESC**: Descending order\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
    }),
})

export type PreviewAppReportsPutSort = z.infer<typeof PreviewAppReportsPutSortSchema>

export const PreviewAppReportsPutReportSchema = z.object({
  periodicReport: PreviewAppReportsPutPeriodicReportSchema.exactOptional(),
  chartType: z
    .enum(['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'])
    .meta({
      description:
        'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
    }),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
    })
    .exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
    }),
  groups: z
    .array(PreviewAppReportsPutGroupSchema)
    .meta({
      description:
        'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
    })
    .exactOptional(),
  filterCond: z
    .string()
    .meta({
      description:
        'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
    })
    .exactOptional(),
  aggregations: z
    .array(
      z.union([
        PreviewAppReportsPutRecordAggregationSchema,
        PreviewAppReportsPutFieldAggregationSchema,
      ]),
    )
    .meta({
      description:
        'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
    })
    .exactOptional(),
  sorts: z
    .array(PreviewAppReportsPutSortSchema)
    .meta({
      description:
        'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
    })
    .exactOptional(),
})

export type PreviewAppReportsPutReport = z.infer<typeof PreviewAppReportsPutReportSchema>

export const PreviewAppReportsPutReportResultSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PreviewAppReportsPutReportResult = z.infer<
  typeof PreviewAppReportsPutReportResultSchema
>

export const PreviewAppReportsPutReportWithChartModeSchema = z.object({
  periodicReport: PreviewAppReportsPutPeriodicReportSchema.exactOptional(),
  chartType: z
    .enum(['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'])
    .meta({
      description:
        'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
    }),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
    })
    .exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
    }),
  groups: z
    .array(PreviewAppReportsPutGroupSchema)
    .meta({
      description:
        'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
    })
    .exactOptional(),
  chartMode: z
    .enum(['NORMAL', 'STACKED', 'PERCENTAGE'])
    .meta({
      description:
        'The display mode of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **NORMAL**: Clustered graph or Non-stacked graph\n- **STACKED**: Stacked graph\n- **PERCENTAGE**: 100% stacked graph\nIf the **reports.{graphname}.chartType** parameter is set to **BAR** or **COLUMN**, **NORMAL** refers to "Clustered graph" display mode.\nIf the **reports.{graphname}.chartType** parameter is set to **AREA** or **SPLINE_AREA**, **NORMAL** refers to "Non-stacked graph" display mode.\nRequired when the **reports.{graphname}.chartType** parameter is set to **BAR**, **COLUMN**, **AREA**, or **SPLINE_AREA**.',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
    })
    .exactOptional(),
  aggregations: z
    .array(
      z.union([
        PreviewAppReportsPutRecordAggregationSchema,
        PreviewAppReportsPutFieldAggregationSchema,
      ]),
    )
    .meta({
      description:
        'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
    })
    .exactOptional(),
  sorts: z
    .array(PreviewAppReportsPutSortSchema)
    .meta({
      description:
        'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
    })
    .exactOptional(),
})

export type PreviewAppReportsPutReportWithChartMode = z.infer<
  typeof PreviewAppReportsPutReportWithChartModeSchema
>

export const PreviewAppSettingsGetIconFileFormSchema = z.object({
  file: z.object({
    size: z.string().exactOptional(),
    name: z.string().exactOptional(),
    fileKey: z.string(),
    contentType: z.string().exactOptional(),
  }),
  type: z.enum(['FILE', 'PRESET']),
})

export type PreviewAppSettingsGetIconFileForm = z.infer<
  typeof PreviewAppSettingsGetIconFileFormSchema
>

export const PreviewAppSettingsGetIconPresetFormSchema = z.object({
  type: z.enum(['FILE', 'PRESET']),
  key: z.enum([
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

export type PreviewAppSettingsGetIconPresetForm = z.infer<
  typeof PreviewAppSettingsGetIconPresetFormSchema
>

export const PreviewAppSettingsGetNumberPrecisionSchema = z.object({
  roundingMode: z.enum(['HALF_EVEN', 'UP', 'DOWN']).exactOptional(),
  decimalPlaces: z.string().exactOptional(),
  digits: z.string().exactOptional(),
})

export type PreviewAppSettingsGetNumberPrecision = z.infer<
  typeof PreviewAppSettingsGetNumberPrecisionSchema
>

export const PreviewAppSettingsGetTitleFieldSchema = z.object({
  code: z.string().exactOptional(),
  selectionMode: z.enum(['AUTO', 'MANUAL']),
})

export type PreviewAppSettingsGetTitleField = z.infer<typeof PreviewAppSettingsGetTitleFieldSchema>

export const PreviewAppSettingsPutIconFileFormSchema = z.object({
  file: z
    .object({
      size: z.string().exactOptional(),
      name: z.string().exactOptional(),
      fileKey: z
        .string()
        .meta({
          description:
            'The fileKey of the icon.\nTo attach a file, specify the fileKey responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nThe maximum file size limit is 800KB.\nRequired, if the `icon.type` parameter is set as `FILE`.',
        }),
      contentType: z.string().exactOptional(),
    })
    .meta({
      description:
        'An object containing information of uploaded icon files.\nRequired, if the `icon.type` parameter is set as `FILE`.',
    }),
  type: z
    .enum(['FILE', 'PRESET'])
    .meta({
      description:
        'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
    }),
})

export type PreviewAppSettingsPutIconFileForm = z.infer<
  typeof PreviewAppSettingsPutIconFileFormSchema
>

export const PreviewAppSettingsPutIconPresetFormSchema = z.object({
  type: z
    .enum(['FILE', 'PRESET'])
    .meta({
      description:
        'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
    }),
  key: z
    .enum([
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
    ])
    .meta({
      description:
        'The key identifier of the icon.\nRequired, if the `icon.type` parameter is set as `PRESET`.\nPreset icons have key identifiers that can be obtained using the following API:\n[Get General Settings](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-general-settings/)',
    }),
})

export type PreviewAppSettingsPutIconPresetForm = z.infer<
  typeof PreviewAppSettingsPutIconPresetFormSchema
>

export const PreviewAppSettingsPutNumberPrecisionSchema = z.object({
  roundingMode: z
    .enum(['HALF_EVEN', 'UP', 'DOWN'])
    .meta({
      description:
        'The **Rounding** setting\n- `HALF_EVEN`: Round to nearest even number\n- `UP`: Round up\n- `DOWN`: Round down',
    })
    .exactOptional(),
  decimalPlaces: z
    .number()
    .meta({
      description:
        'The **Number of Decimal Places to Round** setting.\nSpecify an integer from 0 to 10.',
    })
    .exactOptional(),
  digits: z
    .number()
    .meta({
      description: 'The **Total Number of Digits** setting.\nSpecify an integer from 1 to 30.',
    })
    .exactOptional(),
})

export type PreviewAppSettingsPutNumberPrecision = z.infer<
  typeof PreviewAppSettingsPutNumberPrecisionSchema
>

export const PreviewAppSettingsPutTitleFieldSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The field code of the field used as the title of the record. Required, if `MANUAL` is set for the `titleField.selectionMode` parameter.',
    })
    .exactOptional(),
  selectionMode: z
    .enum(['AUTO', 'MANUAL'])
    .meta({
      description:
        'The option of **The field to be used as the record title** settings.\n- `AUTO`: The **Set automatically** option.\n- `MANUAL`: The **Set manually** option.\nRequired if `titleField` is specified.',
    }),
})

export type PreviewAppSettingsPutTitleField = z.infer<typeof PreviewAppSettingsPutTitleFieldSchema>

export const PreviewAppStatusGetExecutableUserEntityFormSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppStatusGetExecutableUserEntityForm = z.infer<
  typeof PreviewAppStatusGetExecutableUserEntityFormSchema
>

export const PreviewAppStatusGetActionFormSchema = z.object({
  name: z.string().exactOptional(),
  executableUser: z
    .object({
      entities: z.array(PreviewAppStatusGetExecutableUserEntityFormSchema).exactOptional(),
    })
    .exactOptional(),
  from: z.string().exactOptional(),
  to: z.string().exactOptional(),
  filterCond: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type PreviewAppStatusGetActionForm = z.infer<typeof PreviewAppStatusGetActionFormSchema>

export const PreviewAppStatusGetAssigneeEntityFormSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().nullable().exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY', 'CREATOR', 'CUSTOM_FIELD'])
        .exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppStatusGetAssigneeEntityForm = z.infer<
  typeof PreviewAppStatusGetAssigneeEntityFormSchema
>

export const PreviewAppStatusGetStateFormSchema = z.object({
  instructions: z.string().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  assignee: z
    .object({
      entities: z.array(PreviewAppStatusGetAssigneeEntityFormSchema).exactOptional(),
      type: z.enum(['ONE', 'ALL', 'ANY']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppStatusGetStateForm = z.infer<typeof PreviewAppStatusGetStateFormSchema>

export const PreviewAppStatusPutExecutableUserEntityFormSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z.object({
    code: z.string().exactOptional(),
    type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
  }),
})

export type PreviewAppStatusPutExecutableUserEntityForm = z.infer<
  typeof PreviewAppStatusPutExecutableUserEntityFormSchema
>

export const PreviewAppStatusPutActionFormSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        'The Action name.\nThe maximum length is 64 characters.\nRequired, if setting the `actions` parameter.',
    }),
  executableUser: z
    .object({ entities: z.array(PreviewAppStatusPutExecutableUserEntityFormSchema) })
    .exactOptional(),
  from: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        'The Status name before taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
    }),
  to: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        'The Status name after taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The branch criteria of the action, specified as a query.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
    })
    .exactOptional(),
  type: z.enum(['PRIMARY', 'SECONDARY']).exactOptional(),
})

export type PreviewAppStatusPutActionForm = z.infer<typeof PreviewAppStatusPutActionFormSchema>

export const PreviewAppStatusPutAssigneeEntityFormSchema = z.object({
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The **Include affiliated departments** settings of the department.\n- `true`: Affiliated departments are included as Assignees\n- `false`: Affiliated departments are not included as Assignees\nIf omitted, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            "The code of the Assignee.\nTo specify guest space users, add the string `guest/` before the guest's log in name.\nIf `FIELD_ENTITY` is specified for the `entity.type`, state the field code of the following fields:\n- Created by\n- Updated by\n- User selection\n- Department selection\n- Group selection\nIf `CUSTOM_FIELD` is specified for `entity.type`, state the field code of the Custom Field.\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nIf `CREATOR` is specified for `entity.type`, ignore this parameter.",
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY', 'CREATOR', 'CUSTOM_FIELD'])
        .meta({
          description:
            'The entity type of the Assignee.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User/Group/Department selection field\n- `CREATOR`: Created by field\n- `CUSTOM_FIELD`: A Custom Field\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nRequired, for each entity stated.\nDepartments cannot be specified in guest space Apps.',
        }),
    })
    .meta({
      description:
        'An object containing user data of the Assignees.\nRequired, if setting the `entities` parameter.',
    }),
})

export type PreviewAppStatusPutAssigneeEntityForm = z.infer<
  typeof PreviewAppStatusPutAssigneeEntityFormSchema
>

export const PreviewAppStatusPutStateFormSchema = z
  .object({
    instructions: z
      .string()
      .max(10000)
      .meta({
        description:
          'The assignee instructions of the status.\nThe maximum limit is 10,000 characters.\nIf ignored, the following applies:\n- Updating an existing status: The current instructions are not changed.\n- Adding a new status: An empty string is set.',
      })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          'The status name.\nThe maximum length is 64 characters.\nRequired, if stating a new status for `{status_name}`. In this case, state the same value used for `{status_name}`.',
      })
      .exactOptional(),
    index: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The display order (ascending from 0) of the Status, when listed with the other statuses. Required, if setting the `{status_name}` parameter.',
      }),
    assignee: z
      .object({
        entities: z
          .array(PreviewAppStatusPutAssigneeEntityFormSchema)
          .meta({
            description:
              'An array listing data of the Assignees.\nRequired, if setting the `{status_name}.assignee` parameter.',
          }),
        type: z
          .enum(['ONE', 'ALL', 'ANY'])
          .meta({
            description:
              'The Assignee List type of the Status.\n- `ONE` : User chooses one assignee from the list to take action\n- `ALL` : All Assignees in the list must take action\n- `ANY` : One assignee in the list must take action\nRequired, if setting the `{status_name}.assignee` parameter.',
          }),
      })
      .meta({ description: 'An object containing data of the Assignee settings.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing the settings of each status.\n- To add a new status, specify a status name that does not exist.\n- To update a status, specify the name of the status to be updated.\n- To delete a status, omit it from `states`.\nA new status cannot be added as the first status. To change the first status, rename the existing one.',
  })

export type PreviewAppStatusPutStateForm = z.infer<typeof PreviewAppStatusPutStateFormSchema>

export const PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema = z.object({
  date: z.string().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  title: z.string().exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type PreviewAppViewsGetBuiltinCalendarViewOutputForm = z.infer<
  typeof PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema
>

export const PreviewAppViewsGetBuiltinListViewOutputFormSchema = z.object({
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  fields: z.array(z.string()).exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type PreviewAppViewsGetBuiltinListViewOutputForm = z.infer<
  typeof PreviewAppViewsGetBuiltinListViewOutputFormSchema
>

export const PreviewAppViewsGetCalendarViewOutputFormSchema = z.object({
  date: z.string().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  title: z.string().exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
})

export type PreviewAppViewsGetCalendarViewOutputForm = z.infer<
  typeof PreviewAppViewsGetCalendarViewOutputFormSchema
>

export const PreviewAppViewsGetCustomViewOutputFormSchema = z.object({
  pager: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  html: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
  device: z.enum(['DESKTOP', 'ANY']).exactOptional(),
})

export type PreviewAppViewsGetCustomViewOutputForm = z.infer<
  typeof PreviewAppViewsGetCustomViewOutputFormSchema
>

export const PreviewAppViewsGetListViewOutputFormSchema = z.object({
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  fields: z.array(z.string()).exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
})

export type PreviewAppViewsGetListViewOutputForm = z.infer<
  typeof PreviewAppViewsGetListViewOutputFormSchema
>

export const PreviewAppViewsPutCalendarViewFormSchema = z.object({
  date: z
    .string()
    .meta({
      description:
        'Used for Calendar Views.\nThe field to be used as the **Date Field** of the Calendar View.\nSpecify a date type field by their field code.\nIf ignored, the Updated datetime field will be set.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
    })
    .exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    }),
  sort: z
    .string()
    .meta({
      description:
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({
      description:
        'Used for Calendar views.\nThe field to be used as the **Title Field** of the Calendar View.\nSpecify a text type field by their field code.\nIf ignored, the Record number field will be set.',
    })
    .exactOptional(),
  type: z
    .enum(['LIST', 'CALENDAR', 'CUSTOM'])
    .meta({
      description:
        'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
    })
    .exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type PreviewAppViewsPutCalendarViewForm = z.infer<
  typeof PreviewAppViewsPutCalendarViewFormSchema
>

export const PreviewAppViewsPutCustomViewFormSchema = z.object({
  pager: z
    .boolean()
    .meta({
      description:
        'Used for Custom Views.\nThe pagination settings.\nSpecify one of the following:\n- `true`: Enable (default)\n- `false`: Disable',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
    })
    .exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    }),
  html: z
    .string()
    .meta({ description: 'Used for Custom Views.\nThe HTML code to set for the Custom View.' })
    .exactOptional(),
  sort: z
    .string()
    .meta({
      description:
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    })
    .exactOptional(),
  type: z
    .enum(['LIST', 'CALENDAR', 'CUSTOM'])
    .meta({
      description:
        'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
    })
    .exactOptional(),
  device: z
    .enum(['DESKTOP', 'ANY'])
    .meta({
      description:
        'Used for Custom Views.\nThe scope of where the view is displayed.\nIf this parameter is not specified, the default is `DESKTOP`. If view settings are updated without specifying this parameter, this parameter does not change.\n- `DESKTOP`: Display only on desktop\n- `ANY`: Display on both desktop and mobile',
    })
    .exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type PreviewAppViewsPutCustomViewForm = z.infer<
  typeof PreviewAppViewsPutCustomViewFormSchema
>

export const PreviewAppViewsPutListViewFormSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
    })
    .exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    }),
  sort: z
    .string()
    .meta({
      description:
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    })
    .exactOptional(),
  fields: z
    .array(z.string())
    .meta({
      description:
        'Used for List Views.\nThe list of fields to be displayed in the list. Specify fields by their field codes.\nThis parameter is required, if adding a new List View.',
    })
    .exactOptional(),
  type: z
    .enum(['LIST', 'CALENDAR', 'CUSTOM'])
    .meta({
      description:
        'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
    })
    .exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type PreviewAppViewsPutListViewForm = z.infer<typeof PreviewAppViewsPutListViewFormSchema>

export const PreviewAppViewsPutResultSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PreviewAppViewsPutResult = z.infer<typeof PreviewAppViewsPutResultSchema>

export const PreviewFieldAclGetEntityRightSchema = z.object({
  accessibility: z.enum(['WRITE', 'READ', 'NONE']).exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewFieldAclGetEntityRight = z.infer<typeof PreviewFieldAclGetEntityRightSchema>

export const PreviewFieldAclGetRightSchema = z.object({
  code: z.string().exactOptional(),
  entities: z.array(PreviewFieldAclGetEntityRightSchema).exactOptional(),
})

export type PreviewFieldAclGetRight = z.infer<typeof PreviewFieldAclGetRightSchema>

export const PreviewFieldAclPutFieldRightEntitySchema = z.object({
  accessibility: z
    .enum(['WRITE', 'READ', 'NONE'])
    .meta({
      description:
        'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
    }),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
        }),
    })
    .meta({ description: 'An object containing data of the entity the permission is granted to.' }),
})

export type PreviewFieldAclPutFieldRightEntity = z.infer<
  typeof PreviewFieldAclPutFieldRightEntitySchema
>

export const PreviewFieldAclPutRightSchema = z.object({
  code: z.string().meta({ description: 'The field code of the field to set permissions around.' }),
  entities: z
    .array(PreviewFieldAclPutFieldRightEntitySchema)
    .meta({
      description:
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
})

export type PreviewFieldAclPutRight = z.infer<typeof PreviewFieldAclPutRightSchema>

export const PreviewFormGetBultinPropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type PreviewFormGetBultinProperties = z.infer<typeof PreviewFormGetBultinPropertiesSchema>

export const PreviewFormGetCalcSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  unit: z.string().nullable().exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().exactOptional(),
  format: z
    .enum(['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'])
    .exactOptional(),
  unitPosition: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetCalcSimpleProperties = z.infer<
  typeof PreviewFormGetCalcSimplePropertiesSchema
>

export const PreviewFormGetDateSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  defaultExpression: z.string().nullable().exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetDateSimpleProperties = z.infer<
  typeof PreviewFormGetDateSimplePropertiesSchema
>

export const PreviewFormGetDatetimeSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  defaultExpression: z.string().nullable().exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetDatetimeSimpleProperties = z.infer<
  typeof PreviewFormGetDatetimeSimplePropertiesSchema
>

export const PreviewFormGetDecimalSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  maxValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  unitPosition: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
  minValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unit: z.string().nullable().exactOptional(),
  unique: z.boolean().exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  digit: z.boolean().exactOptional(),
})

export type PreviewFormGetDecimalSimpleProperties = z.infer<
  typeof PreviewFormGetDecimalSimplePropertiesSchema
>

export const PreviewFormGetEditorSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetEditorSimpleProperties = z.infer<
  typeof PreviewFormGetEditorSimplePropertiesSchema
>

export const PreviewFormGetFileSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetFileSimpleProperties = z.infer<
  typeof PreviewFormGetFileSimplePropertiesSchema
>

export const PreviewFormGetGroupSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetGroupSelectSimpleProperties = z.infer<
  typeof PreviewFormGetGroupSelectSimplePropertiesSchema
>

export const PreviewFormGetLabelPropertiesSchema = z.object({
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type PreviewFormGetLabelProperties = z.infer<typeof PreviewFormGetLabelPropertiesSchema>

export const PreviewFormGetLayoutPropertiesSchema = z.object({
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type PreviewFormGetLayoutProperties = z.infer<typeof PreviewFormGetLayoutPropertiesSchema>

export const PreviewFormGetLinkSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  protocol: z.enum(['WEB', 'CALL', 'MAIL']).exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetLinkSimpleProperties = z.infer<
  typeof PreviewFormGetLinkSimplePropertiesSchema
>

export const PreviewFormGetLookupSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  relatedApp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetLookupSimpleProperties = z.infer<
  typeof PreviewFormGetLookupSimplePropertiesSchema
>

export const PreviewFormGetMultipleLineTextSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetMultipleLineTextSimpleProperties = z.infer<
  typeof PreviewFormGetMultipleLineTextSimplePropertiesSchema
>

export const PreviewFormGetMultipleSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.array(z.string()).nullable().exactOptional(),
  options: z.array(z.string()).exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetMultipleSelectSimpleProperties = z.infer<
  typeof PreviewFormGetMultipleSelectSimplePropertiesSchema
>

export const PreviewFormGetOrganizationSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetOrganizationSelectSimpleProperties = z.infer<
  typeof PreviewFormGetOrganizationSelectSimplePropertiesSchema
>

export const PreviewFormGetReferenceTableLayoutPropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  relatedApp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type PreviewFormGetReferenceTableLayoutProperties = z.infer<
  typeof PreviewFormGetReferenceTableLayoutPropertiesSchema
>

export const PreviewFormGetSingleLineTextSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetSingleLineTextSimpleProperties = z.infer<
  typeof PreviewFormGetSingleLineTextSimplePropertiesSchema
>

export const PreviewFormGetSingleSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  options: z.array(z.string()).exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetSingleSelectSimpleProperties = z.infer<
  typeof PreviewFormGetSingleSelectSimplePropertiesSchema
>

export const PreviewFormGetSpacerPropertiesSchema = z.object({
  elementId: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type PreviewFormGetSpacerProperties = z.infer<typeof PreviewFormGetSpacerPropertiesSchema>

export const PreviewFormGetTimeSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  defaultExpression: z.string().nullable().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetTimeSimpleProperties = z.infer<
  typeof PreviewFormGetTimeSimplePropertiesSchema
>

export const PreviewFormGetUserSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetUserSelectSimpleProperties = z.infer<
  typeof PreviewFormGetUserSelectSimplePropertiesSchema
>

type PreviewFormGetSubTableLayoutPropertiesType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: (
    | z.infer<typeof PreviewFormGetLayoutPropertiesSchema>
    | z.infer<typeof PreviewFormGetLabelPropertiesSchema>
    | z.infer<typeof PreviewFormGetBultinPropertiesSchema>
    | z.infer<typeof PreviewFormGetCalcSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetDateSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetDatetimeSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetDecimalSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetEditorSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetFileSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetLinkSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetMultipleLineTextSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetMultipleSelectSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetSingleLineTextSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetSingleSelectSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetTimeSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetUserSelectSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetOrganizationSelectSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetGroupSelectSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetLookupSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetReferenceTableLayoutPropertiesSchema>
    | PreviewFormGetSubTableLayoutPropertiesType
    | z.infer<typeof PreviewFormGetSpacerPropertiesSchema>
  )[]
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
}

export const PreviewFormGetSubTableLayoutPropertiesSchema: z.ZodType<PreviewFormGetSubTableLayoutPropertiesType> =
  z.object({
    noLabel: z.boolean().exactOptional(),
    code: z.string().exactOptional(),
    label: z.string().exactOptional(),
    fields: z
      .array(
        z.union([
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
          z.lazy(() => PreviewFormGetSubTableLayoutPropertiesSchema),
          PreviewFormGetSpacerPropertiesSchema,
        ]),
      )
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .exactOptional(),
  })

export type PreviewFormGetSubTableLayoutProperties = z.infer<
  typeof PreviewFormGetSubTableLayoutPropertiesSchema
>

export const PreviewRecordAclGetEntityRightSchema = z.object({
  viewable: z.boolean().exactOptional(),
  editable: z.boolean().exactOptional(),
  deletable: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewRecordAclGetEntityRight = z.infer<typeof PreviewRecordAclGetEntityRightSchema>

export const PreviewRecordAclGetRightSchema = z.object({
  entities: z.array(PreviewRecordAclGetEntityRightSchema).exactOptional(),
  filterCond: z.string().exactOptional(),
})

export type PreviewRecordAclGetRight = z.infer<typeof PreviewRecordAclGetRightSchema>

export const PreviewRecordAclPutEntityRightFormSchema = z.object({
  viewable: z
    .boolean()
    .meta({
      description:
        'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
    })
    .exactOptional(),
  editable: z
    .boolean()
    .meta({
      description:
        'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    })
    .exactOptional(),
  deletable: z
    .boolean()
    .meta({
      description:
        'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
        }),
    })
    .meta({
      description: 'An object containing data of the entity the permissions are granted to.',
    }),
})

export type PreviewRecordAclPutEntityRightForm = z.infer<
  typeof PreviewRecordAclPutEntityRightFormSchema
>

export const PreviewRecordAclPutRightFormSchema = z.object({
  entities: z
    .array(PreviewRecordAclPutEntityRightFormSchema)
    .meta({
      description:
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
    })
    .exactOptional(),
})

export type PreviewRecordAclPutRightForm = z.infer<typeof PreviewRecordAclPutRightFormSchema>

export const RadioButtonSimpleValueSchema = z
  .object({ type: z.literal('RADIO_BUTTON'), value: z.string().exactOptional() })
  .meta({ description: 'Radio button', examples: [{ type: 'RADIO_BUTTON', value: 'Choice 3' }] })

export type RadioButtonSimpleValue = z.infer<typeof RadioButtonSimpleValueSchema>

export const RawRecordIdSimpleValueSchema = z
  .object({ type: z.literal('__ID__'), value: z.string().exactOptional() })
  .meta({ description: 'Record ID', examples: [{ type: '__ID__', value: '3' }] })

export type RawRecordIdSimpleValue = z.infer<typeof RawRecordIdSimpleValueSchema>

export const RecordAclGetEntityRightSchema = z.object({
  viewable: z.boolean().exactOptional(),
  editable: z.boolean().exactOptional(),
  deletable: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type RecordAclGetEntityRight = z.infer<typeof RecordAclGetEntityRightSchema>

export const RecordAclGetRightSchema = z.object({
  entities: z.array(RecordAclGetEntityRightSchema).exactOptional(),
  filterCond: z.string().exactOptional(),
})

export type RecordAclGetRight = z.infer<typeof RecordAclGetRightSchema>

export const RecordAclPutEntityRightFormSchema = z.object({
  viewable: z
    .boolean()
    .meta({
      description:
        'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
    })
    .exactOptional(),
  editable: z
    .boolean()
    .meta({
      description:
        'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    })
    .exactOptional(),
  deletable: z
    .boolean()
    .meta({
      description:
        'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
        }),
    })
    .meta({
      description: 'An object containing data of the entity the permissions are granted to.',
    }),
})

export type RecordAclPutEntityRightForm = z.infer<typeof RecordAclPutEntityRightFormSchema>

export const RecordAclPutRightFormSchema = z.object({
  entities: z
    .array(RecordAclPutEntityRightFormSchema)
    .meta({
      description:
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
    })
    .exactOptional(),
})

export type RecordAclPutRightForm = z.infer<typeof RecordAclPutRightFormSchema>

export const RecordCommentPostMentionFormSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The code of the user, group or organization that will be mentioned.\nThe maximum number of mentions is 10.\nMentioned users will be displayed at the start of the comment text when the API succeeds.\nWhen specifying a guest user as the recipient, the `code` parameter must include the prefix `guest/` followed by the login email address.',
    }),
  type: z
    .enum(['USER', 'ORGANIZATION', 'GROUP'])
    .meta({
      description:
        'The type of the mentioned target.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department',
    }),
})

export type RecordCommentPostMentionForm = z.infer<typeof RecordCommentPostMentionFormSchema>

export const RecordCommentsGetMentionOutputFormSchema = z.object({
  code: z.string().exactOptional(),
  type: z.enum(['USER', 'ORGANIZATION', 'GROUP']).exactOptional(),
})

export type RecordCommentsGetMentionOutputForm = z.infer<
  typeof RecordCommentsGetMentionOutputFormSchema
>

export const RecordCommentsGetCommentOutputFormSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  creator: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  mentions: z.array(RecordCommentsGetMentionOutputFormSchema).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  text: z.string().exactOptional(),
})

export type RecordCommentsGetCommentOutputForm = z.infer<
  typeof RecordCommentsGetCommentOutputFormSchema
>

export const RecordIdSimpleValueSchema = z
  .object({ type: z.literal('RECORD_NUMBER'), value: z.string().exactOptional() })
  .meta({ description: 'Record number', examples: [{ type: 'RECORD_NUMBER', value: '7' }] })

export type RecordIdSimpleValue = z.infer<typeof RecordIdSimpleValueSchema>

export const RevisionSimpleValueSchema = z
  .object({ type: z.literal('__REVISION__'), value: z.string().exactOptional() })
  .meta({ description: 'Revision', examples: [{ type: '__REVISION__', value: '9' }] })

export type RevisionSimpleValue = z.infer<typeof RevisionSimpleValueSchema>

export const SingleLineTextSimpleValueSchema = z
  .object({ type: z.literal('SINGLE_LINE_TEXT'), value: z.string().exactOptional() })
  .meta({ description: 'Text', examples: [{ type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone' }] })

export type SingleLineTextSimpleValue = z.infer<typeof SingleLineTextSimpleValueSchema>

export const SingleSelectSimpleValueSchema = z
  .object({ type: z.literal('DROP_DOWN'), value: z.string().nullable().exactOptional() })
  .meta({ description: 'Drop-down', examples: [{ type: 'DROP_DOWN', value: 'Choice 1' }] })

export type SingleSelectSimpleValue = z.infer<typeof SingleSelectSimpleValueSchema>

export const StatusAssigneeSimpleValueSchema = z
  .object({ type: z.literal('STATUS_ASSIGNEE'), value: z.array(UserEntitySimpleValueSchema) })
  .meta({
    description: 'Assignee (Assignee of the process management status)',
    examples: [{ type: 'STATUS_ASSIGNEE', value: [{ code: 'john-d', name: 'John Doe' }] }],
  })

export type StatusAssigneeSimpleValue = z.infer<typeof StatusAssigneeSimpleValueSchema>

export const StatusSimpleValueSchema = z
  .object({ type: z.literal('STATUS'), value: z.string().exactOptional() })
  .meta({
    description: 'Status (Process management status)',
    examples: [{ type: 'STATUS', value: 'Not started' }],
  })

export type StatusSimpleValue = z.infer<typeof StatusSimpleValueSchema>

export const TimeSimpleValueSchema = z
  .object({ type: z.literal('TIME'), value: z.string().nullable().exactOptional() })
  .meta({ description: 'Time', examples: [{ type: 'TIME', value: '09:00' }] })

export type TimeSimpleValue = z.infer<typeof TimeSimpleValueSchema>

export const UserSelectSimpleValueSchema = z
  .object({ type: z.literal('USER_SELECT'), value: z.array(UserEntitySimpleValueSchema) })
  .meta({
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
  })

export type UserSelectSimpleValue = z.infer<typeof UserSelectSimpleValueSchema>

type RecordObjectType =
  | z.infer<typeof CalcSimpleValueSchema>
  | z.infer<typeof CategorySimpleValueSchema>
  | z.infer<typeof CheckBoxSimpleValueSchema>
  | z.infer<typeof CreatedTimeSimpleValueSchema>
  | z.infer<typeof CreatorSimpleValueSchema>
  | z.infer<typeof DateSimpleValueSchema>
  | z.infer<typeof DatetimeSimpleValueSchema>
  | z.infer<typeof DecimalSimpleValueSchema>
  | z.infer<typeof EditorSimpleValueSchema>
  | z.infer<typeof FileSimpleValueSchema>
  | z.infer<typeof GroupSelectSimpleValueSchema>
  | z.infer<typeof LinkSimpleValueSchema>
  | z.infer<typeof ModifiedAtSimpleValueSchema>
  | z.infer<typeof ModifierSimpleValueSchema>
  | z.infer<typeof MultipleLineTextSimpleValueSchema>
  | z.infer<typeof MultipleSelectSimpleValueSchema>
  | z.infer<typeof OrganizationSelectSimpleValueSchema>
  | z.infer<typeof RadioButtonSimpleValueSchema>
  | z.infer<typeof RawRecordIdSimpleValueSchema>
  | z.infer<typeof RecordIdSimpleValueSchema>
  | z.infer<typeof RevisionSimpleValueSchema>
  | z.infer<typeof SimpleTableValueSchema>
  | z.infer<typeof SingleLineTextSimpleValueSchema>
  | z.infer<typeof SingleSelectSimpleValueSchema>
  | z.infer<typeof StatusAssigneeSimpleValueSchema>
  | z.infer<typeof StatusSimpleValueSchema>
  | z.infer<typeof TimeSimpleValueSchema>
  | z.infer<typeof UserSelectSimpleValueSchema>

export const RecordObjectSchema: z.ZodType<RecordObjectType> = z.xor([
  z.intersection(CalcSimpleValueSchema, z.object({ type: z.literal('CALC') })),
  z.intersection(CategorySimpleValueSchema, z.object({ type: z.literal('CATEGORY') })),
  z.intersection(CheckBoxSimpleValueSchema, z.object({ type: z.literal('CHECK_BOX') })),
  z.intersection(CreatedTimeSimpleValueSchema, z.object({ type: z.literal('CREATED_TIME') })),
  z.intersection(CreatorSimpleValueSchema, z.object({ type: z.literal('CREATOR') })),
  z.intersection(DateSimpleValueSchema, z.object({ type: z.literal('DATE') })),
  z.intersection(DatetimeSimpleValueSchema, z.object({ type: z.literal('DATETIME') })),
  z.intersection(DecimalSimpleValueSchema, z.object({ type: z.literal('NUMBER') })),
  z.intersection(EditorSimpleValueSchema, z.object({ type: z.literal('RICH_TEXT') })),
  z.intersection(FileSimpleValueSchema, z.object({ type: z.literal('FILE') })),
  z.intersection(GroupSelectSimpleValueSchema, z.object({ type: z.literal('GROUP_SELECT') })),
  z.intersection(LinkSimpleValueSchema, z.object({ type: z.literal('LINK') })),
  z.intersection(ModifiedAtSimpleValueSchema, z.object({ type: z.literal('UPDATED_TIME') })),
  z.intersection(ModifierSimpleValueSchema, z.object({ type: z.literal('MODIFIER') })),
  z.intersection(
    MultipleLineTextSimpleValueSchema,
    z.object({ type: z.literal('MULTI_LINE_TEXT') }),
  ),
  z.intersection(MultipleSelectSimpleValueSchema, z.object({ type: z.literal('MULTI_SELECT') })),
  z.intersection(
    OrganizationSelectSimpleValueSchema,
    z.object({ type: z.literal('ORGANIZATION_SELECT') }),
  ),
  z.intersection(RadioButtonSimpleValueSchema, z.object({ type: z.literal('RADIO_BUTTON') })),
  z.intersection(RawRecordIdSimpleValueSchema, z.object({ type: z.literal('__ID__') })),
  z.intersection(RecordIdSimpleValueSchema, z.object({ type: z.literal('RECORD_NUMBER') })),
  z.intersection(RevisionSimpleValueSchema, z.object({ type: z.literal('__REVISION__') })),
  z.intersection(
    z.lazy(() => SimpleTableValueSchema),
    z.object({ type: z.literal('SUBTABLE') }),
  ),
  z.intersection(
    SingleLineTextSimpleValueSchema,
    z.object({ type: z.literal('SINGLE_LINE_TEXT') }),
  ),
  z.intersection(SingleSelectSimpleValueSchema, z.object({ type: z.literal('DROP_DOWN') })),
  z.intersection(StatusAssigneeSimpleValueSchema, z.object({ type: z.literal('STATUS_ASSIGNEE') })),
  z.intersection(StatusSimpleValueSchema, z.object({ type: z.literal('STATUS') })),
  z.intersection(TimeSimpleValueSchema, z.object({ type: z.literal('TIME') })),
  z.intersection(UserSelectSimpleValueSchema, z.object({ type: z.literal('USER_SELECT') })),
])

export type RecordObject = z.infer<typeof RecordObjectSchema>

type SimpleTableValueType = { type: 'SUBTABLE'; value?: z.infer<typeof SimpleRowValueSchema>[] }

export const SimpleTableValueSchema: z.ZodType<SimpleTableValueType> = z
  .object({
    type: z.literal('SUBTABLE'),
    value: z.array(z.lazy(() => SimpleRowValueSchema)).exactOptional(),
  })
  .meta({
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
  })

export type SimpleTableValue = z.infer<typeof SimpleTableValueSchema>

type SimpleRowValueType = {
  id?: string
  value?: { [key: string]: z.infer<typeof RecordObjectSchema> }
}

export const SimpleRowValueSchema: z.ZodType<SimpleRowValueType> = z.object({
  id: z.string().exactOptional(),
  value: z
    .record(
      z.string(),
      z.lazy(() => RecordObjectSchema),
    )
    .exactOptional(),
})

export type SimpleRowValue = z.infer<typeof SimpleRowValueSchema>

export const RecordPutUpdateKeySchema = z.object({
  field: z
    .string()
    .meta({
      description: 'The field code of the unique key.\nRequired, if _updateKey_ will be specified.',
    }),
  value: z
    .string()
    .max(64)
    .meta({
      description: 'The value of the unique key.\nRequired, if _updateKey_ will be specified.',
    }),
})

export type RecordPutUpdateKey = z.infer<typeof RecordPutUpdateKeySchema>

export const RecordsAclEvaluateGetFieldSchema = z.object({
  viewable: z.boolean().exactOptional(),
  editable: z.boolean().exactOptional(),
})

export type RecordsAclEvaluateGetField = z.infer<typeof RecordsAclEvaluateGetFieldSchema>

export const RecordsAclEvaluateGetRightSchema = z.object({
  record: z
    .object({
      viewable: z.boolean().exactOptional(),
      editable: z.boolean().exactOptional(),
      deletable: z.boolean().exactOptional(),
    })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  fields: z.record(z.string(), RecordsAclEvaluateGetFieldSchema).exactOptional(),
})

export type RecordsAclEvaluateGetRight = z.infer<typeof RecordsAclEvaluateGetRightSchema>

export const RecordsPutRecordBeanSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z.string().exactOptional(),
})

export type RecordsPutRecordBean = z.infer<typeof RecordsPutRecordBeanSchema>

export const RecordsPutUpdateKeySchema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          'The field code of the unique key. Required, if `updateKey` will be specified.',
      }),
    value: z
      .string()
      .max(64)
      .meta({
        description: 'The value of the unique key. Required, if `updateKey` will be specified.',
      }),
  })
  .meta({
    description:
      'The unique key of the record to be updated. Required, if `id` will not be specified.\nFields that can be specified:\n- Text fields, with the **Prohibit duplicate values** option turned on\n- Number fields, with the **Prohibit duplicate values** option turned on\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record',
  })

export type RecordsPutUpdateKey = z.infer<typeof RecordsPutUpdateKeySchema>

export const RecordsPutRecordFormSchema = z.object({
  updateKey: RecordsPutUpdateKeySchema.exactOptional(),
  record: z
    .record(z.string(), RecordWritableObjectSchema)
    .meta({
      description:
        'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
    })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The Record ID of the record to be updated. Required, if `updateKey` will not be specified.\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record. The specified ID will be ignored, and a new ID will be set to the new record.',
    })
    .exactOptional(),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The expected revision number. If the value does not match, an error will occur and all records will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
    })
    .exactOptional(),
})

export type RecordsPutRecordForm = z.infer<typeof RecordsPutRecordFormSchema>

export const RecordsPutUpsertRecordBeanSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  operation: z.enum(['INSERT', 'UPDATE']).exactOptional(),
  revision: z.string().exactOptional(),
})

export type RecordsPutUpsertRecordBean = z.infer<typeof RecordsPutUpsertRecordBeanSchema>

export const RecordsStatusPutRecordsStatusPutFormRecordSchema = z.object({
  action: z
    .string()
    .meta({
      description:
        'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
    }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Record ID.' }),
  assignee: z
    .string()
    .meta({ description: "The next Assignee. Specify the Assignee's log in name." })
    .exactOptional(),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
    })
    .exactOptional(),
})

export type RecordsStatusPutRecordsStatusPutFormRecord = z.infer<
  typeof RecordsStatusPutRecordsStatusPutFormRecordSchema
>

export const RecordsStatusPutRecordsStatusPutOutputFormRecordSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z.string().exactOptional(),
})

export type RecordsStatusPutRecordsStatusPutOutputFormRecord = z.infer<
  typeof RecordsStatusPutRecordsStatusPutOutputFormRecordSchema
>

export const SearchPostFieldSchema = z.object({
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
})

export type SearchPostField = z.infer<typeof SearchPostFieldSchema>

export const SearchPostHitSchema = z.object({
  messageComment: z
    .object({
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      recipient: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      commentId: z.string().exactOptional(),
    })
    .exactOptional(),
  attachment: z
    .object({
      createdAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .nullable()
        .exactOptional(),
      name: z.string().exactOptional(),
      fileKey: z.string().exactOptional(),
      attachedTo: z
        .enum(['RECORD', 'SPACE', 'THREAD', 'THREAD_COMMENT', 'PEOPLE_COMMENT', 'MESSAGE_COMMENT'])
        .exactOptional(),
    })
    .exactOptional(),
  snippets: z.array(z.string()).exactOptional(),
  record: z
    .object({
      recordId: z.string().exactOptional(),
      spaceName: z.string().nullable().exactOptional(),
      recordTitle: z.string().exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      spaceId: z.string().nullable().exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .nullable()
        .exactOptional(),
      matchedFields: z.array(SearchPostFieldSchema).exactOptional(),
      appName: z.string().exactOptional(),
      appId: z.string().exactOptional(),
    })
    .exactOptional(),
  threadComment: z
    .object({
      spaceName: z.string().exactOptional(),
      threadId: z.string().exactOptional(),
      spaceId: z.string().exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      replyId: z.string().nullable().exactOptional(),
      commentId: z.string().exactOptional(),
      threadName: z.string().exactOptional(),
    })
    .exactOptional(),
  peopleComment: z
    .object({
      owner: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      replyId: z.string().nullable().exactOptional(),
      commentId: z.string().exactOptional(),
    })
    .exactOptional(),
  recordComment: z
    .object({
      recordId: z.string().exactOptional(),
      spaceName: z.string().nullable().exactOptional(),
      recordTitle: z.string().exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      spaceId: z.string().nullable().exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      appName: z.string().exactOptional(),
      appId: z.string().exactOptional(),
      commentId: z.string().exactOptional(),
    })
    .exactOptional(),
  thread: z
    .object({
      spaceName: z.string().exactOptional(),
      threadId: z.string().exactOptional(),
      spaceId: z.string().exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      threadName: z.string().exactOptional(),
    })
    .exactOptional(),
  type: z
    .enum([
      'RECORD',
      'RECORD_COMMENT',
      'SPACE',
      'THREAD',
      'THREAD_COMMENT',
      'PEOPLE_COMMENT',
      'MESSAGE_COMMENT',
      'ATTACHMENT',
    ])
    .exactOptional(),
  url: z.string().exactOptional(),
  space: z
    .object({
      spaceName: z.string().exactOptional(),
      spaceId: z.string().exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SearchPostHit = z.infer<typeof SearchPostHitSchema>

export const SearchPostQueryFormSchema = z.object({
  keywords: z
    .array(z.string())
    .meta({
      description:
        'An array of keywords.\nSpecify between 1 and 20 keywords.\nEach keyword must be between 1 and 50 characters.\nThe maximum limit is 20 keywords across the entire `query`. The request will fail if this limit is exceeded.',
    }),
  operator: z
    .enum(['AND', 'OR', 'NOT'])
    .meta({
      description:
        'How the search condition is evaluated.\nSpecify one of the following values:\n- `AND`: Returns data that contains all keywords.\n- `OR`: Returns data that contains any of the keywords.\n- `NOT`: Returns data that does not contain the keywords.\nThe search result will be empty if `query` contains no conditions that use `AND` or `OR`.',
    }),
})

export type SearchPostQueryForm = z.infer<typeof SearchPostQueryFormSchema>

export const SearchPostScopeFormSchema = z.object({
  codes: z
    .array(z.string())
    .meta({
      description:
        'The log in names of users.\nThe maximum limit is 20 log in names.\nIf `scopes[].scope` is `PEOPLE` or `MESSAGE`, specify the log in names of People owners or Message partners. This limits the search scope to those People or Messages. If ignored, all People or all Messages are searched.\nThis parameter cannot be specified if `scopes[].scope` is `APP` or `SPACE`.',
    })
    .exactOptional(),
  scope: z
    .enum(['SPACE', 'APP', 'PEOPLE', 'MESSAGE'])
    .meta({
      description:
        'The type of search scope.\nSpecify one of the following values:\n- `APP`: Apps\n- `SPACE`: Spaces\n- `PEOPLE`: People\n- `MESSAGE`: Messages\nRequired if `scopes` is specified.',
    }),
  ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({
      description:
        'The App IDs or Space IDs.\nThe maximum limit is 20 IDs.\nIf `scopes[].scope` is `APP` or `SPACE`, specify App IDs or Space IDs to limit the search scope to those Apps or Spaces. If ignored, all Apps or all Spaces are searched.\nThis parameter cannot be specified if `scopes[].scope` is `PEOPLE` or `MESSAGE`.',
    })
    .exactOptional(),
})

export type SearchPostScopeForm = z.infer<typeof SearchPostScopeFormSchema>

export const SpaceGetAttachedAppSchema = z.object({
  threadId: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  creator: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  code: z.string().exactOptional(),
  modifiedAt: z.iso.datetime({ offset: true }).exactOptional(),
  appId: z.string().exactOptional(),
  modifier: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
})

export type SpaceGetAttachedApp = z.infer<typeof SpaceGetAttachedAppSchema>

export const SpaceMembersGetGroupBeanSchema = z.object({
  isAdmin: z.boolean().exactOptional(),
  entity: z
    .object({ code: z.string().exactOptional(), type: z.string().exactOptional() })
    .exactOptional(),
})

export type SpaceMembersGetGroupBean = z.infer<typeof SpaceMembersGetGroupBeanSchema>

export const SpaceMembersGetOrganizationBeanSchema = z.object({
  isAdmin: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({ code: z.string().exactOptional(), type: z.string().exactOptional() })
    .exactOptional(),
})

export type SpaceMembersGetOrganizationBean = z.infer<typeof SpaceMembersGetOrganizationBeanSchema>

export const SpaceMembersGetUserBeanSchema = z.object({
  isImplicit: z.boolean().exactOptional(),
  isAdmin: z.boolean().exactOptional(),
  entity: z
    .object({ code: z.string().exactOptional(), type: z.string().exactOptional() })
    .exactOptional(),
})

export type SpaceMembersGetUserBean = z.infer<typeof SpaceMembersGetUserBeanSchema>

export const SpaceMembersPutMemberFormSchema = z.object({
  isAdmin: z
    .boolean()
    .meta({
      description:
        'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The "Include Affiliated Departments" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z.string().meta({ description: 'The code of the entity.' }),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION'])
        .meta({
          description:
            'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
        }),
    })
    .meta({
      description: 'The entity information of the Space member.\nGuest users cannot be specified.',
    }),
})

export type SpaceMembersPutMemberForm = z.infer<typeof SpaceMembersPutMemberFormSchema>

export const SpacesStatisticsGetSpaceFormSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  creator: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  isGuest: z.boolean().exactOptional(),
  modifiedAt: z.iso.datetime({ offset: true }).exactOptional(),
  memberCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  modifier: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  name: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  isPrivate: z.boolean().exactOptional(),
  administratorCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SpacesStatisticsGetSpaceForm = z.infer<typeof SpacesStatisticsGetSpaceFormSchema>

export const SpaceThreadCommentPostFileFormSchema = z.object({
  width: z
    .string()
    .meta({
      description:
        'A width can be specified if the attachment file is an image.\nThe minimum is 100, and the maximum is 750.\nIf this parameter is ignored, the original width will be set (this width is the same size as the size when "Original" is chosen when adding an image to a thread via GUI). This parameter is ignored if the file is not an image.',
    })
    .exactOptional(),
  fileKey: z
    .string()
    .meta({
      description:
        'The fileKey of the attachment file.\nfileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.',
    }),
})

export type SpaceThreadCommentPostFileForm = z.infer<typeof SpaceThreadCommentPostFileFormSchema>

export const SpaceThreadCommentPostMentionFormSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The code of the user, group or department that will be mentioned.\nThe maximum number of mentions is 10.\nThe mentioned users will be placed in front of the comment text in the output.',
    }),
  type: z
    .enum(['USER', 'ORGANIZATION', 'GROUP'])
    .meta({
      description:
        'The entity type of the mentioned target.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department',
    }),
})

export type SpaceThreadCommentPostMentionForm = z.infer<
  typeof SpaceThreadCommentPostMentionFormSchema
>

export const TemplateSpacePostMemberFormSchema = z.object({
  isAdmin: z
    .boolean()
    .meta({
      description:
        'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is `false`.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The "**Include Affiliated Departments**" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is `false`.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z.string().meta({ description: 'The code of the entity.' }),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION'])
        .meta({
          description:
            'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
        }),
    })
    .meta({
      description: 'The entity information of the Space member.\nGuest users cannot be specified.',
    }),
})

export type TemplateSpacePostMemberForm = z.infer<typeof TemplateSpacePostMemberFormSchema>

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
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    threadId: z.string().nullable(),
    spaceId: z.string().nullable(),
    createdAt: z.iso.datetime({ offset: true }),
    creator: z.object({ code: z.string().exactOptional(), name: z.string().exactOptional() }),
    code: z.string(),
    modifiedAt: z.iso.datetime({ offset: true }),
    appId: z.string(),
    modifier: z.object({ code: z.string().exactOptional(), name: z.string().exactOptional() }),
    name: z.string(),
    description: z.string(),
  }),
})

export const getKGuestGuestSpaceIdV1AppAclJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    rights: z.array(AppAclGetRightSchema),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1AppAclJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    rights: z
      .array(AppAclPutRightSchema)
      .meta({
        description:
          'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const getKGuestGuestSpaceIdV1AppActionsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    actions: z.record(z.string(), AppActionsGetActionSchema),
    revision: z.string().exactOptional(),
  }),
})

export const getKGuestGuestSpaceIdV1AppAdminNotesJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.string() }),
  response: z.object({
    content: z.string(),
    includeInTemplateAndDuplicates: z.boolean().exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const getKGuestGuestSpaceIdV1AppCustomizeJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    desktop: z
      .object({
        css: z
          .array(
            z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          )
          .exactOptional(),
        js: z
          .array(
            z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          )
          .exactOptional(),
      })
      .exactOptional(),
    scope: z.enum(['ALL', 'ADMIN', 'NONE']).exactOptional(),
    mobile: z
      .object({
        css: z
          .array(
            z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          )
          .exactOptional(),
        js: z
          .array(
            z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          )
          .exactOptional(),
      })
      .exactOptional(),
    revision: z.string(),
  }),
})

export const getKGuestGuestSpaceIdV1AppFormFieldsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    properties: z.record(
      z.string(),
      z.union([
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
    revision: z.string(),
  }),
})

export const getKGuestGuestSpaceIdV1AppFormLayoutJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    layout: z.array(
      z.union([
        AppFormLayoutGetRowSchema,
        AppFormLayoutGetGroupRowSchema,
        AppFormLayoutGetSubtableRowSchema,
      ]),
    ),
    revision: z.string().exactOptional(),
  }),
})

export const postKGuestGuestSpaceIdV1AppMoveJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    space: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
      })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getKGuestGuestSpaceIdV1AppNotificationsGeneralJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    notifyToCommenter: z.boolean().exactOptional(),
    notifications: z.array(AppNotificationsGeneralGetNotificationSchema),
    revision: z.string().exactOptional(),
  }),
})

export const getKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    notifications: z.array(AppNotificationsPerRecordGetNotificationSchema),
    revision: z.string().exactOptional(),
  }),
})

export const getKGuestGuestSpaceIdV1AppNotificationsReminderJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    timezone: z.string().nullable().exactOptional(),
    notifications: z.array(AppNotificationsReminderGetNotificationSchema),
    revision: z.string().exactOptional(),
  }),
})

export const getKGuestGuestSpaceIdV1AppPluginsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['JA', 'EN', 'ZH', 'ES']).exactOptional(),
  }),
  response: z.object({
    plugins: z.array(AppPluginsGetPluginFormSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const getKGuestGuestSpaceIdV1AppReportsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    reports: z.record(
      z.string(),
      z.union([AppReportsGetReportSchema, AppReportsGetReportWithChartModeSchema]),
    ),
    revision: z.string().exactOptional(),
  }),
})

export const getKGuestGuestSpaceIdV1AppSettingsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    enableComments: z.boolean(),
    titleField: AppSettingsGetTitleFieldSchema,
    icon: z.union([AppSettingsGetIconPresetFormSchema, AppSettingsGetIconFileFormSchema]),
    description: z.string().max(10000),
    enableThumbnails: z.boolean(),
    enableDuplicateRecord: z.boolean(),
    revision: z.string(),
    enableInlineRecordEditing: z.boolean(),
    enableBulkDeletion: z.boolean(),
    name: z.string().min(1).max(64),
    theme: z.enum([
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
    firstMonthOfFiscalYear: z.string(),
  }),
})

export const getKGuestGuestSpaceIdV1AppStatusJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    enable: z.boolean().exactOptional(),
    actions: z.array(AppStatusGetActionFormSchema).nullable().exactOptional(),
    states: z.record(z.string(), AppStatusGetStateFormSchema).nullable().exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const getKGuestGuestSpaceIdV1AppViewsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    views: z.record(
      z.string(),
      z.union([
        AppViewsGetBuiltinListViewOutputFormSchema,
        AppViewsGetBuiltinCalendarViewOutputFormSchema,
        AppViewsGetListViewOutputFormSchema,
        AppViewsGetCalendarViewOutputFormSchema,
        AppViewsGetCustomViewOutputFormSchema,
      ]),
    ),
    revision: z.string().exactOptional(),
  }),
})

export const getKGuestGuestSpaceIdV1AppsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    codes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    name: z.string().max(64).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    spaceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ apps: z.array(AppsGetAppWithSpaceIdFormSchema) }),
})

export const getKGuestGuestSpaceIdV1AppsStatisticsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ offset: z.string().exactOptional(), limit: z.string().exactOptional() }),
  response: z.object({ apps: z.array(AppsStatisticsGetAppFormSchema).exactOptional() }),
})

export const postKGuestGuestSpaceIdV1BulkRequestJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    requests: z
      .array(BulkRequestPostRequestFormSchema)
      .meta({ description: 'An array of requests. The maximum number of requests is 20.' }),
  }),
  response: z.object({
    results: z.array(
      z.union([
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
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    rights: z.array(FieldAclGetRightSchema),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1FieldAclJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' })
      .exactOptional(),
    rights: z
      .array(FieldAclPutRightSchema)
      .meta({
        description: 'An array listing data of field permissions. List in order of priority.',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const getKGuestGuestSpaceIdV1FileJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ fileKey: z.string() }),
})

export const postKGuestGuestSpaceIdV1FileJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({ file: z.file() }),
  response: z.object({ fileKey: z.string() }),
})

export const getKGuestGuestSpaceIdV1FormJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    properties: z
      .array(
        z.union([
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
      )
      .exactOptional(),
  }),
})

export const postKGuestGuestSpaceIdV1GuestsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    guests: z
      .array(GuestsPostGuestUserFormSchema)
      .meta({ description: 'A list of Guest user data.' }),
  }),
  response: z.object({}),
})

export const deleteKGuestGuestSpaceIdV1GuestsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    guests: z
      .array(z.email())
      .meta({
        description: 'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
      }),
  }),
  response: z.object({}),
})

export const putKGuestGuestSpaceIdV1PluginJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    fileKey: z
      .string()
      .meta({
        description:
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
      }),
    id: z.string().meta({ description: 'The ID of the plug-in to be updated.' }),
  }),
  response: z.object({ id: z.string().exactOptional(), version: z.string().exactOptional() }),
})

export const postKGuestGuestSpaceIdV1PluginJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    fileKey: z
      .string()
      .meta({
        description:
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
      }),
  }),
  response: z.object({ id: z.string().exactOptional(), version: z.string().exactOptional() }),
})

export const deleteKGuestGuestSpaceIdV1PluginJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({ id: z.string().meta({ description: 'The ID of the plug-in.' }) }),
  response: z.object({}),
})

export const getKGuestGuestSpaceIdV1PluginAppsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    id: z.string(),
  }),
  response: z.object({ apps: z.array(PluginAppsGetAppDtoSchema).exactOptional() }),
})

export const getKGuestGuestSpaceIdV1PluginsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ plugins: z.array(PluginsGetPluginDtoSchema).exactOptional() }),
})

export const getKGuestGuestSpaceIdV1PluginsRequiredJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ offset: z.string().exactOptional(), limit: z.string().exactOptional() }),
  response: z.object({ plugins: z.array(PluginsRequiredGetPluginDtoSchema).exactOptional() }),
})

export const postKGuestGuestSpaceIdV1PreviewAppJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    name: z.string().meta({ description: 'The App name.\nThe maximum length is 64 characters.' }),
    thread: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
      })
      .exactOptional(),
    space: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID of where the App will be created.' })
      .exactOptional(),
  }),
  response: z.object({ app: z.string().exactOptional(), revision: z.string().exactOptional() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppAclJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    rights: z.array(PreviewAppAclGetRightSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewAppAclJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    rights: z
      .array(PreviewAppAclPutRightSchema)
      .meta({
        description:
          'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppActionsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    actions: z.record(z.string(), PreviewAppActionsGetActionSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewAppActionsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    actions: z
      .record(z.string(), PreviewAppActionsPutActionSchema)
      .meta({
        description:
          "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({
    actions: z.record(z.string(), PreviewAppActionsPutActionResultSchema).exactOptional(),
    revision: z.string(),
  }),
})

export const getKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.string() }),
  response: z.object({
    content: z.string().exactOptional(),
    includeInTemplateAndDuplicates: z.boolean().exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    content: z
      .string()
      .max(10000)
      .meta({
        description:
          'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
      })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
      })
      .exactOptional(),
    includeInTemplateAndDuplicates: z
      .string()
      .meta({
        description:
          'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppCustomizeJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    desktop: z
      .object({
        css: z
          .array(
            z.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          )
          .exactOptional(),
        js: z
          .array(
            z.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          )
          .exactOptional(),
      })
      .exactOptional(),
    scope: z.enum(['ALL', 'ADMIN', 'NONE']).exactOptional(),
    mobile: z
      .object({
        css: z
          .array(
            z.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          )
          .exactOptional(),
        js: z
          .array(
            z.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          )
          .exactOptional(),
      })
      .exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewAppCustomizeJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    desktop: z
      .object({
        css: z
          .array(
            z.union([
              PreviewAppCustomizePutUrlContentFormSchema,
              PreviewAppCustomizePutFileContentFormSchema,
            ]),
          )
          .meta({ description: 'An array listing data of CSS files for desktop.' })
          .exactOptional(),
        js: z
          .array(
            z.union([
              PreviewAppCustomizePutUrlContentFormSchema,
              PreviewAppCustomizePutFileContentFormSchema,
            ]),
          )
          .meta({ description: 'An array listing data of JavaScript files.' })
          .exactOptional(),
      })
      .meta({
        description: 'An object containing data of JavaScript and CSS files for the desktop.',
      })
      .exactOptional(),
    scope: z
      .enum(['ALL', 'ADMIN', 'NONE'])
      .meta({
        description:
          'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
      })
      .exactOptional(),
    mobile: z
      .object({
        css: z
          .array(
            z.union([
              PreviewAppCustomizePutUrlContentFormSchema,
              PreviewAppCustomizePutFileContentFormSchema,
            ]),
          )
          .meta({ description: 'An array listing data of CSS files for mobile.' })
          .exactOptional(),
        js: z
          .array(
            z.union([
              PreviewAppCustomizePutUrlContentFormSchema,
              PreviewAppCustomizePutFileContentFormSchema,
            ]),
          )
          .meta({ description: 'An array listing data of JavaScript files.' })
          .exactOptional(),
      })
      .meta({
        description: 'An object containing data of JavaScript and CSS files for the mobile.',
      })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppDeployJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    apps: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.object({ apps: z.array(PreviewAppDeployGetAppFormSchema) }),
})

export const postKGuestGuestSpaceIdV1PreviewAppDeployJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    revert: z
      .boolean()
      .meta({
        description:
          'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
      })
      .exactOptional(),
    apps: z
      .array(PreviewAppDeployPostAppFormSchema)
      .meta({
        description:
          'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
      }),
  }),
  response: z.object({}),
})

export const getKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    properties: z
      .record(
        z.string(),
        z.union([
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
      )
      .exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    properties: z
      .record(
        z.string(),
        z
          .union([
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
          ])
          .meta({
            description:
              'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
          }),
      )
      .meta({ description: 'An object with data of the field settings.' }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const postKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    properties: z
      .record(
        z.string(),
        z
          .union([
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
          ])
          .meta({
            description:
              'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
          }),
      )
      .meta({ description: 'An object with data of the field settings.' }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const deleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    fields: z
      .array(z.string())
      .meta({
        description:
          'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    layout: z
      .array(
        z.union([
          PreviewAppFormLayoutGetRowSchema,
          PreviewAppFormLayoutGetGroupRowSchema,
          PreviewAppFormLayoutGetSubtableRowSchema,
        ]),
      )
      .exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    layout: z
      .array(
        z.union([
          PreviewAppFormLayoutPutRowSchema,
          PreviewAppFormLayoutPutGroupRowSchema,
          PreviewAppFormLayoutPutSubtableRowSchema,
        ]),
      )
      .meta({ description: 'A list of field layouts for each row.' }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    notifyToCommenter: z.boolean().exactOptional(),
    notifications: z.array(PreviewAppNotificationsGeneralGetNotificationSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    notifyToCommenter: z
      .boolean()
      .meta({
        description:
          'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
      })
      .exactOptional(),
    notifications: z
      .array(PreviewAppNotificationsGeneralPutNotificationSchema)
      .meta({
        description:
          'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
      })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    notifications: z.array(PreviewAppNotificationsPerRecordGetNotificationSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    notifications: z
      .array(PreviewAppNotificationsPerRecordPutNotificationSchema)
      .meta({
        description:
          'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    timezone: z.string().nullable().exactOptional(),
    notifications: z.array(PreviewAppNotificationsReminderGetNotificationSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    timezone: z
      .string()
      .meta({
        description:
          "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
      })
      .exactOptional(),
    notifications: z
      .array(PreviewAppNotificationsReminderPutNotificationSchema)
      .meta({
        description:
          'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
      })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppPluginsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['JA', 'EN', 'ZH', 'ES']).exactOptional(),
  }),
  response: z.object({
    plugins: z.array(PreviewAppPluginsGetPluginFormSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const postKGuestGuestSpaceIdV1PreviewAppPluginsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    ids: z
      .array(z.string())
      .meta({ description: 'The Plug-in IDs that will be added to the App.' }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppReportsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    reports: z
      .record(
        z.string(),
        z.union([PreviewAppReportsGetReportSchema, PreviewAppReportsGetReportWithChartModeSchema]),
      )
      .exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewAppReportsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    reports: z
      .record(
        z.string(),
        z
          .union([PreviewAppReportsPutReportSchema, PreviewAppReportsPutReportWithChartModeSchema])
          .meta({
            description:
              'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
          }),
      )
      .meta({
        description:
          "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({
    reports: z.record(z.string(), PreviewAppReportsPutReportResultSchema).exactOptional(),
    revision: z.string(),
  }),
})

export const getKGuestGuestSpaceIdV1PreviewAppSettingsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    enableComments: z.boolean().exactOptional(),
    titleField: PreviewAppSettingsGetTitleFieldSchema.exactOptional(),
    icon: z
      .union([PreviewAppSettingsGetIconPresetFormSchema, PreviewAppSettingsGetIconFileFormSchema])
      .exactOptional(),
    description: z.string().max(10000).exactOptional(),
    enableThumbnails: z.boolean().exactOptional(),
    enableDuplicateRecord: z.boolean().exactOptional(),
    revision: z.string().exactOptional(),
    enableInlineRecordEditing: z.boolean().exactOptional(),
    enableBulkDeletion: z.boolean().exactOptional(),
    name: z.string().min(1).max(64).exactOptional(),
    theme: z
      .enum([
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
      ])
      .exactOptional(),
    numberPrecision: PreviewAppSettingsGetNumberPrecisionSchema.exactOptional(),
    firstMonthOfFiscalYear: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewAppSettingsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    enableComments: z
      .string()
      .meta({ description: 'The **Enable comments** setting.' })
      .exactOptional(),
    titleField: PreviewAppSettingsPutTitleFieldSchema.meta({
      description: 'The record title.',
    }).exactOptional(),
    icon: z
      .union([PreviewAppSettingsPutIconPresetFormSchema, PreviewAppSettingsPutIconFileFormSchema])
      .meta({ description: 'An object containing information of the App icon.' })
      .exactOptional(),
    description: z
      .string()
      .max(10000)
      .meta({
        description:
          'The App description. The maximum character limit is 10,000. HTML tags can be used.',
      })
      .exactOptional(),
    enableThumbnails: z
      .string()
      .meta({ description: 'The **Show thumbnails** setting.' })
      .exactOptional(),
    enableDuplicateRecord: z
      .string()
      .meta({ description: 'The **Enable the feature to "duplicate record"** setting.' })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
    enableInlineRecordEditing: z
      .string()
      .meta({ description: 'The **Enable inline record editing** setting.' })
      .exactOptional(),
    enableBulkDeletion: z
      .string()
      .meta({ description: 'The **Enable bulk deletion of records** setting.' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The App name. The maximum character limit is 64.' })
      .exactOptional(),
    theme: z
      .enum([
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
      ])
      .meta({
        description:
          'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
      })
      .exactOptional(),
    numberPrecision: PreviewAppSettingsPutNumberPrecisionSchema.meta({
      description:
        'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
    }).exactOptional(),
    firstMonthOfFiscalYear: z
      .string()
      .meta({
        description:
          'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppStatusJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    enable: z.boolean().exactOptional(),
    actions: z.array(PreviewAppStatusGetActionFormSchema).nullable().exactOptional(),
    states: z.record(z.string(), PreviewAppStatusGetStateFormSchema).nullable().exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewAppStatusJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    enable: z
      .boolean()
      .meta({
        description:
          'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
      })
      .exactOptional(),
    actions: z
      .array(PreviewAppStatusPutActionFormSchema)
      .meta({ description: 'An array containing data of the Actions.' })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
      })
      .exactOptional(),
    states: z
      .record(z.string(), PreviewAppStatusPutStateFormSchema)
      .meta({
        description:
          'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const getKGuestGuestSpaceIdV1PreviewAppViewsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    views: z
      .record(
        z.string(),
        z.union([
          PreviewAppViewsGetBuiltinListViewOutputFormSchema,
          PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
          PreviewAppViewsGetListViewOutputFormSchema,
          PreviewAppViewsGetCalendarViewOutputFormSchema,
          PreviewAppViewsGetCustomViewOutputFormSchema,
        ]),
      )
      .exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewAppViewsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    views: z
      .record(
        z.string(),
        z
          .union([
            PreviewAppViewsPutListViewFormSchema,
            PreviewAppViewsPutCalendarViewFormSchema,
            PreviewAppViewsPutCustomViewFormSchema,
          ])
          .meta({
            description:
              'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
          }),
      )
      .meta({
        description:
          'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({
    views: z.record(z.string(), PreviewAppViewsPutResultSchema).exactOptional(),
    revision: z.string(),
  }),
})

export const getKGuestGuestSpaceIdV1PreviewFieldAclJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    rights: z.array(PreviewFieldAclGetRightSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewFieldAclJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' })
      .exactOptional(),
    rights: z
      .array(PreviewFieldAclPutRightSchema)
      .meta({
        description: 'An array listing data of field permissions. List in order of priority.',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKGuestGuestSpaceIdV1PreviewFormJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    properties: z
      .array(
        z.union([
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
      )
      .exactOptional(),
  }),
})

export const getKGuestGuestSpaceIdV1PreviewRecordAclJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    rights: z.array(PreviewRecordAclGetRightSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1PreviewRecordAclJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' })
      .exactOptional(),
    rights: z
      .array(PreviewRecordAclPutRightFormSchema)
      .meta({
        description: 'An array listing data of record permissions. List in order of priority.',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKGuestGuestSpaceIdV1RecordJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: z.object({ record: z.record(z.string(), RecordObjectSchema) }),
})

export const putKGuestGuestSpaceIdV1RecordJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    updateKey: RecordPutUpdateKeySchema.meta({
      description:
        'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
    }).exactOptional(),
    record: z
      .record(z.string(), RecordWritableObjectSchema)
      .meta({
        description:
          'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
      })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const postKGuestGuestSpaceIdV1RecordJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    record: z
      .record(z.string(), RecordWritableObjectSchema)
      .meta({
        description:
          "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
      }),
  }),
  response: z.object({ id: z.string(), revision: z.string() }),
})

export const getKGuestGuestSpaceIdV1RecordAclJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    rights: z.array(RecordAclGetRightSchema),
    revision: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1RecordAclJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' })
      .exactOptional(),
    rights: z
      .array(RecordAclPutRightFormSchema)
      .meta({
        description: 'An array listing data of record permissions. List in order of priority.',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const putKGuestGuestSpaceIdV1RecordAssigneesJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    assignees: z
      .array(z.string())
      .meta({
        description:
          'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Record ID.' }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const postKGuestGuestSpaceIdV1RecordCommentJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    record: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Record ID.' }),
    comment: z
      .object({
        mentions: z
          .array(RecordCommentPostMentionFormSchema)
          .meta({ description: 'An array including information to mention other users.' })
          .exactOptional(),
        text: z
          .string()
          .min(1)
          .max(65535)
          .meta({ description: 'The comment text.\nThe maximum length is 65,535 characters.' }),
      })
      .meta({ description: 'An object including comment details.' }),
  }),
  response: z.object({ id: z.string() }),
})

export const deleteKGuestGuestSpaceIdV1RecordCommentJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    record: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Record ID.' }),
    comment: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Comment ID.' }),
  }),
  response: z.object({}),
})

export const getKGuestGuestSpaceIdV1RecordCommentsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    record: z.coerce.bigint().pipe(z.int64()),
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    order: z.enum(['ASC', 'DESC']).exactOptional(),
  }),
  response: z.object({
    newer: z.boolean(),
    comments: z.array(RecordCommentsGetCommentOutputFormSchema),
    older: z.boolean(),
  }),
})

export const putKGuestGuestSpaceIdV1RecordStatusJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    action: z
      .string()
      .meta({
        description:
          'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The record ID.' }),
    assignee: z
      .string()
      .meta({
        description:
          'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
      })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const getKGuestGuestSpaceIdV1RecordsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    query: z.string().exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    totalCount: z.string().exactOptional(),
  }),
  response: z.object({
    records: z.array(z.record(z.string(), RecordObjectSchema)),
    totalCount: z.string().nullable().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1RecordsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    records: z
      .array(RecordsPutRecordFormSchema)
      .meta({
        description:
          'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
      }),
    upsert: z
      .boolean()
      .meta({
        description: 'A mode where adding and updating records can be processed at the same time.',
      })
      .exactOptional(),
  }),
  response: z.object({
    records: z.xor([
      z.array(RecordsPutRecordBeanSchema),
      z.array(RecordsPutUpsertRecordBeanSchema),
    ]),
  }),
})

export const postKGuestGuestSpaceIdV1RecordsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    records: z
      .array(z.record(z.string(), RecordWritableObjectSchema))
      .meta({
        description:
          'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
      }),
  }),
  response: z.object({ ids: z.array(z.string()), revisions: z.array(z.string()) }),
})

export const deleteKGuestGuestSpaceIdV1RecordsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The app ID.' }),
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
      }),
    revisions: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
      })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getKGuestGuestSpaceIdV1RecordsAclEvaluateJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.object({ rights: z.array(RecordsAclEvaluateGetRightSchema).exactOptional() }),
})

export const getKGuestGuestSpaceIdV1RecordsCursorJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ id: z.string() }),
  response: z.object({
    next: z.boolean(),
    records: z.array(z.record(z.string(), RecordObjectSchema)),
  }),
})

export const postKGuestGuestSpaceIdV1RecordsCursorJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
      })
      .exactOptional(),
    fields: z
      .array(z.string())
      .meta({
        description:
          'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
      })
      .exactOptional(),
  }),
  response: z.object({ id: z.string(), totalCount: z.string() }),
})

export const deleteKGuestGuestSpaceIdV1RecordsCursorJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({ id: z.string().meta({ description: 'The cursor ID.' }) }),
  response: z.object({}),
})

export const putKGuestGuestSpaceIdV1RecordsStatusJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    records: z
      .array(RecordsStatusPutRecordsStatusPutFormRecordSchema)
      .meta({
        description:
          'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
      }),
  }),
  response: z.object({
    records: z.array(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema).exactOptional(),
  }),
})

export const postKGuestGuestSpaceIdV1SearchJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    types: z
      .array(
        z.enum([
          'RECORD',
          'RECORD_COMMENT',
          'SPACE',
          'THREAD',
          'THREAD_COMMENT',
          'PEOPLE_COMMENT',
          'MESSAGE_COMMENT',
          'ATTACHMENT',
        ]),
      )
      .meta({
        description:
          'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
      })
      .exactOptional(),
    excludeScopes: z
      .array(SearchPostScopeFormSchema)
      .meta({
        description:
          'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
      })
      .exactOptional(),
    creators: z
      .array(z.string())
      .meta({
        description: 'The log in names of the creators.\nThe maximum limit is 20 log in names.',
      })
      .exactOptional(),
    includeSynonyms: z
      .boolean()
      .meta({
        description:
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
      })
      .exactOptional(),
    query: z
      .array(SearchPostQueryFormSchema)
      .meta({
        description:
          'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
      }),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
      })
      .exactOptional(),
    scopes: z
      .array(SearchPostScopeFormSchema)
      .meta({
        description:
          'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
      })
      .exactOptional(),
    createdBefore: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
      })
      .exactOptional(),
    sort: z
      .object({
        by: z
          .enum(['RELEVANCE', 'CREATED_AT'])
          .meta({
            description:
              'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
          })
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({
            description:
              'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The sort conditions.' })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
      })
      .exactOptional(),
    createdAfter: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
      })
      .exactOptional(),
  }),
  response: z.object({
    hits: z.array(SearchPostHitSchema).exactOptional(),
    nextPageToken: z.string().nullable().exactOptional(),
  }),
})

export const getKGuestGuestSpaceIdV1SpaceJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    coverKey: z.string().exactOptional(),
    creator: z
      .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
      .exactOptional(),
    isGuest: z.boolean().exactOptional(),
    modifier: z
      .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
      .exactOptional(),
    memberCount: z.string().exactOptional(),
    attachedApps: z.array(SpaceGetAttachedAppSchema).exactOptional(),
    isPrivate: z.boolean().exactOptional(),
    body: z.string().nullable().exactOptional(),
    showAppList: z.boolean().nullable().exactOptional(),
    coverUrl: z.string().exactOptional(),
    coverType: z.enum(['BLOB', 'PRESET']).exactOptional(),
    fixedMember: z.boolean().exactOptional(),
    permissions: z
      .object({ createApp: z.enum(['EVERYONE', 'ADMIN']).exactOptional() })
      .exactOptional(),
    name: z.string().exactOptional(),
    useMultiThread: z.boolean().exactOptional(),
    showMemberList: z.boolean().nullable().exactOptional(),
    showRelatedLinkList: z.boolean().nullable().exactOptional(),
    id: z.string().exactOptional(),
    showAnnouncement: z.boolean().nullable().exactOptional(),
    showThreadList: z.boolean().nullable().exactOptional(),
    defaultThread: z.string().exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1SpaceJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    fixedMember: z
      .boolean()
      .meta({
        description:
          'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
      })
      .exactOptional(),
    permissions: z
      .object({
        createApp: z
          .enum(['EVERYONE', 'ADMIN'])
          .meta({
            description:
              'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
          })
          .exactOptional(),
      })
      .meta({ description: "An object containing information of the space's permission settings." })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(128)
      .meta({ description: 'The new name of the Space.' })
      .exactOptional(),
    useMultiThread: z
      .boolean()
      .meta({
        description:
          'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
      })
      .exactOptional(),
    showMemberList: z
      .boolean()
      .meta({
        description:
          'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
      })
      .exactOptional(),
    showRelatedLinkList: z
      .boolean()
      .meta({
        description:
          'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID.' }),
    isPrivate: z
      .boolean()
      .meta({
        description:
          'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
      })
      .exactOptional(),
    showAnnouncement: z
      .boolean()
      .meta({
        description:
          'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
      })
      .exactOptional(),
    showThreadList: z
      .boolean()
      .meta({
        description:
          'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
      })
      .exactOptional(),
    showAppList: z
      .boolean()
      .meta({
        description:
          'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
      })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const deleteKGuestGuestSpaceIdV1SpaceJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID.' }),
  }),
  response: z.object({}),
})

export const putKGuestGuestSpaceIdV1SpaceBodyJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID.' }),
    body: z
      .string()
      .meta({
        description:
          'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
      }),
  }),
  response: z.object({}),
})

export const putKGuestGuestSpaceIdV1SpaceGuestsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    guests: z.array(z.email()),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  }),
  response: z.object({}),
})

export const getKGuestGuestSpaceIdV1SpaceMembersJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    members: z
      .array(
        z.union([
          SpaceMembersGetUserBeanSchema,
          SpaceMembersGetOrganizationBeanSchema,
          SpaceMembersGetGroupBeanSchema,
        ]),
      )
      .exactOptional(),
  }),
})

export const putKGuestGuestSpaceIdV1SpaceMembersJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    members: z
      .array(SpaceMembersPutMemberFormSchema)
      .meta({
        description:
          'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID.' }),
  }),
  response: z.object({}),
})

export const putKGuestGuestSpaceIdV1SpaceThreadJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    name: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
      }),
    body: z
      .string()
      .meta({
        description:
          'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
      })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const postKGuestGuestSpaceIdV1SpaceThreadJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    name: z
      .string()
      .min(1)
      .max(128)
      .meta({ description: 'The new name of the Thread.\nMust be between 1 - 128 characters.' }),
    space: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID.' }),
  }),
  response: z.object({ id: z.string().exactOptional() }),
})

export const postKGuestGuestSpaceIdV1SpaceThreadCommentJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    comment: z
      .object({
        mentions: z
          .array(SpaceThreadCommentPostMentionFormSchema)
          .meta({ description: 'An array including mentions, that notify other Kintone users.' })
          .exactOptional(),
        files: z
          .array(SpaceThreadCommentPostFileFormSchema)
          .meta({
            description:
              'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
          })
          .exactOptional(),
      })
      .meta({ description: 'An object including comment details.' }),
    thread: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Thread ID.' }),
    space: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID.' }),
  }),
  response: z.object({ id: z.string().exactOptional() }),
})

export const getKGuestGuestSpaceIdV1SpacesStatisticsJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ offset: z.string().exactOptional(), limit: z.string().exactOptional() }),
  response: z.object({ spaces: z.array(SpacesStatisticsGetSpaceFormSchema).exactOptional() }),
})

export const postKGuestGuestSpaceIdV1TemplateSpaceJsonHandler = defineHandler({
  param: z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    fixedMember: z
      .boolean()
      .meta({
        description:
          'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
      })
      .exactOptional(),
    isGuest: z
      .boolean()
      .meta({
        description:
          'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
      })
      .exactOptional(),
    members: z
      .array(TemplateSpacePostMemberFormSchema)
      .meta({
        description:
          'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
      })
      .exactOptional(),
    name: z.string().min(1).max(128).meta({ description: 'The new name of the Space.' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
      }),
    isPrivate: z
      .boolean()
      .meta({
        description:
          'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
      })
      .exactOptional(),
  }),
  response: z.object({ id: z.string().exactOptional() }),
})

export const postKGuestV1SearchJsonHandler = defineHandler({
  json: z.object({
    types: z
      .array(
        z.enum([
          'RECORD',
          'RECORD_COMMENT',
          'SPACE',
          'THREAD',
          'THREAD_COMMENT',
          'PEOPLE_COMMENT',
          'MESSAGE_COMMENT',
          'ATTACHMENT',
        ]),
      )
      .meta({
        description:
          'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
      })
      .exactOptional(),
    excludeScopes: z
      .array(SearchPostScopeFormSchema)
      .meta({
        description:
          'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
      })
      .exactOptional(),
    creators: z
      .array(z.string())
      .meta({
        description: 'The log in names of the creators.\nThe maximum limit is 20 log in names.',
      })
      .exactOptional(),
    includeSynonyms: z
      .boolean()
      .meta({
        description:
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
      })
      .exactOptional(),
    query: z
      .array(SearchPostQueryFormSchema)
      .meta({
        description:
          'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
      }),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
      })
      .exactOptional(),
    scopes: z
      .array(SearchPostScopeFormSchema)
      .meta({
        description:
          'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
      })
      .exactOptional(),
    createdBefore: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
      })
      .exactOptional(),
    sort: z
      .object({
        by: z
          .enum(['RELEVANCE', 'CREATED_AT'])
          .meta({
            description:
              'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
          })
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({
            description:
              'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The sort conditions.' })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
      })
      .exactOptional(),
    createdAfter: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
      })
      .exactOptional(),
  }),
  response: z.object({
    hits: z.array(SearchPostHitSchema).exactOptional(),
    nextPageToken: z.string().nullable().exactOptional(),
  }),
})

export const getKV1AppJsonHandler = defineHandler({
  query: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    threadId: z.string().nullable(),
    spaceId: z.string().nullable(),
    createdAt: z.iso.datetime({ offset: true }),
    creator: z.object({ code: z.string().exactOptional(), name: z.string().exactOptional() }),
    code: z.string(),
    modifiedAt: z.iso.datetime({ offset: true }),
    appId: z.string(),
    modifier: z.object({ code: z.string().exactOptional(), name: z.string().exactOptional() }),
    name: z.string(),
    description: z.string(),
  }),
})

export const getKV1AppAclJsonHandler = defineHandler({
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    rights: z.array(AppAclGetRightSchema),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1AppAclJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    rights: z
      .array(AppAclPutRightSchema)
      .meta({
        description:
          'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const getKV1AppActionsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    actions: z.record(z.string(), AppActionsGetActionSchema),
    revision: z.string().exactOptional(),
  }),
})

export const getKV1AppAdminNotesJsonHandler = defineHandler({
  query: z.object({ app: z.string() }),
  response: z.object({
    content: z.string(),
    includeInTemplateAndDuplicates: z.boolean().exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const getKV1AppCustomizeJsonHandler = defineHandler({
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    desktop: z
      .object({
        css: z
          .array(
            z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          )
          .exactOptional(),
        js: z
          .array(
            z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          )
          .exactOptional(),
      })
      .exactOptional(),
    scope: z.enum(['ALL', 'ADMIN', 'NONE']).exactOptional(),
    mobile: z
      .object({
        css: z
          .array(
            z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          )
          .exactOptional(),
        js: z
          .array(
            z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          )
          .exactOptional(),
      })
      .exactOptional(),
    revision: z.string(),
  }),
})

export const getKV1AppFormFieldsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    properties: z.record(
      z.string(),
      z.union([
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
    revision: z.string(),
  }),
})

export const getKV1AppFormLayoutJsonHandler = defineHandler({
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    layout: z.array(
      z.union([
        AppFormLayoutGetRowSchema,
        AppFormLayoutGetGroupRowSchema,
        AppFormLayoutGetSubtableRowSchema,
      ]),
    ),
    revision: z.string().exactOptional(),
  }),
})

export const postKV1AppMoveJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    space: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
      })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getKV1AppNotificationsGeneralJsonHandler = defineHandler({
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    notifyToCommenter: z.boolean().exactOptional(),
    notifications: z.array(AppNotificationsGeneralGetNotificationSchema),
    revision: z.string().exactOptional(),
  }),
})

export const getKV1AppNotificationsPerRecordJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    notifications: z.array(AppNotificationsPerRecordGetNotificationSchema),
    revision: z.string().exactOptional(),
  }),
})

export const getKV1AppNotificationsReminderJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    timezone: z.string().nullable().exactOptional(),
    notifications: z.array(AppNotificationsReminderGetNotificationSchema),
    revision: z.string().exactOptional(),
  }),
})

export const getKV1AppPluginsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['JA', 'EN', 'ZH', 'ES']).exactOptional(),
  }),
  response: z.object({
    plugins: z.array(AppPluginsGetPluginFormSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const getKV1AppReportsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    reports: z.record(
      z.string(),
      z.union([AppReportsGetReportSchema, AppReportsGetReportWithChartModeSchema]),
    ),
    revision: z.string().exactOptional(),
  }),
})

export const getKV1AppSettingsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    enableComments: z.boolean(),
    titleField: AppSettingsGetTitleFieldSchema,
    icon: z.union([AppSettingsGetIconPresetFormSchema, AppSettingsGetIconFileFormSchema]),
    description: z.string().max(10000),
    enableThumbnails: z.boolean(),
    enableDuplicateRecord: z.boolean(),
    revision: z.string(),
    enableInlineRecordEditing: z.boolean(),
    enableBulkDeletion: z.boolean(),
    name: z.string().min(1).max(64),
    theme: z.enum([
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
    firstMonthOfFiscalYear: z.string(),
  }),
})

export const getKV1AppStatusJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    enable: z.boolean().exactOptional(),
    actions: z.array(AppStatusGetActionFormSchema).nullable().exactOptional(),
    states: z.record(z.string(), AppStatusGetStateFormSchema).nullable().exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const getKV1AppViewsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    views: z.record(
      z.string(),
      z.union([
        AppViewsGetBuiltinListViewOutputFormSchema,
        AppViewsGetBuiltinCalendarViewOutputFormSchema,
        AppViewsGetListViewOutputFormSchema,
        AppViewsGetCalendarViewOutputFormSchema,
        AppViewsGetCustomViewOutputFormSchema,
      ]),
    ),
    revision: z.string().exactOptional(),
  }),
})

export const getKV1AppsJsonHandler = defineHandler({
  query: z.object({
    codes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    name: z.string().max(64).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    spaceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ apps: z.array(AppsGetAppWithSpaceIdFormSchema) }),
})

export const getKV1AppsStatisticsJsonHandler = defineHandler({
  query: z.object({ offset: z.string().exactOptional(), limit: z.string().exactOptional() }),
  response: z.object({ apps: z.array(AppsStatisticsGetAppFormSchema).exactOptional() }),
})

export const postKV1BulkRequestJsonHandler = defineHandler({
  json: z.object({
    requests: z
      .array(BulkRequestPostRequestFormSchema)
      .meta({ description: 'An array of requests. The maximum number of requests is 20.' }),
  }),
  response: z.object({
    results: z.array(
      z.union([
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
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    rights: z.array(FieldAclGetRightSchema),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1FieldAclJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' })
      .exactOptional(),
    rights: z
      .array(FieldAclPutRightSchema)
      .meta({
        description: 'An array listing data of field permissions. List in order of priority.',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const getKV1FileJsonHandler = defineHandler({ query: z.object({ fileKey: z.string() }) })

export const postKV1FileJsonHandler = defineHandler({
  form: z.object({ file: z.file() }),
  response: z.object({ fileKey: z.string() }),
})

export const getKV1FormJsonHandler = defineHandler({
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    properties: z
      .array(
        z.union([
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
      )
      .exactOptional(),
  }),
})

export const postKV1GuestsJsonHandler = defineHandler({
  json: z.object({
    guests: z
      .array(GuestsPostGuestUserFormSchema)
      .meta({ description: 'A list of Guest user data.' }),
  }),
  response: z.object({}),
})

export const deleteKV1GuestsJsonHandler = defineHandler({
  json: z.object({
    guests: z
      .array(z.email())
      .meta({
        description: 'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
      }),
  }),
  response: z.object({}),
})

export const putKV1PluginJsonHandler = defineHandler({
  json: z.object({
    fileKey: z
      .string()
      .meta({
        description:
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
      }),
    id: z.string().meta({ description: 'The ID of the plug-in to be updated.' }),
  }),
  response: z.object({ id: z.string().exactOptional(), version: z.string().exactOptional() }),
})

export const postKV1PluginJsonHandler = defineHandler({
  json: z.object({
    fileKey: z
      .string()
      .meta({
        description:
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
      }),
  }),
  response: z.object({ id: z.string().exactOptional(), version: z.string().exactOptional() }),
})

export const deleteKV1PluginJsonHandler = defineHandler({
  json: z.object({ id: z.string().meta({ description: 'The ID of the plug-in.' }) }),
  response: z.object({}),
})

export const getKV1PluginAppsJsonHandler = defineHandler({
  query: z.object({
    offset: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    id: z.string(),
  }),
  response: z.object({ apps: z.array(PluginAppsGetAppDtoSchema).exactOptional() }),
})

export const getKV1PluginsJsonHandler = defineHandler({
  query: z.object({
    offset: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({ plugins: z.array(PluginsGetPluginDtoSchema).exactOptional() }),
})

export const getKV1PluginsRequiredJsonHandler = defineHandler({
  query: z.object({ offset: z.string().exactOptional(), limit: z.string().exactOptional() }),
  response: z.object({ plugins: z.array(PluginsRequiredGetPluginDtoSchema).exactOptional() }),
})

export const postKV1PreviewAppJsonHandler = defineHandler({
  json: z.object({
    name: z.string().meta({ description: 'The App name.\nThe maximum length is 64 characters.' }),
    thread: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
      })
      .exactOptional(),
    space: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID of where the App will be created.' })
      .exactOptional(),
  }),
  response: z.object({ app: z.string().exactOptional(), revision: z.string().exactOptional() }),
})

export const getKV1PreviewAppAclJsonHandler = defineHandler({
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    rights: z.array(PreviewAppAclGetRightSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewAppAclJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    rights: z
      .array(PreviewAppAclPutRightSchema)
      .meta({
        description:
          'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKV1PreviewAppActionsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    actions: z.record(z.string(), PreviewAppActionsGetActionSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewAppActionsJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    actions: z
      .record(z.string(), PreviewAppActionsPutActionSchema)
      .meta({
        description:
          "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({
    actions: z.record(z.string(), PreviewAppActionsPutActionResultSchema).exactOptional(),
    revision: z.string(),
  }),
})

export const getKV1PreviewAppAdminNotesJsonHandler = defineHandler({
  query: z.object({ app: z.string() }),
  response: z.object({
    content: z.string().exactOptional(),
    includeInTemplateAndDuplicates: z.boolean().exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewAppAdminNotesJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    content: z
      .string()
      .max(10000)
      .meta({
        description:
          'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
      })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
      })
      .exactOptional(),
    includeInTemplateAndDuplicates: z
      .string()
      .meta({
        description:
          'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKV1PreviewAppCustomizeJsonHandler = defineHandler({
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    desktop: z
      .object({
        css: z
          .array(
            z.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          )
          .exactOptional(),
        js: z
          .array(
            z.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          )
          .exactOptional(),
      })
      .exactOptional(),
    scope: z.enum(['ALL', 'ADMIN', 'NONE']).exactOptional(),
    mobile: z
      .object({
        css: z
          .array(
            z.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          )
          .exactOptional(),
        js: z
          .array(
            z.union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          )
          .exactOptional(),
      })
      .exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewAppCustomizeJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    desktop: z
      .object({
        css: z
          .array(
            z.union([
              PreviewAppCustomizePutUrlContentFormSchema,
              PreviewAppCustomizePutFileContentFormSchema,
            ]),
          )
          .meta({ description: 'An array listing data of CSS files for desktop.' })
          .exactOptional(),
        js: z
          .array(
            z.union([
              PreviewAppCustomizePutUrlContentFormSchema,
              PreviewAppCustomizePutFileContentFormSchema,
            ]),
          )
          .meta({ description: 'An array listing data of JavaScript files.' })
          .exactOptional(),
      })
      .meta({
        description: 'An object containing data of JavaScript and CSS files for the desktop.',
      })
      .exactOptional(),
    scope: z
      .enum(['ALL', 'ADMIN', 'NONE'])
      .meta({
        description:
          'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
      })
      .exactOptional(),
    mobile: z
      .object({
        css: z
          .array(
            z.union([
              PreviewAppCustomizePutUrlContentFormSchema,
              PreviewAppCustomizePutFileContentFormSchema,
            ]),
          )
          .meta({ description: 'An array listing data of CSS files for mobile.' })
          .exactOptional(),
        js: z
          .array(
            z.union([
              PreviewAppCustomizePutUrlContentFormSchema,
              PreviewAppCustomizePutFileContentFormSchema,
            ]),
          )
          .meta({ description: 'An array listing data of JavaScript files.' })
          .exactOptional(),
      })
      .meta({
        description: 'An object containing data of JavaScript and CSS files for the mobile.',
      })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKV1PreviewAppDeployJsonHandler = defineHandler({
  query: z.object({
    apps: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.object({ apps: z.array(PreviewAppDeployGetAppFormSchema) }),
})

export const postKV1PreviewAppDeployJsonHandler = defineHandler({
  json: z.object({
    revert: z
      .boolean()
      .meta({
        description:
          'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
      })
      .exactOptional(),
    apps: z
      .array(PreviewAppDeployPostAppFormSchema)
      .meta({
        description:
          'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
      }),
  }),
  response: z.object({}),
})

export const getKV1PreviewAppFormFieldsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    properties: z
      .record(
        z.string(),
        z.union([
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
      )
      .exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewAppFormFieldsJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    properties: z
      .record(
        z.string(),
        z
          .union([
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
          ])
          .meta({
            description:
              'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
          }),
      )
      .meta({ description: 'An object with data of the field settings.' }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const postKV1PreviewAppFormFieldsJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    properties: z
      .record(
        z.string(),
        z
          .union([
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
          ])
          .meta({
            description:
              'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
          }),
      )
      .meta({ description: 'An object with data of the field settings.' }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const deleteKV1PreviewAppFormFieldsJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    fields: z
      .array(z.string())
      .meta({
        description:
          'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKV1PreviewAppFormLayoutJsonHandler = defineHandler({
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    layout: z
      .array(
        z.union([
          PreviewAppFormLayoutGetRowSchema,
          PreviewAppFormLayoutGetGroupRowSchema,
          PreviewAppFormLayoutGetSubtableRowSchema,
        ]),
      )
      .exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewAppFormLayoutJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    layout: z
      .array(
        z.union([
          PreviewAppFormLayoutPutRowSchema,
          PreviewAppFormLayoutPutGroupRowSchema,
          PreviewAppFormLayoutPutSubtableRowSchema,
        ]),
      )
      .meta({ description: 'A list of field layouts for each row.' }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKV1PreviewAppNotificationsGeneralJsonHandler = defineHandler({
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    notifyToCommenter: z.boolean().exactOptional(),
    notifications: z.array(PreviewAppNotificationsGeneralGetNotificationSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewAppNotificationsGeneralJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    notifyToCommenter: z
      .boolean()
      .meta({
        description:
          'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
      })
      .exactOptional(),
    notifications: z
      .array(PreviewAppNotificationsGeneralPutNotificationSchema)
      .meta({
        description:
          'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
      })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKV1PreviewAppNotificationsPerRecordJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    notifications: z.array(PreviewAppNotificationsPerRecordGetNotificationSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewAppNotificationsPerRecordJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    notifications: z
      .array(PreviewAppNotificationsPerRecordPutNotificationSchema)
      .meta({
        description:
          'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKV1PreviewAppNotificationsReminderJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    timezone: z.string().nullable().exactOptional(),
    notifications: z.array(PreviewAppNotificationsReminderGetNotificationSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewAppNotificationsReminderJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    timezone: z
      .string()
      .meta({
        description:
          "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
      })
      .exactOptional(),
    notifications: z
      .array(PreviewAppNotificationsReminderPutNotificationSchema)
      .meta({
        description:
          'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
      })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKV1PreviewAppPluginsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['JA', 'EN', 'ZH', 'ES']).exactOptional(),
  }),
  response: z.object({
    plugins: z.array(PreviewAppPluginsGetPluginFormSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const postKV1PreviewAppPluginsJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    ids: z
      .array(z.string())
      .meta({ description: 'The Plug-in IDs that will be added to the App.' }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const getKV1PreviewAppReportsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    reports: z
      .record(
        z.string(),
        z.union([PreviewAppReportsGetReportSchema, PreviewAppReportsGetReportWithChartModeSchema]),
      )
      .exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewAppReportsJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    reports: z
      .record(
        z.string(),
        z
          .union([PreviewAppReportsPutReportSchema, PreviewAppReportsPutReportWithChartModeSchema])
          .meta({
            description:
              'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
          }),
      )
      .meta({
        description:
          "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({
    reports: z.record(z.string(), PreviewAppReportsPutReportResultSchema).exactOptional(),
    revision: z.string(),
  }),
})

export const getKV1PreviewAppSettingsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    enableComments: z.boolean().exactOptional(),
    titleField: PreviewAppSettingsGetTitleFieldSchema.exactOptional(),
    icon: z
      .union([PreviewAppSettingsGetIconPresetFormSchema, PreviewAppSettingsGetIconFileFormSchema])
      .exactOptional(),
    description: z.string().max(10000).exactOptional(),
    enableThumbnails: z.boolean().exactOptional(),
    enableDuplicateRecord: z.boolean().exactOptional(),
    revision: z.string().exactOptional(),
    enableInlineRecordEditing: z.boolean().exactOptional(),
    enableBulkDeletion: z.boolean().exactOptional(),
    name: z.string().min(1).max(64).exactOptional(),
    theme: z
      .enum([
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
      ])
      .exactOptional(),
    numberPrecision: PreviewAppSettingsGetNumberPrecisionSchema.exactOptional(),
    firstMonthOfFiscalYear: z.string().exactOptional(),
  }),
})

export const putKV1PreviewAppSettingsJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    enableComments: z
      .string()
      .meta({ description: 'The **Enable comments** setting.' })
      .exactOptional(),
    titleField: PreviewAppSettingsPutTitleFieldSchema.meta({
      description: 'The record title.',
    }).exactOptional(),
    icon: z
      .union([PreviewAppSettingsPutIconPresetFormSchema, PreviewAppSettingsPutIconFileFormSchema])
      .meta({ description: 'An object containing information of the App icon.' })
      .exactOptional(),
    description: z
      .string()
      .max(10000)
      .meta({
        description:
          'The App description. The maximum character limit is 10,000. HTML tags can be used.',
      })
      .exactOptional(),
    enableThumbnails: z
      .string()
      .meta({ description: 'The **Show thumbnails** setting.' })
      .exactOptional(),
    enableDuplicateRecord: z
      .string()
      .meta({ description: 'The **Enable the feature to "duplicate record"** setting.' })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
    enableInlineRecordEditing: z
      .string()
      .meta({ description: 'The **Enable inline record editing** setting.' })
      .exactOptional(),
    enableBulkDeletion: z
      .string()
      .meta({ description: 'The **Enable bulk deletion of records** setting.' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The App name. The maximum character limit is 64.' })
      .exactOptional(),
    theme: z
      .enum([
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
      ])
      .meta({
        description:
          'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
      })
      .exactOptional(),
    numberPrecision: PreviewAppSettingsPutNumberPrecisionSchema.meta({
      description:
        'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
    }).exactOptional(),
    firstMonthOfFiscalYear: z
      .string()
      .meta({
        description:
          'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKV1PreviewAppStatusJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    enable: z.boolean().exactOptional(),
    actions: z.array(PreviewAppStatusGetActionFormSchema).nullable().exactOptional(),
    states: z.record(z.string(), PreviewAppStatusGetStateFormSchema).nullable().exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewAppStatusJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    enable: z
      .boolean()
      .meta({
        description:
          'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
      })
      .exactOptional(),
    actions: z
      .array(PreviewAppStatusPutActionFormSchema)
      .meta({ description: 'An array containing data of the Actions.' })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
      })
      .exactOptional(),
    states: z
      .record(z.string(), PreviewAppStatusPutStateFormSchema)
      .meta({
        description:
          'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const getKV1PreviewAppViewsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    views: z
      .record(
        z.string(),
        z.union([
          PreviewAppViewsGetBuiltinListViewOutputFormSchema,
          PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
          PreviewAppViewsGetListViewOutputFormSchema,
          PreviewAppViewsGetCalendarViewOutputFormSchema,
          PreviewAppViewsGetCustomViewOutputFormSchema,
        ]),
      )
      .exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewAppViewsJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    views: z
      .record(
        z.string(),
        z
          .union([
            PreviewAppViewsPutListViewFormSchema,
            PreviewAppViewsPutCalendarViewFormSchema,
            PreviewAppViewsPutCustomViewFormSchema,
          ])
          .meta({
            description:
              'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
          }),
      )
      .meta({
        description:
          'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
      }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({
    views: z.record(z.string(), PreviewAppViewsPutResultSchema).exactOptional(),
    revision: z.string(),
  }),
})

export const getKV1PreviewFieldAclJsonHandler = defineHandler({
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    rights: z.array(PreviewFieldAclGetRightSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewFieldAclJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' })
      .exactOptional(),
    rights: z
      .array(PreviewFieldAclPutRightSchema)
      .meta({
        description: 'An array listing data of field permissions. List in order of priority.',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKV1PreviewFormJsonHandler = defineHandler({
  query: z.object({ app: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    properties: z
      .array(
        z.union([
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
      )
      .exactOptional(),
  }),
})

export const getKV1PreviewRecordAclJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    rights: z.array(PreviewRecordAclGetRightSchema).exactOptional(),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1PreviewRecordAclJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' })
      .exactOptional(),
    rights: z
      .array(PreviewRecordAclPutRightFormSchema)
      .meta({
        description: 'An array listing data of record permissions. List in order of priority.',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const getKV1RecordJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: z.object({ record: z.record(z.string(), RecordObjectSchema) }),
})

export const putKV1RecordJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    updateKey: RecordPutUpdateKeySchema.meta({
      description:
        'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
    }).exactOptional(),
    record: z
      .record(z.string(), RecordWritableObjectSchema)
      .meta({
        description:
          'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
      })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string() }),
})

export const postKV1RecordJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    record: z
      .record(z.string(), RecordWritableObjectSchema)
      .meta({
        description:
          "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
      }),
  }),
  response: z.object({ id: z.string(), revision: z.string() }),
})

export const getKV1RecordAclJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
  }),
  response: z.object({
    rights: z.array(RecordAclGetRightSchema),
    revision: z.string().exactOptional(),
  }),
})

export const putKV1RecordAclJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' })
      .exactOptional(),
    rights: z
      .array(RecordAclPutRightFormSchema)
      .meta({
        description: 'An array listing data of record permissions. List in order of priority.',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const putKV1RecordAssigneesJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    assignees: z
      .array(z.string())
      .meta({
        description:
          'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Record ID.' }),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const postKV1RecordAsyncTokenJsonHandler = defineHandler({
  json: z.object({ app: z.string() }),
  response: z.object({
    expiresIn: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
})

export const postKV1RecordCommentJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    record: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Record ID.' }),
    comment: z
      .object({
        mentions: z
          .array(RecordCommentPostMentionFormSchema)
          .meta({ description: 'An array including information to mention other users.' })
          .exactOptional(),
        text: z
          .string()
          .min(1)
          .max(65535)
          .meta({ description: 'The comment text.\nThe maximum length is 65,535 characters.' }),
      })
      .meta({ description: 'An object including comment details.' }),
  }),
  response: z.object({ id: z.string() }),
})

export const deleteKV1RecordCommentJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    record: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Record ID.' }),
    comment: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Comment ID.' }),
  }),
  response: z.object({}),
})

export const getKV1RecordCommentsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    record: z.coerce.bigint().pipe(z.int64()),
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    order: z.enum(['ASC', 'DESC']).exactOptional(),
  }),
  response: z.object({
    newer: z.boolean(),
    comments: z.array(RecordCommentsGetCommentOutputFormSchema),
    older: z.boolean(),
  }),
})

export const putKV1RecordStatusJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    action: z
      .string()
      .meta({
        description:
          'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The record ID.' }),
    assignee: z
      .string()
      .meta({
        description:
          'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
      })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      })
      .exactOptional(),
  }),
  response: z.object({ revision: z.string().exactOptional() }),
})

export const getKV1RecordsJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    query: z.string().exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    totalCount: z.string().exactOptional(),
  }),
  response: z.object({
    records: z.array(z.record(z.string(), RecordObjectSchema)),
    totalCount: z.string().nullable().exactOptional(),
  }),
})

export const putKV1RecordsJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    records: z
      .array(RecordsPutRecordFormSchema)
      .meta({
        description:
          'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
      }),
    upsert: z
      .boolean()
      .meta({
        description: 'A mode where adding and updating records can be processed at the same time.',
      })
      .exactOptional(),
  }),
  response: z.object({
    records: z.xor([
      z.array(RecordsPutRecordBeanSchema),
      z.array(RecordsPutUpsertRecordBeanSchema),
    ]),
  }),
})

export const postKV1RecordsJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    records: z
      .array(z.record(z.string(), RecordWritableObjectSchema))
      .meta({
        description:
          'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
      }),
  }),
  response: z.object({ ids: z.array(z.string()), revisions: z.array(z.string()) }),
})

export const deleteKV1RecordsJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The app ID.' }),
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
      }),
    revisions: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
      })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getKV1RecordsAclEvaluateJsonHandler = defineHandler({
  query: z.object({
    app: z.coerce.bigint().pipe(z.int64()),
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.object({ rights: z.array(RecordsAclEvaluateGetRightSchema).exactOptional() }),
})

export const getKV1RecordsCursorJsonHandler = defineHandler({
  query: z.object({ id: z.string() }),
  response: z.object({
    next: z.boolean(),
    records: z.array(z.record(z.string(), RecordObjectSchema)),
  }),
})

export const postKV1RecordsCursorJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
      })
      .exactOptional(),
    fields: z
      .array(z.string())
      .meta({
        description:
          'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
      })
      .exactOptional(),
  }),
  response: z.object({ id: z.string(), totalCount: z.string() }),
})

export const deleteKV1RecordsCursorJsonHandler = defineHandler({
  json: z.object({ id: z.string().meta({ description: 'The cursor ID.' }) }),
  response: z.object({}),
})

export const putKV1RecordsStatusJsonHandler = defineHandler({
  json: z.object({
    app: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The App ID.' }),
    records: z
      .array(RecordsStatusPutRecordsStatusPutFormRecordSchema)
      .meta({
        description:
          'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
      }),
  }),
  response: z.object({
    records: z.array(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema).exactOptional(),
  }),
})

export const postKV1SearchJsonHandler = defineHandler({
  json: z.object({
    types: z
      .array(
        z.enum([
          'RECORD',
          'RECORD_COMMENT',
          'SPACE',
          'THREAD',
          'THREAD_COMMENT',
          'PEOPLE_COMMENT',
          'MESSAGE_COMMENT',
          'ATTACHMENT',
        ]),
      )
      .meta({
        description:
          'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
      })
      .exactOptional(),
    excludeScopes: z
      .array(SearchPostScopeFormSchema)
      .meta({
        description:
          'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
      })
      .exactOptional(),
    creators: z
      .array(z.string())
      .meta({
        description: 'The log in names of the creators.\nThe maximum limit is 20 log in names.',
      })
      .exactOptional(),
    includeSynonyms: z
      .boolean()
      .meta({
        description:
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
      })
      .exactOptional(),
    query: z
      .array(SearchPostQueryFormSchema)
      .meta({
        description:
          'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
      }),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
      })
      .exactOptional(),
    scopes: z
      .array(SearchPostScopeFormSchema)
      .meta({
        description:
          'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
      })
      .exactOptional(),
    createdBefore: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
      })
      .exactOptional(),
    sort: z
      .object({
        by: z
          .enum(['RELEVANCE', 'CREATED_AT'])
          .meta({
            description:
              'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
          })
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({
            description:
              'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The sort conditions.' })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
      })
      .exactOptional(),
    createdAfter: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
      })
      .exactOptional(),
  }),
  response: z.object({
    hits: z.array(SearchPostHitSchema).exactOptional(),
    nextPageToken: z.string().nullable().exactOptional(),
  }),
})

export const getKV1SpaceJsonHandler = defineHandler({
  query: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    coverKey: z.string().exactOptional(),
    creator: z
      .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
      .exactOptional(),
    isGuest: z.boolean().exactOptional(),
    modifier: z
      .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
      .exactOptional(),
    memberCount: z.string().exactOptional(),
    attachedApps: z.array(SpaceGetAttachedAppSchema).exactOptional(),
    isPrivate: z.boolean().exactOptional(),
    body: z.string().nullable().exactOptional(),
    showAppList: z.boolean().nullable().exactOptional(),
    coverUrl: z.string().exactOptional(),
    coverType: z.enum(['BLOB', 'PRESET']).exactOptional(),
    fixedMember: z.boolean().exactOptional(),
    permissions: z
      .object({ createApp: z.enum(['EVERYONE', 'ADMIN']).exactOptional() })
      .exactOptional(),
    name: z.string().exactOptional(),
    useMultiThread: z.boolean().exactOptional(),
    showMemberList: z.boolean().nullable().exactOptional(),
    showRelatedLinkList: z.boolean().nullable().exactOptional(),
    id: z.string().exactOptional(),
    showAnnouncement: z.boolean().nullable().exactOptional(),
    showThreadList: z.boolean().nullable().exactOptional(),
    defaultThread: z.string().exactOptional(),
  }),
})

export const putKV1SpaceJsonHandler = defineHandler({
  json: z.object({
    fixedMember: z
      .boolean()
      .meta({
        description:
          'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
      })
      .exactOptional(),
    permissions: z
      .object({
        createApp: z
          .enum(['EVERYONE', 'ADMIN'])
          .meta({
            description:
              'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
          })
          .exactOptional(),
      })
      .meta({ description: "An object containing information of the space's permission settings." })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(128)
      .meta({ description: 'The new name of the Space.' })
      .exactOptional(),
    useMultiThread: z
      .boolean()
      .meta({
        description:
          'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
      })
      .exactOptional(),
    showMemberList: z
      .boolean()
      .meta({
        description:
          'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
      })
      .exactOptional(),
    showRelatedLinkList: z
      .boolean()
      .meta({
        description:
          'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID.' }),
    isPrivate: z
      .boolean()
      .meta({
        description:
          'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
      })
      .exactOptional(),
    showAnnouncement: z
      .boolean()
      .meta({
        description:
          'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
      })
      .exactOptional(),
    showThreadList: z
      .boolean()
      .meta({
        description:
          'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
      })
      .exactOptional(),
    showAppList: z
      .boolean()
      .meta({
        description:
          'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
      })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const deleteKV1SpaceJsonHandler = defineHandler({
  json: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID.' }),
  }),
  response: z.object({}),
})

export const putKV1SpaceBodyJsonHandler = defineHandler({
  json: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID.' }),
    body: z
      .string()
      .meta({
        description:
          'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
      }),
  }),
  response: z.object({}),
})

export const getKV1SpaceMembersJsonHandler = defineHandler({
  query: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    members: z
      .array(
        z.union([
          SpaceMembersGetUserBeanSchema,
          SpaceMembersGetOrganizationBeanSchema,
          SpaceMembersGetGroupBeanSchema,
        ]),
      )
      .exactOptional(),
  }),
})

export const putKV1SpaceMembersJsonHandler = defineHandler({
  json: z.object({
    members: z
      .array(SpaceMembersPutMemberFormSchema)
      .meta({
        description:
          'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID.' }),
  }),
  response: z.object({}),
})

export const putKV1SpaceThreadJsonHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
      }),
    body: z
      .string()
      .meta({
        description:
          'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
      })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const postKV1SpaceThreadJsonHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .min(1)
      .max(128)
      .meta({ description: 'The new name of the Thread.\nMust be between 1 - 128 characters.' }),
    space: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID.' }),
  }),
  response: z.object({ id: z.string().exactOptional() }),
})

export const postKV1SpaceThreadCommentJsonHandler = defineHandler({
  json: z.object({
    comment: z
      .object({
        mentions: z
          .array(SpaceThreadCommentPostMentionFormSchema)
          .meta({ description: 'An array including mentions, that notify other Kintone users.' })
          .exactOptional(),
        files: z
          .array(SpaceThreadCommentPostFileFormSchema)
          .meta({
            description:
              'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
          })
          .exactOptional(),
      })
      .meta({ description: 'An object including comment details.' }),
    thread: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Thread ID.' }),
    space: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Space ID.' }),
  }),
  response: z.object({ id: z.string().exactOptional() }),
})

export const getKV1SpacesStatisticsJsonHandler = defineHandler({
  query: z.object({ offset: z.string().exactOptional(), limit: z.string().exactOptional() }),
  response: z.object({ spaces: z.array(SpacesStatisticsGetSpaceFormSchema).exactOptional() }),
})

export const postKV1TemplateSpaceJsonHandler = defineHandler({
  json: z.object({
    fixedMember: z
      .boolean()
      .meta({
        description:
          'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
      })
      .exactOptional(),
    isGuest: z
      .boolean()
      .meta({
        description:
          'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
      })
      .exactOptional(),
    members: z
      .array(TemplateSpacePostMemberFormSchema)
      .meta({
        description:
          'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
      })
      .exactOptional(),
    name: z.string().min(1).max(128).meta({ description: 'The new name of the Space.' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
      }),
    isPrivate: z
      .boolean()
      .meta({
        description:
          'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
      })
      .exactOptional(),
  }),
  response: z.object({ id: z.string().exactOptional() }),
})
