import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AppAclGetRightSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppAclGetRight' }),
)

export type AppAclGetRight = v.InferOutput<typeof AppAclGetRightSchema>

export const AppAclPutRightSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppAclPutRight' }),
)

export type AppAclPutRight = v.InferOutput<typeof AppAclPutRightSchema>

export const AppActionsGetUrlMappingSchema = v.pipe(
  v.partial(v.object({ destField: v.string(), srcType: v.literal('RECORD_URL') })),
  v.metadata({ ref: 'AppActionsGetUrlMapping' }),
)

export type AppActionsGetUrlMapping = v.InferOutput<typeof AppActionsGetUrlMappingSchema>

export const AppActionsGetFieldMappingSchema = v.pipe(
  v.partial(v.object({ destField: v.string(), srcType: v.literal('FIELD'), srcField: v.string() })),
  v.metadata({ ref: 'AppActionsGetFieldMapping' }),
)

export type AppActionsGetFieldMapping = v.InferOutput<typeof AppActionsGetFieldMappingSchema>

export const AppActionsGetEntitySchema = v.pipe(
  v.partial(v.object({ code: v.string(), type: v.picklist(['USER', 'GROUP', 'ORGANIZATION']) })),
  v.metadata({ ref: 'AppActionsGetEntity' }),
)

export type AppActionsGetEntity = v.InferOutput<typeof AppActionsGetEntitySchema>

export const AppActionsGetActionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppActionsGetAction' }),
)

export type AppActionsGetAction = v.InferOutput<typeof AppActionsGetActionSchema>

export const AppCustomizeGetFileContentFormSchema = v.pipe(
  v.object({
    file: v.object({
      size: v.optional(v.string()),
      name: v.optional(v.string()),
      fileKey: v.string(),
      contentType: v.optional(v.string()),
    }),
    type: v.picklist(['URL', 'FILE']),
  }),
  v.metadata({ ref: 'AppCustomizeGetFileContentForm' }),
)

export type AppCustomizeGetFileContentForm = v.InferOutput<
  typeof AppCustomizeGetFileContentFormSchema
>

export const AppCustomizeGetUrlContentFormSchema = v.pipe(
  v.object({ type: v.picklist(['URL', 'FILE']), url: v.string() }),
  v.metadata({ ref: 'AppCustomizeGetUrlContentForm' }),
)

export type AppCustomizeGetUrlContentForm = v.InferOutput<
  typeof AppCustomizeGetUrlContentFormSchema
>

export const AppFormFieldsGetCalcFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetCalcFieldForm' }),
)

export type AppFormFieldsGetCalcFieldForm = v.InferOutput<
  typeof AppFormFieldsGetCalcFieldFormSchema
>

export const AppFormFieldsGetCategoryFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetCategoryFieldForm' }),
)

export type AppFormFieldsGetCategoryFieldForm = v.InferOutput<
  typeof AppFormFieldsGetCategoryFieldFormSchema
>

export const AppFormFieldsGetDateFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetDateFieldForm' }),
)

export type AppFormFieldsGetDateFieldForm = v.InferOutput<
  typeof AppFormFieldsGetDateFieldFormSchema
>

export const AppFormFieldsGetDatetimeFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetDatetimeFieldForm' }),
)

export type AppFormFieldsGetDatetimeFieldForm = v.InferOutput<
  typeof AppFormFieldsGetDatetimeFieldFormSchema
>

export const AppFormFieldsGetDecimalFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetDecimalFieldForm' }),
)

export type AppFormFieldsGetDecimalFieldForm = v.InferOutput<
  typeof AppFormFieldsGetDecimalFieldFormSchema
>

export const AppFormFieldsGetEditorFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetEditorFieldForm' }),
)

export type AppFormFieldsGetEditorFieldForm = v.InferOutput<
  typeof AppFormFieldsGetEditorFieldFormSchema
>

export const AppFormFieldsGetEntityFormSchema = v.pipe(
  v.object({ code: v.string(), type: v.picklist(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']) }),
  v.metadata({ ref: 'AppFormFieldsGetEntityForm' }),
)

export type AppFormFieldsGetEntityForm = v.InferOutput<typeof AppFormFieldsGetEntityFormSchema>

export const AppFormFieldsGetFieldMappingFormSchema = v.pipe(
  v.partial(v.object({ relatedField: v.string(), field: v.string() })),
  v.metadata({ ref: 'AppFormFieldsGetFieldMappingForm' }),
)

export type AppFormFieldsGetFieldMappingForm = v.InferOutput<
  typeof AppFormFieldsGetFieldMappingFormSchema
>

export const AppFormFieldsGetFileFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetFileFieldForm' }),
)

export type AppFormFieldsGetFileFieldForm = v.InferOutput<
  typeof AppFormFieldsGetFileFieldFormSchema
>

export const AppFormFieldsGetGroupFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetGroupFieldForm' }),
)

export type AppFormFieldsGetGroupFieldForm = v.InferOutput<
  typeof AppFormFieldsGetGroupFieldFormSchema
>

export const AppFormFieldsGetGroupSelectFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetGroupSelectFieldForm' }),
)

export type AppFormFieldsGetGroupSelectFieldForm = v.InferOutput<
  typeof AppFormFieldsGetGroupSelectFieldFormSchema
>

export const AppFormFieldsGetLinkFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetLinkFieldForm' }),
)

export type AppFormFieldsGetLinkFieldForm = v.InferOutput<
  typeof AppFormFieldsGetLinkFieldFormSchema
>

export const AppFormFieldsGetLookupFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetLookupFieldForm' }),
)

export type AppFormFieldsGetLookupFieldForm = v.InferOutput<
  typeof AppFormFieldsGetLookupFieldFormSchema
>

export const AppFormFieldsGetModifiedAtFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetModifiedAtFieldForm' }),
)

export type AppFormFieldsGetModifiedAtFieldForm = v.InferOutput<
  typeof AppFormFieldsGetModifiedAtFieldFormSchema
>

export const AppFormFieldsGetModifierFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetModifierFieldForm' }),
)

export type AppFormFieldsGetModifierFieldForm = v.InferOutput<
  typeof AppFormFieldsGetModifierFieldFormSchema
>

export const AppFormFieldsGetOptionFormSchema = v.pipe(
  v.object({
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
    label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  }),
  v.metadata({ ref: 'AppFormFieldsGetOptionForm' }),
)

export type AppFormFieldsGetOptionForm = v.InferOutput<typeof AppFormFieldsGetOptionFormSchema>

export const AppFormFieldsGetMultipleCheckFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetMultipleCheckFieldForm' }),
)

export type AppFormFieldsGetMultipleCheckFieldForm = v.InferOutput<
  typeof AppFormFieldsGetMultipleCheckFieldFormSchema
>

export const AppFormFieldsGetMultipleLineTextFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetMultipleLineTextFieldForm' }),
)

export type AppFormFieldsGetMultipleLineTextFieldForm = v.InferOutput<
  typeof AppFormFieldsGetMultipleLineTextFieldFormSchema
>

export const AppFormFieldsGetMultipleSelectFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetMultipleSelectFieldForm' }),
)

export type AppFormFieldsGetMultipleSelectFieldForm = v.InferOutput<
  typeof AppFormFieldsGetMultipleSelectFieldFormSchema
>

export const AppFormFieldsGetOrganizationSelectFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetOrganizationSelectFieldForm' }),
)

export type AppFormFieldsGetOrganizationSelectFieldForm = v.InferOutput<
  typeof AppFormFieldsGetOrganizationSelectFieldFormSchema
>

export const AppFormFieldsGetRecordIdFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetRecordIdFieldForm' }),
)

export type AppFormFieldsGetRecordIdFieldForm = v.InferOutput<
  typeof AppFormFieldsGetRecordIdFieldFormSchema
>

export const AppFormFieldsGetReferenceTableFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetReferenceTableFieldForm' }),
)

export type AppFormFieldsGetReferenceTableFieldForm = v.InferOutput<
  typeof AppFormFieldsGetReferenceTableFieldFormSchema
>

export const AppFormFieldsGetSingleCheckFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetSingleCheckFieldForm' }),
)

export type AppFormFieldsGetSingleCheckFieldForm = v.InferOutput<
  typeof AppFormFieldsGetSingleCheckFieldFormSchema
>

export const AppFormFieldsGetSingleLineTextFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetSingleLineTextFieldForm' }),
)

export type AppFormFieldsGetSingleLineTextFieldForm = v.InferOutput<
  typeof AppFormFieldsGetSingleLineTextFieldFormSchema
>

export const AppFormFieldsGetSingleSelectFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetSingleSelectFieldForm' }),
)

export type AppFormFieldsGetSingleSelectFieldForm = v.InferOutput<
  typeof AppFormFieldsGetSingleSelectFieldFormSchema
>

export const AppFormFieldsGetStatusAssigneeFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetStatusAssigneeFieldForm' }),
)

export type AppFormFieldsGetStatusAssigneeFieldForm = v.InferOutput<
  typeof AppFormFieldsGetStatusAssigneeFieldFormSchema
>

export const AppFormFieldsGetStatusFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetStatusFieldForm' }),
)

export type AppFormFieldsGetStatusFieldForm = v.InferOutput<
  typeof AppFormFieldsGetStatusFieldFormSchema
>

export const AppFormFieldsGetTimeFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetTimeFieldForm' }),
)

export type AppFormFieldsGetTimeFieldForm = v.InferOutput<
  typeof AppFormFieldsGetTimeFieldFormSchema
>

export const AppFormFieldsGetUserSelectFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormFieldsGetUserSelectFieldForm' }),
)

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
  v.pipe(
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
    }),
    v.metadata({ ref: 'AppFormFieldsGetTableForm' }),
  )

export type AppFormFieldsGetTableForm = v.InferOutput<typeof AppFormFieldsGetTableFormSchema>

export const AppFormLayoutGetCalcFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetCalcField' }),
)

export type AppFormLayoutGetCalcField = v.InferOutput<typeof AppFormLayoutGetCalcFieldSchema>

export const AppFormLayoutGetCreatedAtFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetCreatedAtField' }),
)

export type AppFormLayoutGetCreatedAtField = v.InferOutput<
  typeof AppFormLayoutGetCreatedAtFieldSchema
>

export const AppFormLayoutGetCreatorFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetCreatorField' }),
)

export type AppFormLayoutGetCreatorField = v.InferOutput<typeof AppFormLayoutGetCreatorFieldSchema>

export const AppFormLayoutGetDateFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetDateField' }),
)

export type AppFormLayoutGetDateField = v.InferOutput<typeof AppFormLayoutGetDateFieldSchema>

export const AppFormLayoutGetDatetimeFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetDatetimeField' }),
)

export type AppFormLayoutGetDatetimeField = v.InferOutput<
  typeof AppFormLayoutGetDatetimeFieldSchema
>

export const AppFormLayoutGetDecimalFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetDecimalField' }),
)

export type AppFormLayoutGetDecimalField = v.InferOutput<typeof AppFormLayoutGetDecimalFieldSchema>

export const AppFormLayoutGetEditorFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetEditorField' }),
)

export type AppFormLayoutGetEditorField = v.InferOutput<typeof AppFormLayoutGetEditorFieldSchema>

export const AppFormLayoutGetFileFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetFileField' }),
)

export type AppFormLayoutGetFileField = v.InferOutput<typeof AppFormLayoutGetFileFieldSchema>

export const AppFormLayoutGetLabelFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetLabelField' }),
)

export type AppFormLayoutGetLabelField = v.InferOutput<typeof AppFormLayoutGetLabelFieldSchema>

export const AppFormLayoutGetSingleLineTextFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetSingleLineTextField' }),
)

export type AppFormLayoutGetSingleLineTextField = v.InferOutput<
  typeof AppFormLayoutGetSingleLineTextFieldSchema
>

export const AppFormLayoutGetMultipleLineTextFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetMultipleLineTextField' }),
)

export type AppFormLayoutGetMultipleLineTextField = v.InferOutput<
  typeof AppFormLayoutGetMultipleLineTextFieldSchema
>

export const AppFormLayoutGetMultipleCheckFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetMultipleCheckField' }),
)

export type AppFormLayoutGetMultipleCheckField = v.InferOutput<
  typeof AppFormLayoutGetMultipleCheckFieldSchema
>

export const AppFormLayoutGetSingleCheckFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetSingleCheckField' }),
)

export type AppFormLayoutGetSingleCheckField = v.InferOutput<
  typeof AppFormLayoutGetSingleCheckFieldSchema
>

export const AppFormLayoutGetSingleSelectFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetSingleSelectField' }),
)

export type AppFormLayoutGetSingleSelectField = v.InferOutput<
  typeof AppFormLayoutGetSingleSelectFieldSchema
>

export const AppFormLayoutGetMultipleSelectFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetMultipleSelectField' }),
)

export type AppFormLayoutGetMultipleSelectField = v.InferOutput<
  typeof AppFormLayoutGetMultipleSelectFieldSchema
>

export const AppFormLayoutGetTimeFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetTimeField' }),
)

export type AppFormLayoutGetTimeField = v.InferOutput<typeof AppFormLayoutGetTimeFieldSchema>

export const AppFormLayoutGetUserSelectFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetUserSelectField' }),
)

export type AppFormLayoutGetUserSelectField = v.InferOutput<
  typeof AppFormLayoutGetUserSelectFieldSchema
>

export const AppFormLayoutGetLinkFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetLinkField' }),
)

export type AppFormLayoutGetLinkField = v.InferOutput<typeof AppFormLayoutGetLinkFieldSchema>

export const AppFormLayoutGetLookupFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetLookupField' }),
)

export type AppFormLayoutGetLookupField = v.InferOutput<typeof AppFormLayoutGetLookupFieldSchema>

export const AppFormLayoutGetReferenceTableFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetReferenceTableField' }),
)

export type AppFormLayoutGetReferenceTableField = v.InferOutput<
  typeof AppFormLayoutGetReferenceTableFieldSchema
>

export const AppFormLayoutGetSpacerFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetSpacerField' }),
)

export type AppFormLayoutGetSpacerField = v.InferOutput<typeof AppFormLayoutGetSpacerFieldSchema>

export const AppFormLayoutGetHrFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetHrField' }),
)

export type AppFormLayoutGetHrField = v.InferOutput<typeof AppFormLayoutGetHrFieldSchema>

export const AppFormLayoutGetRecordIdFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetRecordIdField' }),
)

export type AppFormLayoutGetRecordIdField = v.InferOutput<
  typeof AppFormLayoutGetRecordIdFieldSchema
>

export const AppFormLayoutGetModifierFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetModifierField' }),
)

export type AppFormLayoutGetModifierField = v.InferOutput<
  typeof AppFormLayoutGetModifierFieldSchema
>

export const AppFormLayoutGetModifiedAtFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetModifiedAtField' }),
)

export type AppFormLayoutGetModifiedAtField = v.InferOutput<
  typeof AppFormLayoutGetModifiedAtFieldSchema
>

export const AppFormLayoutGetRowSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetRow' }),
)

export type AppFormLayoutGetRow = v.InferOutput<typeof AppFormLayoutGetRowSchema>

export const AppFormLayoutGetGroupRowSchema = v.pipe(
  v.object({
    layout: v.optional(v.array(AppFormLayoutGetRowSchema)),
    code: v.pipe(v.string(), v.maxCodePoints(128)),
    type: v.picklist(['ROW', 'SUBTABLE', 'GROUP']),
  }),
  v.metadata({ ref: 'AppFormLayoutGetGroupRow' }),
)

export type AppFormLayoutGetGroupRow = v.InferOutput<typeof AppFormLayoutGetGroupRowSchema>

export const AppFormLayoutGetSubtableRowSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppFormLayoutGetSubtableRow' }),
)

export type AppFormLayoutGetSubtableRow = v.InferOutput<typeof AppFormLayoutGetSubtableRowSchema>

export const AppNotificationsGeneralGetNotificationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppNotificationsGeneralGetNotification' }),
)

export type AppNotificationsGeneralGetNotification = v.InferOutput<
  typeof AppNotificationsGeneralGetNotificationSchema
>

export const AppNotificationsPerRecordGetTargetSchema = v.pipe(
  v.partial(
    v.object({
      includeSubs: v.boolean(),
      entity: v.partial(
        v.object({
          code: v.string(),
          type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'AppNotificationsPerRecordGetTarget' }),
)

export type AppNotificationsPerRecordGetTarget = v.InferOutput<
  typeof AppNotificationsPerRecordGetTargetSchema
>

export const AppNotificationsPerRecordGetNotificationSchema = v.pipe(
  v.partial(
    v.object({
      filterCond: v.string(),
      title: v.string(),
      targets: v.array(AppNotificationsPerRecordGetTargetSchema),
    }),
  ),
  v.metadata({ ref: 'AppNotificationsPerRecordGetNotification' }),
)

export type AppNotificationsPerRecordGetNotification = v.InferOutput<
  typeof AppNotificationsPerRecordGetNotificationSchema
>

export const AppNotificationsReminderGetTimingRelativeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppNotificationsReminderGetTimingRelative' }),
)

export type AppNotificationsReminderGetTimingRelative = v.InferOutput<
  typeof AppNotificationsReminderGetTimingRelativeSchema
>

export const AppNotificationsReminderGetTimingAbsoluteSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppNotificationsReminderGetTimingAbsolute' }),
)

export type AppNotificationsReminderGetTimingAbsolute = v.InferOutput<
  typeof AppNotificationsReminderGetTimingAbsoluteSchema
>

export const AppNotificationsReminderGetTargetSchema = v.pipe(
  v.partial(
    v.object({
      includeSubs: v.boolean(),
      entity: v.partial(
        v.object({
          code: v.string(),
          type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'AppNotificationsReminderGetTarget' }),
)

export type AppNotificationsReminderGetTarget = v.InferOutput<
  typeof AppNotificationsReminderGetTargetSchema
>

export const AppNotificationsReminderGetNotificationSchema = v.pipe(
  v.partial(
    v.object({
      timing: v.union([
        AppNotificationsReminderGetTimingRelativeSchema,
        AppNotificationsReminderGetTimingAbsoluteSchema,
      ]),
      filterCond: v.string(),
      title: v.string(),
      targets: v.array(AppNotificationsReminderGetTargetSchema),
    }),
  ),
  v.metadata({ ref: 'AppNotificationsReminderGetNotification' }),
)

export type AppNotificationsReminderGetNotification = v.InferOutput<
  typeof AppNotificationsReminderGetNotificationSchema
>

export const AppPluginsGetPluginFormSchema = v.pipe(
  v.partial(v.object({ name: v.string(), id: v.string(), enabled: v.boolean() })),
  v.metadata({ ref: 'AppPluginsGetPluginForm' }),
)

export type AppPluginsGetPluginForm = v.InferOutput<typeof AppPluginsGetPluginFormSchema>

export const AppReportsGetFieldAggregationSchema = v.pipe(
  v.partial(v.object({ code: v.string(), type: v.picklist(['SUM', 'AVERAGE', 'MAX', 'MIN']) })),
  v.metadata({ ref: 'AppReportsGetFieldAggregation' }),
)

export type AppReportsGetFieldAggregation = v.InferOutput<
  typeof AppReportsGetFieldAggregationSchema
>

export const AppReportsGetGroupSchema = v.pipe(
  v.partial(v.object({ code: v.string() })),
  v.metadata({ ref: 'AppReportsGetGroup' }),
)

export type AppReportsGetGroup = v.InferOutput<typeof AppReportsGetGroupSchema>

export const AppReportsGetGroupDateSchema = v.pipe(
  v.partial(
    v.object({ code: v.string(), per: v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY']) }),
  ),
  v.metadata({ ref: 'AppReportsGetGroupDate' }),
)

export type AppReportsGetGroupDate = v.InferOutput<typeof AppReportsGetGroupDateSchema>

export const AppReportsGetGroupDateTimeSchema = v.pipe(
  v.partial(
    v.object({
      code: v.string(),
      per: v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE']),
    }),
  ),
  v.metadata({ ref: 'AppReportsGetGroupDateTime' }),
)

export type AppReportsGetGroupDateTime = v.InferOutput<typeof AppReportsGetGroupDateTimeSchema>

export const AppReportsGetGroupTimeSchema = v.pipe(
  v.partial(v.object({ code: v.string(), per: v.picklist(['HOUR', 'MINUTE']) })),
  v.metadata({ ref: 'AppReportsGetGroupTime' }),
)

export type AppReportsGetGroupTime = v.InferOutput<typeof AppReportsGetGroupTimeSchema>

export const AppReportsGetPeriodDaySchema = v.pipe(
  v.partial(v.object({ time: v.string(), every: v.literal('DAY') })),
  v.metadata({ ref: 'AppReportsGetPeriodDay' }),
)

export type AppReportsGetPeriodDay = v.InferOutput<typeof AppReportsGetPeriodDaySchema>

export const AppReportsGetPeriodHourSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppReportsGetPeriodHour' }),
)

export type AppReportsGetPeriodHour = v.InferOutput<typeof AppReportsGetPeriodHourSchema>

export const AppReportsGetPeriodMonthSchema = v.pipe(
  v.partial(v.object({ dayOfMonth: v.string(), time: v.string(), every: v.literal('MONTH') })),
  v.metadata({ ref: 'AppReportsGetPeriodMonth' }),
)

export type AppReportsGetPeriodMonth = v.InferOutput<typeof AppReportsGetPeriodMonthSchema>

export const AppReportsGetPeriodQuarterSchema = v.pipe(
  v.partial(
    v.object({
      dayOfMonth: v.string(),
      pattern: v.picklist(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC']),
      time: v.string(),
      every: v.literal('QUARTER'),
    }),
  ),
  v.metadata({ ref: 'AppReportsGetPeriodQuarter' }),
)

export type AppReportsGetPeriodQuarter = v.InferOutput<typeof AppReportsGetPeriodQuarterSchema>

export const AppReportsGetPeriodWeekSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppReportsGetPeriodWeek' }),
)

export type AppReportsGetPeriodWeek = v.InferOutput<typeof AppReportsGetPeriodWeekSchema>

export const AppReportsGetPeriodYearSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppReportsGetPeriodYear' }),
)

export type AppReportsGetPeriodYear = v.InferOutput<typeof AppReportsGetPeriodYearSchema>

export const AppReportsGetRecordAggregationSchema = v.pipe(
  v.partial(v.object({ type: v.literal('COUNT') })),
  v.metadata({ ref: 'AppReportsGetRecordAggregation' }),
)

export type AppReportsGetRecordAggregation = v.InferOutput<
  typeof AppReportsGetRecordAggregationSchema
>

export const AppReportsGetSortSchema = v.pipe(
  v.partial(
    v.object({
      by: v.picklist(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3']),
      order: v.picklist(['ASC', 'DESC']),
    }),
  ),
  v.metadata({ ref: 'AppReportsGetSort' }),
)

export type AppReportsGetSort = v.InferOutput<typeof AppReportsGetSortSchema>

export const AppReportsGetReportSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppReportsGetReport' }),
)

export type AppReportsGetReport = v.InferOutput<typeof AppReportsGetReportSchema>

export const AppReportsGetReportWithChartModeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppReportsGetReportWithChartMode' }),
)

export type AppReportsGetReportWithChartMode = v.InferOutput<
  typeof AppReportsGetReportWithChartModeSchema
>

export const AppSettingsGetIconFileFormSchema = v.pipe(
  v.object({
    file: v.object({
      size: v.optional(v.string()),
      name: v.optional(v.string()),
      fileKey: v.string(),
      contentType: v.optional(v.string()),
    }),
    type: v.picklist(['FILE', 'PRESET']),
  }),
  v.metadata({ ref: 'AppSettingsGetIconFileForm' }),
)

export type AppSettingsGetIconFileForm = v.InferOutput<typeof AppSettingsGetIconFileFormSchema>

export const AppSettingsGetIconPresetFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppSettingsGetIconPresetForm' }),
)

export type AppSettingsGetIconPresetForm = v.InferOutput<typeof AppSettingsGetIconPresetFormSchema>

export const AppSettingsGetNumberPrecisionSchema = v.pipe(
  v.partial(
    v.object({
      roundingMode: v.picklist(['HALF_EVEN', 'UP', 'DOWN']),
      decimalPlaces: v.string(),
      digits: v.string(),
    }),
  ),
  v.metadata({ ref: 'AppSettingsGetNumberPrecision' }),
)

export type AppSettingsGetNumberPrecision = v.InferOutput<
  typeof AppSettingsGetNumberPrecisionSchema
>

export const AppSettingsGetTitleFieldSchema = v.pipe(
  v.object({ code: v.optional(v.string()), selectionMode: v.picklist(['AUTO', 'MANUAL']) }),
  v.metadata({ ref: 'AppSettingsGetTitleField' }),
)

export type AppSettingsGetTitleField = v.InferOutput<typeof AppSettingsGetTitleFieldSchema>

export const AppsGetAppWithSpaceIdFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppsGetAppWithSpaceIdForm' }),
)

export type AppsGetAppWithSpaceIdForm = v.InferOutput<typeof AppsGetAppWithSpaceIdFormSchema>

export const AppsStatisticsGetAppFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppsStatisticsGetAppForm' }),
)

export type AppsStatisticsGetAppForm = v.InferOutput<typeof AppsStatisticsGetAppFormSchema>

export const AppStatusGetExecutableUserEntityFormSchema = v.pipe(
  v.partial(
    v.object({
      includeSubs: v.boolean(),
      entity: v.partial(
        v.object({
          code: v.string(),
          type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'AppStatusGetExecutableUserEntityForm' }),
)

export type AppStatusGetExecutableUserEntityForm = v.InferOutput<
  typeof AppStatusGetExecutableUserEntityFormSchema
>

export const AppStatusGetActionFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppStatusGetActionForm' }),
)

export type AppStatusGetActionForm = v.InferOutput<typeof AppStatusGetActionFormSchema>

export const AppStatusGetAssigneeEntityFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppStatusGetAssigneeEntityForm' }),
)

export type AppStatusGetAssigneeEntityForm = v.InferOutput<
  typeof AppStatusGetAssigneeEntityFormSchema
>

export const AppStatusGetStateFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppStatusGetStateForm' }),
)

export type AppStatusGetStateForm = v.InferOutput<typeof AppStatusGetStateFormSchema>

export const AppViewsGetBuiltinCalendarViewOutputFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppViewsGetBuiltinCalendarViewOutputForm' }),
)

export type AppViewsGetBuiltinCalendarViewOutputForm = v.InferOutput<
  typeof AppViewsGetBuiltinCalendarViewOutputFormSchema
>

export const AppViewsGetBuiltinListViewOutputFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppViewsGetBuiltinListViewOutputForm' }),
)

export type AppViewsGetBuiltinListViewOutputForm = v.InferOutput<
  typeof AppViewsGetBuiltinListViewOutputFormSchema
>

export const AppViewsGetCalendarViewOutputFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppViewsGetCalendarViewOutputForm' }),
)

export type AppViewsGetCalendarViewOutputForm = v.InferOutput<
  typeof AppViewsGetCalendarViewOutputFormSchema
>

export const AppViewsGetCustomViewOutputFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppViewsGetCustomViewOutputForm' }),
)

export type AppViewsGetCustomViewOutputForm = v.InferOutput<
  typeof AppViewsGetCustomViewOutputFormSchema
>

export const AppViewsGetListViewOutputFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppViewsGetListViewOutputForm' }),
)

export type AppViewsGetListViewOutputForm = v.InferOutput<
  typeof AppViewsGetListViewOutputFormSchema
>

export const BulkRequestPostRecordAssigneesPutFormSchema = v.pipe(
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
    assignees: v.array(v.string()),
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
  }),
  v.metadata({ ref: 'BulkRequestPostRecordAssigneesPutForm' }),
)

export type BulkRequestPostRecordAssigneesPutForm = v.InferOutput<
  typeof BulkRequestPostRecordAssigneesPutFormSchema
>

export const BulkRequestPostRecordAssigneesPutOutputFormSchema = v.pipe(
  v.partial(v.object({ revision: v.string() })),
  v.metadata({ ref: 'BulkRequestPostRecordAssigneesPutOutputForm' }),
)

export type BulkRequestPostRecordAssigneesPutOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordAssigneesPutOutputFormSchema
>

export const BulkRequestPostRecordBeanSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BulkRequestPostRecordBean' }),
)

export type BulkRequestPostRecordBean = v.InferOutput<typeof BulkRequestPostRecordBeanSchema>

export const BulkRequestPostUpdateKeySchema = v.pipe(
  v.object({ field: v.string(), value: v.pipe(v.string(), v.maxCodePoints(64)) }),
  v.metadata({ ref: 'BulkRequestPostUpdateKey' }),
)

export type BulkRequestPostUpdateKey = v.InferOutput<typeof BulkRequestPostUpdateKeySchema>

export const SingleFileSimpleValueSchema = v.pipe(
  v.object({
    size: v.optional(v.string()),
    name: v.optional(v.string()),
    fileKey: v.string(),
    contentType: v.optional(v.string()),
  }),
  v.metadata({ ref: 'SingleFileSimpleValue' }),
)

export type SingleFileSimpleValue = v.InferOutput<typeof SingleFileSimpleValueSchema>

export const GroupEntitySimpleValueSchema = v.pipe(
  v.object({ code: v.string(), name: v.optional(v.string()) }),
  v.metadata({ ref: 'GroupEntitySimpleValue' }),
)

export type GroupEntitySimpleValue = v.InferOutput<typeof GroupEntitySimpleValueSchema>

export const OrganizationEntitySimpleValueSchema = v.pipe(
  v.object({ code: v.string(), name: v.optional(v.string()) }),
  v.metadata({ ref: 'OrganizationEntitySimpleValue' }),
)

export type OrganizationEntitySimpleValue = v.InferOutput<
  typeof OrganizationEntitySimpleValueSchema
>

export const UserEntitySimpleValueSchema = v.pipe(
  v.object({ code: v.string(), name: v.optional(v.string()) }),
  v.metadata({ ref: 'UserEntitySimpleValue' }),
)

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
  v.pipe(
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
  ),
  v.metadata({ ref: 'RecordWritableObject' }),
)

export type RecordWritableObject = v.InferOutput<typeof RecordWritableObjectSchema>

type SimpleRowWritableValueType = {
  id?: string | undefined
  value?: { [key: string]: v.InferOutput<typeof RecordWritableObjectSchema> } | undefined
}

export const SimpleRowWritableValueSchema: v.GenericSchema<SimpleRowWritableValueType> = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SimpleRowWritableValue' }),
)

export type SimpleRowWritableValue = v.InferOutput<typeof SimpleRowWritableValueSchema>

export const BulkRequestPostRecordFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BulkRequestPostRecordForm' }),
)

export type BulkRequestPostRecordForm = v.InferOutput<typeof BulkRequestPostRecordFormSchema>

export const BulkRequestPostRecordPostFormSchema = v.pipe(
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
    record: v.record(v.string(), RecordWritableObjectSchema),
  }),
  v.metadata({ ref: 'BulkRequestPostRecordPostForm' }),
)

export type BulkRequestPostRecordPostForm = v.InferOutput<
  typeof BulkRequestPostRecordPostFormSchema
>

export const BulkRequestPostRecordPostOutputFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BulkRequestPostRecordPostOutputForm' }),
)

export type BulkRequestPostRecordPostOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordPostOutputFormSchema
>

export const BulkRequestPostRecordPutFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'BulkRequestPostRecordPutForm' }),
)

export type BulkRequestPostRecordPutForm = v.InferOutput<typeof BulkRequestPostRecordPutFormSchema>

export const BulkRequestPostRecordPutOutputFormSchema = v.pipe(
  v.partial(v.object({ revision: v.string() })),
  v.metadata({ ref: 'BulkRequestPostRecordPutOutputForm' }),
)

export type BulkRequestPostRecordPutOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordPutOutputFormSchema
>

export const BulkRequestPostRecordsDeleteFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'BulkRequestPostRecordsDeleteForm' }),
)

export type BulkRequestPostRecordsDeleteForm = v.InferOutput<
  typeof BulkRequestPostRecordsDeleteFormSchema
>

export const BulkRequestPostRecordsDeleteOutputFormSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BulkRequestPostRecordsDeleteOutputForm' }),
)

export type BulkRequestPostRecordsDeleteOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordsDeleteOutputFormSchema
>

export const BulkRequestPostRecordsPostFormSchema = v.pipe(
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
    records: v.array(v.record(v.string(), RecordWritableObjectSchema)),
  }),
  v.metadata({ ref: 'BulkRequestPostRecordsPostForm' }),
)

export type BulkRequestPostRecordsPostForm = v.InferOutput<
  typeof BulkRequestPostRecordsPostFormSchema
>

export const BulkRequestPostRecordsPostOutputFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BulkRequestPostRecordsPostOutputForm' }),
)

export type BulkRequestPostRecordsPostOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordsPostOutputFormSchema
>

export const BulkRequestPostRecordsPutFormSchema = v.pipe(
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
    records: v.array(BulkRequestPostRecordFormSchema),
    upsert: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'BulkRequestPostRecordsPutForm' }),
)

export type BulkRequestPostRecordsPutForm = v.InferOutput<
  typeof BulkRequestPostRecordsPutFormSchema
>

export const BulkRequestPostUpsertRecordBeanSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BulkRequestPostUpsertRecordBean' }),
)

export type BulkRequestPostUpsertRecordBean = v.InferOutput<
  typeof BulkRequestPostUpsertRecordBeanSchema
>

export const BulkRequestPostRecordsPutOutputFormSchema = v.pipe(
  v.partial(
    v.object({
      records: v.union([
        v.array(BulkRequestPostRecordBeanSchema),
        v.array(BulkRequestPostUpsertRecordBeanSchema),
      ]),
    }),
  ),
  v.metadata({ ref: 'BulkRequestPostRecordsPutOutputForm' }),
)

export type BulkRequestPostRecordsPutOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordsPutOutputFormSchema
>

export const BulkRequestPostRecordsStatusPutFormRecordSchema = v.pipe(
  v.object({
    action: v.string(),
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
  }),
  v.metadata({ ref: 'BulkRequestPostRecordsStatusPutFormRecord' }),
)

export type BulkRequestPostRecordsStatusPutFormRecord = v.InferOutput<
  typeof BulkRequestPostRecordsStatusPutFormRecordSchema
>

export const BulkRequestPostRecordsStatusPutFormSchema = v.pipe(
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
    records: v.array(BulkRequestPostRecordsStatusPutFormRecordSchema),
  }),
  v.metadata({ ref: 'BulkRequestPostRecordsStatusPutForm' }),
)

export type BulkRequestPostRecordsStatusPutForm = v.InferOutput<
  typeof BulkRequestPostRecordsStatusPutFormSchema
>

export const BulkRequestPostRecordsStatusPutOutputFormRecordSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BulkRequestPostRecordsStatusPutOutputFormRecord' }),
)

export type BulkRequestPostRecordsStatusPutOutputFormRecord = v.InferOutput<
  typeof BulkRequestPostRecordsStatusPutOutputFormRecordSchema
>

export const BulkRequestPostRecordsStatusPutOutputFormSchema = v.pipe(
  v.partial(v.object({ records: v.array(BulkRequestPostRecordsStatusPutOutputFormRecordSchema) })),
  v.metadata({ ref: 'BulkRequestPostRecordsStatusPutOutputForm' }),
)

export type BulkRequestPostRecordsStatusPutOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordsStatusPutOutputFormSchema
>

export const BulkRequestPostRecordStatusPutFormSchema = v.pipe(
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
    action: v.string(),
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
  }),
  v.metadata({ ref: 'BulkRequestPostRecordStatusPutForm' }),
)

export type BulkRequestPostRecordStatusPutForm = v.InferOutput<
  typeof BulkRequestPostRecordStatusPutFormSchema
>

export const BulkRequestPostRecordStatusPutOutputFormSchema = v.pipe(
  v.partial(v.object({ revision: v.string() })),
  v.metadata({ ref: 'BulkRequestPostRecordStatusPutOutputForm' }),
)

export type BulkRequestPostRecordStatusPutOutputForm = v.InferOutput<
  typeof BulkRequestPostRecordStatusPutOutputFormSchema
>

export const BulkRequestPostRequestFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BulkRequestPostRequestForm' }),
)

export type BulkRequestPostRequestForm = v.InferOutput<typeof BulkRequestPostRequestFormSchema>

export const CalcSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('CALC'), value: v.optional(v.string()) }),
    v.description('Calculated'),
    v.metadata({ examples: [{ type: 'CALC', value: '777888999' }] }),
  ),
  v.metadata({ ref: 'CalcSimpleValue' }),
)

export type CalcSimpleValue = v.InferOutput<typeof CalcSimpleValueSchema>

export const CategorySimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('CATEGORY'), value: v.optional(v.array(v.string())) }),
    v.description('Categories'),
    v.metadata({ examples: [{ type: 'CATEGORY', value: ['category1', 'category2'] }] }),
  ),
  v.metadata({ ref: 'CategorySimpleValue' }),
)

export type CategorySimpleValue = v.InferOutput<typeof CategorySimpleValueSchema>

export const CheckBoxSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('CHECK_BOX'), value: v.array(v.string()) }),
    v.description('Check box'),
    v.metadata({ examples: [{ type: 'CHECK_BOX', value: ['Choice 1', 'Choice 2'] }] }),
  ),
  v.metadata({ ref: 'CheckBoxSimpleValue' }),
)

export type CheckBoxSimpleValue = v.InferOutput<typeof CheckBoxSimpleValueSchema>

export const CreatedTimeSimpleValueSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreatedTimeSimpleValue' }),
)

export type CreatedTimeSimpleValue = v.InferOutput<typeof CreatedTimeSimpleValueSchema>

export const CreatorSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('CREATOR'), value: UserEntitySimpleValueSchema }),
    v.description('Created by'),
    v.metadata({ examples: [{ type: 'CREATOR', value: { code: 'john-d', name: 'John Doe' } }] }),
  ),
  v.metadata({ ref: 'CreatorSimpleValue' }),
)

export type CreatorSimpleValue = v.InferOutput<typeof CreatorSimpleValueSchema>

export const DateSimpleValueSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DateSimpleValue' }),
)

export type DateSimpleValue = v.InferOutput<typeof DateSimpleValueSchema>

export const DatetimeSimpleValueSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DatetimeSimpleValue' }),
)

export type DatetimeSimpleValue = v.InferOutput<typeof DatetimeSimpleValueSchema>

export const DecimalSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('NUMBER'), value: v.optional(v.string()) }),
    v.description('Number'),
    v.metadata({ examples: [{ type: 'NUMBER', value: '777' }] }),
  ),
  v.metadata({ ref: 'DecimalSimpleValue' }),
)

export type DecimalSimpleValue = v.InferOutput<typeof DecimalSimpleValueSchema>

export const EditorSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('RICH_TEXT'), value: v.optional(v.string()) }),
    v.description('Rich text'),
  ),
  v.metadata({ ref: 'EditorSimpleValue' }),
)

export type EditorSimpleValue = v.InferOutput<typeof EditorSimpleValueSchema>

export const FieldAclGetEntityRightSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FieldAclGetEntityRight' }),
)

export type FieldAclGetEntityRight = v.InferOutput<typeof FieldAclGetEntityRightSchema>

export const FieldAclGetRightSchema = v.pipe(
  v.partial(v.object({ code: v.string(), entities: v.array(FieldAclGetEntityRightSchema) })),
  v.metadata({ ref: 'FieldAclGetRight' }),
)

export type FieldAclGetRight = v.InferOutput<typeof FieldAclGetRightSchema>

export const FieldAclPutFieldRightEntitySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'FieldAclPutFieldRightEntity' }),
)

export type FieldAclPutFieldRightEntity = v.InferOutput<typeof FieldAclPutFieldRightEntitySchema>

export const FieldAclPutRightSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description('The field code of the field to set permissions around.'),
    ),
    entities: v.pipe(
      v.array(FieldAclPutFieldRightEntitySchema),
      v.description(
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
      ),
    ),
  }),
  v.metadata({ ref: 'FieldAclPutRight' }),
)

export type FieldAclPutRight = v.InferOutput<typeof FieldAclPutRightSchema>

export const FileSimpleValueSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FileSimpleValue' }),
)

export type FileSimpleValue = v.InferOutput<typeof FileSimpleValueSchema>

export const FormGetBultinPropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetBultinProperties' }),
)

export type FormGetBultinProperties = v.InferOutput<typeof FormGetBultinPropertiesSchema>

export const FormGetCalcSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetCalcSimpleProperties' }),
)

export type FormGetCalcSimpleProperties = v.InferOutput<typeof FormGetCalcSimplePropertiesSchema>

export const FormGetDateSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetDateSimpleProperties' }),
)

export type FormGetDateSimpleProperties = v.InferOutput<typeof FormGetDateSimplePropertiesSchema>

export const FormGetDatetimeSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetDatetimeSimpleProperties' }),
)

export type FormGetDatetimeSimpleProperties = v.InferOutput<
  typeof FormGetDatetimeSimplePropertiesSchema
>

export const FormGetDecimalSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetDecimalSimpleProperties' }),
)

export type FormGetDecimalSimpleProperties = v.InferOutput<
  typeof FormGetDecimalSimplePropertiesSchema
>

export const FormGetEditorSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetEditorSimpleProperties' }),
)

export type FormGetEditorSimpleProperties = v.InferOutput<
  typeof FormGetEditorSimplePropertiesSchema
>

export const FormGetFileSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetFileSimpleProperties' }),
)

export type FormGetFileSimpleProperties = v.InferOutput<typeof FormGetFileSimplePropertiesSchema>

export const FormGetGroupSelectSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetGroupSelectSimpleProperties' }),
)

export type FormGetGroupSelectSimpleProperties = v.InferOutput<
  typeof FormGetGroupSelectSimplePropertiesSchema
>

export const FormGetLabelPropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetLabelProperties' }),
)

export type FormGetLabelProperties = v.InferOutput<typeof FormGetLabelPropertiesSchema>

export const FormGetLayoutPropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetLayoutProperties' }),
)

export type FormGetLayoutProperties = v.InferOutput<typeof FormGetLayoutPropertiesSchema>

export const FormGetLinkSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetLinkSimpleProperties' }),
)

export type FormGetLinkSimpleProperties = v.InferOutput<typeof FormGetLinkSimplePropertiesSchema>

export const FormGetLookupSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetLookupSimpleProperties' }),
)

export type FormGetLookupSimpleProperties = v.InferOutput<
  typeof FormGetLookupSimplePropertiesSchema
>

export const FormGetMultipleLineTextSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetMultipleLineTextSimpleProperties' }),
)

export type FormGetMultipleLineTextSimpleProperties = v.InferOutput<
  typeof FormGetMultipleLineTextSimplePropertiesSchema
>

export const FormGetMultipleSelectSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetMultipleSelectSimpleProperties' }),
)

export type FormGetMultipleSelectSimpleProperties = v.InferOutput<
  typeof FormGetMultipleSelectSimplePropertiesSchema
>

export const FormGetOrganizationSelectSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetOrganizationSelectSimpleProperties' }),
)

export type FormGetOrganizationSelectSimpleProperties = v.InferOutput<
  typeof FormGetOrganizationSelectSimplePropertiesSchema
>

export const FormGetReferenceTableLayoutPropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetReferenceTableLayoutProperties' }),
)

export type FormGetReferenceTableLayoutProperties = v.InferOutput<
  typeof FormGetReferenceTableLayoutPropertiesSchema
>

export const FormGetSingleLineTextSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetSingleLineTextSimpleProperties' }),
)

export type FormGetSingleLineTextSimpleProperties = v.InferOutput<
  typeof FormGetSingleLineTextSimplePropertiesSchema
>

export const FormGetSingleSelectSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetSingleSelectSimpleProperties' }),
)

export type FormGetSingleSelectSimpleProperties = v.InferOutput<
  typeof FormGetSingleSelectSimplePropertiesSchema
>

export const FormGetSpacerPropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetSpacerProperties' }),
)

export type FormGetSpacerProperties = v.InferOutput<typeof FormGetSpacerPropertiesSchema>

export const FormGetTimeSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetTimeSimpleProperties' }),
)

export type FormGetTimeSimpleProperties = v.InferOutput<typeof FormGetTimeSimplePropertiesSchema>

export const FormGetUserSelectSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FormGetUserSelectSimpleProperties' }),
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
  v.pipe(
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
    ),
    v.metadata({ ref: 'FormGetSubTableLayoutProperties' }),
  )

export type FormGetSubTableLayoutProperties = v.InferOutput<
  typeof FormGetSubTableLayoutPropertiesSchema
>

export const GroupSelectSimpleValueSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GroupSelectSimpleValue' }),
)

export type GroupSelectSimpleValue = v.InferOutput<typeof GroupSelectSimpleValueSchema>

export const GuestsPostGuestUserFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GuestsPostGuestUserForm' }),
)

export type GuestsPostGuestUserForm = v.InferOutput<typeof GuestsPostGuestUserFormSchema>

export const KintoneErrorSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'KintoneError' }),
)

export type KintoneError = v.InferOutput<typeof KintoneErrorSchema>

export const LinkSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('LINK'), value: v.optional(v.string()) }),
    v.description('Link'),
    v.metadata({ examples: [{ type: 'LINK', value: 'https://www.kintone.com/' }] }),
  ),
  v.metadata({ ref: 'LinkSimpleValue' }),
)

export type LinkSimpleValue = v.InferOutput<typeof LinkSimpleValueSchema>

export const ModifiedAtSimpleValueSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ModifiedAtSimpleValue' }),
)

export type ModifiedAtSimpleValue = v.InferOutput<typeof ModifiedAtSimpleValueSchema>

export const ModifierSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.literal('MODIFIER'),
      value: v.object({ code: v.string(), name: v.optional(v.string()) }),
    }),
    v.description('Updated by'),
    v.metadata({ examples: [{ type: 'MODIFIER', value: { code: 'john-d', name: 'John Doe' } }] }),
  ),
  v.metadata({ ref: 'ModifierSimpleValue' }),
)

export type ModifierSimpleValue = v.InferOutput<typeof ModifierSimpleValueSchema>

export const MultipleLineTextSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('MULTI_LINE_TEXT'), value: v.optional(v.string()) }),
    v.description('Text area'),
    v.metadata({ examples: [{ type: 'MULTI_LINE_TEXT', value: 'Hello\\nKintone' }] }),
  ),
  v.metadata({ ref: 'MultipleLineTextSimpleValue' }),
)

export type MultipleLineTextSimpleValue = v.InferOutput<typeof MultipleLineTextSimpleValueSchema>

export const MultipleSelectSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('MULTI_SELECT'), value: v.array(v.string()) }),
    v.description('Multi-choice'),
    v.metadata({ examples: [{ type: 'MULTI_SELECT', value: ['Choice 1', 'Choice 2'] }] }),
  ),
  v.metadata({ ref: 'MultipleSelectSimpleValue' }),
)

export type MultipleSelectSimpleValue = v.InferOutput<typeof MultipleSelectSimpleValueSchema>

export const OrganizationSelectSimpleValueSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OrganizationSelectSimpleValue' }),
)

export type OrganizationSelectSimpleValue = v.InferOutput<
  typeof OrganizationSelectSimpleValueSchema
>

export const PluginAppsGetAppDtoSchema = v.pipe(
  v.partial(v.object({ name: v.string(), id: v.string() })),
  v.metadata({ ref: 'PluginAppsGetAppDto' }),
)

export type PluginAppsGetAppDto = v.InferOutput<typeof PluginAppsGetAppDtoSchema>

export const PluginsGetPluginDtoSchema = v.pipe(
  v.partial(
    v.object({
      isMarketPlugin: v.boolean(),
      name: v.string(),
      description: v.string(),
      id: v.string(),
      version: v.string(),
    }),
  ),
  v.metadata({ ref: 'PluginsGetPluginDto' }),
)

export type PluginsGetPluginDto = v.InferOutput<typeof PluginsGetPluginDtoSchema>

export const PluginsRequiredGetPluginDtoSchema = v.pipe(
  v.partial(v.object({ isMarketPlugin: v.boolean(), name: v.string(), id: v.string() })),
  v.metadata({ ref: 'PluginsRequiredGetPluginDto' }),
)

export type PluginsRequiredGetPluginDto = v.InferOutput<typeof PluginsRequiredGetPluginDtoSchema>

export const PreviewAppAclGetRightSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppAclGetRight' }),
)

export type PreviewAppAclGetRight = v.InferOutput<typeof PreviewAppAclGetRightSchema>

export const PreviewAppAclPutRightSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppAclPutRight' }),
)

export type PreviewAppAclPutRight = v.InferOutput<typeof PreviewAppAclPutRightSchema>

export const PreviewAppActionsGetUrlMappingSchema = v.pipe(
  v.partial(v.object({ destField: v.string(), srcType: v.literal('RECORD_URL') })),
  v.metadata({ ref: 'PreviewAppActionsGetUrlMapping' }),
)

export type PreviewAppActionsGetUrlMapping = v.InferOutput<
  typeof PreviewAppActionsGetUrlMappingSchema
>

export const PreviewAppActionsGetFieldMappingSchema = v.pipe(
  v.partial(v.object({ destField: v.string(), srcType: v.literal('FIELD'), srcField: v.string() })),
  v.metadata({ ref: 'PreviewAppActionsGetFieldMapping' }),
)

export type PreviewAppActionsGetFieldMapping = v.InferOutput<
  typeof PreviewAppActionsGetFieldMappingSchema
>

export const PreviewAppActionsGetEntitySchema = v.pipe(
  v.partial(v.object({ code: v.string(), type: v.picklist(['USER', 'GROUP', 'ORGANIZATION']) })),
  v.metadata({ ref: 'PreviewAppActionsGetEntity' }),
)

export type PreviewAppActionsGetEntity = v.InferOutput<typeof PreviewAppActionsGetEntitySchema>

export const PreviewAppActionsGetActionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppActionsGetAction' }),
)

export type PreviewAppActionsGetAction = v.InferOutput<typeof PreviewAppActionsGetActionSchema>

export const PreviewAppActionsPutFieldMappingSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppActionsPutFieldMapping' }),
)

export type PreviewAppActionsPutFieldMapping = v.InferOutput<
  typeof PreviewAppActionsPutFieldMappingSchema
>

export const PreviewAppActionsPutUrlMappingSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppActionsPutUrlMapping' }),
)

export type PreviewAppActionsPutUrlMapping = v.InferOutput<
  typeof PreviewAppActionsPutUrlMappingSchema
>

export const PreviewAppActionsPutEntitySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppActionsPutEntity' }),
)

export type PreviewAppActionsPutEntity = v.InferOutput<typeof PreviewAppActionsPutEntitySchema>

export const PreviewAppActionsPutActionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PreviewAppActionsPutAction' }),
)

export type PreviewAppActionsPutAction = v.InferOutput<typeof PreviewAppActionsPutActionSchema>

export const PreviewAppActionsPutActionResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppActionsPutActionResult' }),
)

export type PreviewAppActionsPutActionResult = v.InferOutput<
  typeof PreviewAppActionsPutActionResultSchema
>

export const PreviewAppCustomizeGetFileContentFormSchema = v.pipe(
  v.object({
    file: v.object({
      size: v.optional(v.string()),
      name: v.optional(v.string()),
      fileKey: v.string(),
      contentType: v.optional(v.string()),
    }),
    type: v.picklist(['URL', 'FILE']),
  }),
  v.metadata({ ref: 'PreviewAppCustomizeGetFileContentForm' }),
)

export type PreviewAppCustomizeGetFileContentForm = v.InferOutput<
  typeof PreviewAppCustomizeGetFileContentFormSchema
>

export const PreviewAppCustomizeGetUrlContentFormSchema = v.pipe(
  v.object({ type: v.picklist(['URL', 'FILE']), url: v.string() }),
  v.metadata({ ref: 'PreviewAppCustomizeGetUrlContentForm' }),
)

export type PreviewAppCustomizeGetUrlContentForm = v.InferOutput<
  typeof PreviewAppCustomizeGetUrlContentFormSchema
>

export const PreviewAppCustomizePutFileContentFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppCustomizePutFileContentForm' }),
)

export type PreviewAppCustomizePutFileContentForm = v.InferOutput<
  typeof PreviewAppCustomizePutFileContentFormSchema
>

export const PreviewAppCustomizePutUrlContentFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppCustomizePutUrlContentForm' }),
)

export type PreviewAppCustomizePutUrlContentForm = v.InferOutput<
  typeof PreviewAppCustomizePutUrlContentFormSchema
>

export const PreviewAppDeployGetAppFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppDeployGetAppForm' }),
)

export type PreviewAppDeployGetAppForm = v.InferOutput<typeof PreviewAppDeployGetAppFormSchema>

export const PreviewAppDeployPostAppFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppDeployPostAppForm' }),
)

export type PreviewAppDeployPostAppForm = v.InferOutput<typeof PreviewAppDeployPostAppFormSchema>

export const PreviewAppFormFieldsGetCalcFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetCalcFieldForm' }),
)

export type PreviewAppFormFieldsGetCalcFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetCalcFieldFormSchema
>

export const PreviewAppFormFieldsGetCategoryFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetCategoryFieldForm' }),
)

export type PreviewAppFormFieldsGetCategoryFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetCategoryFieldFormSchema
>

export const PreviewAppFormFieldsGetDateFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetDateFieldForm' }),
)

export type PreviewAppFormFieldsGetDateFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetDateFieldFormSchema
>

export const PreviewAppFormFieldsGetDatetimeFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetDatetimeFieldForm' }),
)

export type PreviewAppFormFieldsGetDatetimeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsGetDecimalFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetDecimalFieldForm' }),
)

export type PreviewAppFormFieldsGetDecimalFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetDecimalFieldFormSchema
>

export const PreviewAppFormFieldsGetEditorFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetEditorFieldForm' }),
)

export type PreviewAppFormFieldsGetEditorFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetEditorFieldFormSchema
>

export const PreviewAppFormFieldsGetEntityFormSchema = v.pipe(
  v.object({ code: v.string(), type: v.picklist(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']) }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetEntityForm' }),
)

export type PreviewAppFormFieldsGetEntityForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetEntityFormSchema
>

export const PreviewAppFormFieldsGetFieldMappingFormSchema = v.pipe(
  v.partial(v.object({ relatedField: v.string(), field: v.string() })),
  v.metadata({ ref: 'PreviewAppFormFieldsGetFieldMappingForm' }),
)

export type PreviewAppFormFieldsGetFieldMappingForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetFieldMappingFormSchema
>

export const PreviewAppFormFieldsGetFileFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetFileFieldForm' }),
)

export type PreviewAppFormFieldsGetFileFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetFileFieldFormSchema
>

export const PreviewAppFormFieldsGetGroupFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetGroupFieldForm' }),
)

export type PreviewAppFormFieldsGetGroupFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetGroupFieldFormSchema
>

export const PreviewAppFormFieldsGetGroupSelectFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetGroupSelectFieldForm' }),
)

export type PreviewAppFormFieldsGetGroupSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetLinkFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetLinkFieldForm' }),
)

export type PreviewAppFormFieldsGetLinkFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetLinkFieldFormSchema
>

export const PreviewAppFormFieldsGetLookupFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetLookupFieldForm' }),
)

export type PreviewAppFormFieldsGetLookupFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetLookupFieldFormSchema
>

export const PreviewAppFormFieldsGetModifiedAtFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetModifiedAtFieldForm' }),
)

export type PreviewAppFormFieldsGetModifiedAtFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsGetModifierFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetModifierFieldForm' }),
)

export type PreviewAppFormFieldsGetModifierFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetModifierFieldFormSchema
>

export const PreviewAppFormFieldsGetOptionFormSchema = v.pipe(
  v.object({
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
    label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetOptionForm' }),
)

export type PreviewAppFormFieldsGetOptionForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetOptionFormSchema
>

export const PreviewAppFormFieldsGetMultipleCheckFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetMultipleCheckFieldForm' }),
)

export type PreviewAppFormFieldsGetMultipleCheckFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetMultipleLineTextFieldForm' }),
)

export type PreviewAppFormFieldsGetMultipleLineTextFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsGetMultipleSelectFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetMultipleSelectFieldForm' }),
)

export type PreviewAppFormFieldsGetMultipleSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetOrganizationSelectFieldForm' }),
)

export type PreviewAppFormFieldsGetOrganizationSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetRecordIdFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetRecordIdFieldForm' }),
)

export type PreviewAppFormFieldsGetRecordIdFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsGetReferenceTableFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetReferenceTableFieldForm' }),
)

export type PreviewAppFormFieldsGetReferenceTableFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleCheckFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetSingleCheckFieldForm' }),
)

export type PreviewAppFormFieldsGetSingleCheckFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleLineTextFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetSingleLineTextFieldForm' }),
)

export type PreviewAppFormFieldsGetSingleLineTextFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleSelectFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetSingleSelectFieldForm' }),
)

export type PreviewAppFormFieldsGetSingleSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetStatusAssigneeFieldForm' }),
)

export type PreviewAppFormFieldsGetStatusAssigneeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsGetStatusFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetStatusFieldForm' }),
)

export type PreviewAppFormFieldsGetStatusFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetStatusFieldFormSchema
>

export const PreviewAppFormFieldsGetTimeFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetTimeFieldForm' }),
)

export type PreviewAppFormFieldsGetTimeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetTimeFieldFormSchema
>

export const PreviewAppFormFieldsGetUserSelectFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsGetUserSelectFieldForm' }),
)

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
  v.pipe(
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
    }),
    v.metadata({ ref: 'PreviewAppFormFieldsGetTableForm' }),
  )

export type PreviewAppFormFieldsGetTableForm = v.InferOutput<
  typeof PreviewAppFormFieldsGetTableFormSchema
>

export const PreviewAppFormFieldsPostCalcFieldFormSchema = v.pipe(
  v.object({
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
        v.description(
          'The formula expression used in the field.\nRequired in the Calculated field.',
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostCalcFieldForm' }),
)

export type PreviewAppFormFieldsPostCalcFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostCalcFieldFormSchema
>

export const PreviewAppFormFieldsPostCategoryFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostCategoryFieldForm' }),
)

export type PreviewAppFormFieldsPostCategoryFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostCategoryFieldFormSchema
>

export const PreviewAppFormFieldsPostDateFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostDateFieldForm' }),
)

export type PreviewAppFormFieldsPostDateFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostDateFieldFormSchema
>

export const PreviewAppFormFieldsPostDatetimeFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostDatetimeFieldForm' }),
)

export type PreviewAppFormFieldsPostDatetimeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsPostDecimalFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostDecimalFieldForm' }),
)

export type PreviewAppFormFieldsPostDecimalFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostDecimalFieldFormSchema
>

export const PreviewAppFormFieldsPostEditorFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostEditorFieldForm' }),
)

export type PreviewAppFormFieldsPostEditorFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostEditorFieldFormSchema
>

export const PreviewAppFormFieldsPostEntityFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostEntityForm' }),
)

export type PreviewAppFormFieldsPostEntityForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostEntityFormSchema
>

export const PreviewAppFormFieldsPostFieldMappingFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppFormFieldsPostFieldMappingForm' }),
)

export type PreviewAppFormFieldsPostFieldMappingForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostFieldMappingFormSchema
>

export const PreviewAppFormFieldsPostFileFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostFileFieldForm' }),
)

export type PreviewAppFormFieldsPostFileFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostFileFieldFormSchema
>

export const PreviewAppFormFieldsPostGroupFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostGroupFieldForm' }),
)

export type PreviewAppFormFieldsPostGroupFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostGroupFieldFormSchema
>

export const PreviewAppFormFieldsPostGroupSelectFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostGroupSelectFieldForm' }),
)

export type PreviewAppFormFieldsPostGroupSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostLinkFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostLinkFieldForm' }),
)

export type PreviewAppFormFieldsPostLinkFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostLinkFieldFormSchema
>

export const PreviewAppFormFieldsPostLookupFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostLookupFieldForm' }),
)

export type PreviewAppFormFieldsPostLookupFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostLookupFieldFormSchema
>

export const PreviewAppFormFieldsPostModifiedAtFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostModifiedAtFieldForm' }),
)

export type PreviewAppFormFieldsPostModifiedAtFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsPostModifierFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostModifierFieldForm' }),
)

export type PreviewAppFormFieldsPostModifierFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostModifierFieldFormSchema
>

export const PreviewAppFormFieldsPostOptionFormSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PreviewAppFormFieldsPostOptionForm' }),
)

export type PreviewAppFormFieldsPostOptionForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostOptionFormSchema
>

export const PreviewAppFormFieldsPostMultipleCheckFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostMultipleCheckFieldForm' }),
)

export type PreviewAppFormFieldsPostMultipleCheckFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostMultipleLineTextFieldForm' }),
)

export type PreviewAppFormFieldsPostMultipleLineTextFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPostMultipleSelectFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostMultipleSelectFieldForm' }),
)

export type PreviewAppFormFieldsPostMultipleSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostOrganizationSelectFieldForm' }),
)

export type PreviewAppFormFieldsPostOrganizationSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostRecordIdFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostRecordIdFieldForm' }),
)

export type PreviewAppFormFieldsPostRecordIdFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsPostReferenceTableFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostReferenceTableFieldForm' }),
)

export type PreviewAppFormFieldsPostReferenceTableFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleCheckFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostSingleCheckFieldForm' }),
)

export type PreviewAppFormFieldsPostSingleCheckFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleLineTextFieldFormSchema = v.pipe(
  v.object({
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
        v.description(
          'The formula expression used in the field.\nRequired in the Calculated field.',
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostSingleLineTextFieldForm' }),
)

export type PreviewAppFormFieldsPostSingleLineTextFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleSelectFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostSingleSelectFieldForm' }),
)

export type PreviewAppFormFieldsPostSingleSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostStatusAssigneeFieldForm' }),
)

export type PreviewAppFormFieldsPostStatusAssigneeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsPostStatusFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostStatusFieldForm' }),
)

export type PreviewAppFormFieldsPostStatusFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostStatusFieldFormSchema
>

export const PreviewAppFormFieldsPostTimeFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostTimeFieldForm' }),
)

export type PreviewAppFormFieldsPostTimeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostTimeFieldFormSchema
>

export const PreviewAppFormFieldsPostUserSelectFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPostUserSelectFieldForm' }),
)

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
  v.pipe(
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
    }),
    v.metadata({ ref: 'PreviewAppFormFieldsPostTableForm' }),
  )

export type PreviewAppFormFieldsPostTableForm = v.InferOutput<
  typeof PreviewAppFormFieldsPostTableFormSchema
>

export const PreviewAppFormFieldsPutCalcFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutCalcFieldForm' }),
)

export type PreviewAppFormFieldsPutCalcFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutCalcFieldFormSchema
>

export const PreviewAppFormFieldsPutCategoryFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutCategoryFieldForm' }),
)

export type PreviewAppFormFieldsPutCategoryFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutCategoryFieldFormSchema
>

export const PreviewAppFormFieldsPutDateFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutDateFieldForm' }),
)

export type PreviewAppFormFieldsPutDateFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutDateFieldFormSchema
>

export const PreviewAppFormFieldsPutDatetimeFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutDatetimeFieldForm' }),
)

export type PreviewAppFormFieldsPutDatetimeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsPutDecimalFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutDecimalFieldForm' }),
)

export type PreviewAppFormFieldsPutDecimalFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutDecimalFieldFormSchema
>

export const PreviewAppFormFieldsPutEditorFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutEditorFieldForm' }),
)

export type PreviewAppFormFieldsPutEditorFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutEditorFieldFormSchema
>

export const PreviewAppFormFieldsPutEntityFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutEntityForm' }),
)

export type PreviewAppFormFieldsPutEntityForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutEntityFormSchema
>

export const PreviewAppFormFieldsPutFieldMappingFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppFormFieldsPutFieldMappingForm' }),
)

export type PreviewAppFormFieldsPutFieldMappingForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutFieldMappingFormSchema
>

export const PreviewAppFormFieldsPutFileFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutFileFieldForm' }),
)

export type PreviewAppFormFieldsPutFileFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutFileFieldFormSchema
>

export const PreviewAppFormFieldsPutGroupFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutGroupFieldForm' }),
)

export type PreviewAppFormFieldsPutGroupFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutGroupFieldFormSchema
>

export const PreviewAppFormFieldsPutGroupSelectFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutGroupSelectFieldForm' }),
)

export type PreviewAppFormFieldsPutGroupSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutLinkFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutLinkFieldForm' }),
)

export type PreviewAppFormFieldsPutLinkFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutLinkFieldFormSchema
>

export const PreviewAppFormFieldsPutLookupFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutLookupFieldForm' }),
)

export type PreviewAppFormFieldsPutLookupFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutLookupFieldFormSchema
>

export const PreviewAppFormFieldsPutModifiedAtFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutModifiedAtFieldForm' }),
)

export type PreviewAppFormFieldsPutModifiedAtFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsPutModifierFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutModifierFieldForm' }),
)

export type PreviewAppFormFieldsPutModifierFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutModifierFieldFormSchema
>

export const PreviewAppFormFieldsPutOptionFormSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PreviewAppFormFieldsPutOptionForm' }),
)

export type PreviewAppFormFieldsPutOptionForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutOptionFormSchema
>

export const PreviewAppFormFieldsPutMultipleCheckFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutMultipleCheckFieldForm' }),
)

export type PreviewAppFormFieldsPutMultipleCheckFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutMultipleLineTextFieldForm' }),
)

export type PreviewAppFormFieldsPutMultipleLineTextFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPutMultipleSelectFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutMultipleSelectFieldForm' }),
)

export type PreviewAppFormFieldsPutMultipleSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutOrganizationSelectFieldForm' }),
)

export type PreviewAppFormFieldsPutOrganizationSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutRecordIdFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutRecordIdFieldForm' }),
)

export type PreviewAppFormFieldsPutRecordIdFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsPutReferenceTableFieldFormSchema = v.pipe(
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
                    v.description(
                      'The field code of the field selected for **Field in this app**.',
                    ),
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutReferenceTableFieldForm' }),
)

export type PreviewAppFormFieldsPutReferenceTableFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleCheckFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutSingleCheckFieldForm' }),
)

export type PreviewAppFormFieldsPutSingleCheckFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleLineTextFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutSingleLineTextFieldForm' }),
)

export type PreviewAppFormFieldsPutSingleLineTextFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleSelectFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutSingleSelectFieldForm' }),
)

export type PreviewAppFormFieldsPutSingleSelectFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutStatusAssigneeFieldForm' }),
)

export type PreviewAppFormFieldsPutStatusAssigneeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsPutStatusFieldFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutStatusFieldForm' }),
)

export type PreviewAppFormFieldsPutStatusFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutStatusFieldFormSchema
>

export const PreviewAppFormFieldsPutTimeFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutTimeFieldForm' }),
)

export type PreviewAppFormFieldsPutTimeFieldForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutTimeFieldFormSchema
>

export const PreviewAppFormFieldsPutUserSelectFieldFormSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'PreviewAppFormFieldsPutUserSelectFieldForm' }),
)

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
  v.pipe(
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
    }),
    v.metadata({ ref: 'PreviewAppFormFieldsPutTableForm' }),
  )

export type PreviewAppFormFieldsPutTableForm = v.InferOutput<
  typeof PreviewAppFormFieldsPutTableFormSchema
>

export const PreviewAppFormLayoutGetCalcFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetCalcField' }),
)

export type PreviewAppFormLayoutGetCalcField = v.InferOutput<
  typeof PreviewAppFormLayoutGetCalcFieldSchema
>

export const PreviewAppFormLayoutGetCreatedAtFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetCreatedAtField' }),
)

export type PreviewAppFormLayoutGetCreatedAtField = v.InferOutput<
  typeof PreviewAppFormLayoutGetCreatedAtFieldSchema
>

export const PreviewAppFormLayoutGetCreatorFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetCreatorField' }),
)

export type PreviewAppFormLayoutGetCreatorField = v.InferOutput<
  typeof PreviewAppFormLayoutGetCreatorFieldSchema
>

export const PreviewAppFormLayoutGetDateFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetDateField' }),
)

export type PreviewAppFormLayoutGetDateField = v.InferOutput<
  typeof PreviewAppFormLayoutGetDateFieldSchema
>

export const PreviewAppFormLayoutGetDatetimeFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetDatetimeField' }),
)

export type PreviewAppFormLayoutGetDatetimeField = v.InferOutput<
  typeof PreviewAppFormLayoutGetDatetimeFieldSchema
>

export const PreviewAppFormLayoutGetDecimalFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetDecimalField' }),
)

export type PreviewAppFormLayoutGetDecimalField = v.InferOutput<
  typeof PreviewAppFormLayoutGetDecimalFieldSchema
>

export const PreviewAppFormLayoutGetEditorFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetEditorField' }),
)

export type PreviewAppFormLayoutGetEditorField = v.InferOutput<
  typeof PreviewAppFormLayoutGetEditorFieldSchema
>

export const PreviewAppFormLayoutGetFileFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetFileField' }),
)

export type PreviewAppFormLayoutGetFileField = v.InferOutput<
  typeof PreviewAppFormLayoutGetFileFieldSchema
>

export const PreviewAppFormLayoutGetLabelFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetLabelField' }),
)

export type PreviewAppFormLayoutGetLabelField = v.InferOutput<
  typeof PreviewAppFormLayoutGetLabelFieldSchema
>

export const PreviewAppFormLayoutGetSingleLineTextFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetSingleLineTextField' }),
)

export type PreviewAppFormLayoutGetSingleLineTextField = v.InferOutput<
  typeof PreviewAppFormLayoutGetSingleLineTextFieldSchema
>

export const PreviewAppFormLayoutGetMultipleLineTextFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetMultipleLineTextField' }),
)

export type PreviewAppFormLayoutGetMultipleLineTextField = v.InferOutput<
  typeof PreviewAppFormLayoutGetMultipleLineTextFieldSchema
>

export const PreviewAppFormLayoutGetMultipleCheckFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetMultipleCheckField' }),
)

export type PreviewAppFormLayoutGetMultipleCheckField = v.InferOutput<
  typeof PreviewAppFormLayoutGetMultipleCheckFieldSchema
>

export const PreviewAppFormLayoutGetSingleCheckFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetSingleCheckField' }),
)

export type PreviewAppFormLayoutGetSingleCheckField = v.InferOutput<
  typeof PreviewAppFormLayoutGetSingleCheckFieldSchema
>

export const PreviewAppFormLayoutGetSingleSelectFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetSingleSelectField' }),
)

export type PreviewAppFormLayoutGetSingleSelectField = v.InferOutput<
  typeof PreviewAppFormLayoutGetSingleSelectFieldSchema
>

export const PreviewAppFormLayoutGetMultipleSelectFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetMultipleSelectField' }),
)

export type PreviewAppFormLayoutGetMultipleSelectField = v.InferOutput<
  typeof PreviewAppFormLayoutGetMultipleSelectFieldSchema
>

export const PreviewAppFormLayoutGetTimeFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetTimeField' }),
)

export type PreviewAppFormLayoutGetTimeField = v.InferOutput<
  typeof PreviewAppFormLayoutGetTimeFieldSchema
>

export const PreviewAppFormLayoutGetUserSelectFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetUserSelectField' }),
)

export type PreviewAppFormLayoutGetUserSelectField = v.InferOutput<
  typeof PreviewAppFormLayoutGetUserSelectFieldSchema
>

export const PreviewAppFormLayoutGetLinkFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetLinkField' }),
)

export type PreviewAppFormLayoutGetLinkField = v.InferOutput<
  typeof PreviewAppFormLayoutGetLinkFieldSchema
>

export const PreviewAppFormLayoutGetLookupFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetLookupField' }),
)

export type PreviewAppFormLayoutGetLookupField = v.InferOutput<
  typeof PreviewAppFormLayoutGetLookupFieldSchema
>

export const PreviewAppFormLayoutGetReferenceTableFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetReferenceTableField' }),
)

export type PreviewAppFormLayoutGetReferenceTableField = v.InferOutput<
  typeof PreviewAppFormLayoutGetReferenceTableFieldSchema
>

export const PreviewAppFormLayoutGetSpacerFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetSpacerField' }),
)

export type PreviewAppFormLayoutGetSpacerField = v.InferOutput<
  typeof PreviewAppFormLayoutGetSpacerFieldSchema
>

export const PreviewAppFormLayoutGetHrFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetHrField' }),
)

export type PreviewAppFormLayoutGetHrField = v.InferOutput<
  typeof PreviewAppFormLayoutGetHrFieldSchema
>

export const PreviewAppFormLayoutGetRecordIdFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetRecordIdField' }),
)

export type PreviewAppFormLayoutGetRecordIdField = v.InferOutput<
  typeof PreviewAppFormLayoutGetRecordIdFieldSchema
>

export const PreviewAppFormLayoutGetModifierFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetModifierField' }),
)

export type PreviewAppFormLayoutGetModifierField = v.InferOutput<
  typeof PreviewAppFormLayoutGetModifierFieldSchema
>

export const PreviewAppFormLayoutGetModifiedAtFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetModifiedAtField' }),
)

export type PreviewAppFormLayoutGetModifiedAtField = v.InferOutput<
  typeof PreviewAppFormLayoutGetModifiedAtFieldSchema
>

export const PreviewAppFormLayoutGetRowSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetRow' }),
)

export type PreviewAppFormLayoutGetRow = v.InferOutput<typeof PreviewAppFormLayoutGetRowSchema>

export const PreviewAppFormLayoutGetGroupRowSchema = v.pipe(
  v.object({
    layout: v.optional(v.array(PreviewAppFormLayoutGetRowSchema)),
    code: v.pipe(v.string(), v.maxCodePoints(128)),
    type: v.picklist(['ROW', 'SUBTABLE', 'GROUP']),
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetGroupRow' }),
)

export type PreviewAppFormLayoutGetGroupRow = v.InferOutput<
  typeof PreviewAppFormLayoutGetGroupRowSchema
>

export const PreviewAppFormLayoutGetSubtableRowSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutGetSubtableRow' }),
)

export type PreviewAppFormLayoutGetSubtableRow = v.InferOutput<
  typeof PreviewAppFormLayoutGetSubtableRowSchema
>

export const PreviewAppFormLayoutPutCalcFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutCalcField' }),
)

export type PreviewAppFormLayoutPutCalcField = v.InferOutput<
  typeof PreviewAppFormLayoutPutCalcFieldSchema
>

export const PreviewAppFormLayoutPutCreatedAtFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutCreatedAtField' }),
)

export type PreviewAppFormLayoutPutCreatedAtField = v.InferOutput<
  typeof PreviewAppFormLayoutPutCreatedAtFieldSchema
>

export const PreviewAppFormLayoutPutCreatorFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutCreatorField' }),
)

export type PreviewAppFormLayoutPutCreatorField = v.InferOutput<
  typeof PreviewAppFormLayoutPutCreatorFieldSchema
>

export const PreviewAppFormLayoutPutDateFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutDateField' }),
)

export type PreviewAppFormLayoutPutDateField = v.InferOutput<
  typeof PreviewAppFormLayoutPutDateFieldSchema
>

export const PreviewAppFormLayoutPutDatetimeFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutDatetimeField' }),
)

export type PreviewAppFormLayoutPutDatetimeField = v.InferOutput<
  typeof PreviewAppFormLayoutPutDatetimeFieldSchema
>

export const PreviewAppFormLayoutPutDecimalFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutDecimalField' }),
)

export type PreviewAppFormLayoutPutDecimalField = v.InferOutput<
  typeof PreviewAppFormLayoutPutDecimalFieldSchema
>

export const PreviewAppFormLayoutPutEditorFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutEditorField' }),
)

export type PreviewAppFormLayoutPutEditorField = v.InferOutput<
  typeof PreviewAppFormLayoutPutEditorFieldSchema
>

export const PreviewAppFormLayoutPutFileFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutFileField' }),
)

export type PreviewAppFormLayoutPutFileField = v.InferOutput<
  typeof PreviewAppFormLayoutPutFileFieldSchema
>

export const PreviewAppFormLayoutPutLabelFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutLabelField' }),
)

export type PreviewAppFormLayoutPutLabelField = v.InferOutput<
  typeof PreviewAppFormLayoutPutLabelFieldSchema
>

export const PreviewAppFormLayoutPutSingleLineTextFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutSingleLineTextField' }),
)

export type PreviewAppFormLayoutPutSingleLineTextField = v.InferOutput<
  typeof PreviewAppFormLayoutPutSingleLineTextFieldSchema
>

export const PreviewAppFormLayoutPutMultipleLineTextFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutMultipleLineTextField' }),
)

export type PreviewAppFormLayoutPutMultipleLineTextField = v.InferOutput<
  typeof PreviewAppFormLayoutPutMultipleLineTextFieldSchema
>

export const PreviewAppFormLayoutPutMultipleCheckFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutMultipleCheckField' }),
)

export type PreviewAppFormLayoutPutMultipleCheckField = v.InferOutput<
  typeof PreviewAppFormLayoutPutMultipleCheckFieldSchema
>

export const PreviewAppFormLayoutPutSingleCheckFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutSingleCheckField' }),
)

export type PreviewAppFormLayoutPutSingleCheckField = v.InferOutput<
  typeof PreviewAppFormLayoutPutSingleCheckFieldSchema
>

export const PreviewAppFormLayoutPutSingleSelectFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutSingleSelectField' }),
)

export type PreviewAppFormLayoutPutSingleSelectField = v.InferOutput<
  typeof PreviewAppFormLayoutPutSingleSelectFieldSchema
>

export const PreviewAppFormLayoutPutMultipleSelectFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutMultipleSelectField' }),
)

export type PreviewAppFormLayoutPutMultipleSelectField = v.InferOutput<
  typeof PreviewAppFormLayoutPutMultipleSelectFieldSchema
>

export const PreviewAppFormLayoutPutTimeFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutTimeField' }),
)

export type PreviewAppFormLayoutPutTimeField = v.InferOutput<
  typeof PreviewAppFormLayoutPutTimeFieldSchema
>

export const PreviewAppFormLayoutPutUserSelectFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutUserSelectField' }),
)

export type PreviewAppFormLayoutPutUserSelectField = v.InferOutput<
  typeof PreviewAppFormLayoutPutUserSelectFieldSchema
>

export const PreviewAppFormLayoutPutLinkFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutLinkField' }),
)

export type PreviewAppFormLayoutPutLinkField = v.InferOutput<
  typeof PreviewAppFormLayoutPutLinkFieldSchema
>

export const PreviewAppFormLayoutPutLookupFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutLookupField' }),
)

export type PreviewAppFormLayoutPutLookupField = v.InferOutput<
  typeof PreviewAppFormLayoutPutLookupFieldSchema
>

export const PreviewAppFormLayoutPutReferenceTableFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutReferenceTableField' }),
)

export type PreviewAppFormLayoutPutReferenceTableField = v.InferOutput<
  typeof PreviewAppFormLayoutPutReferenceTableFieldSchema
>

export const PreviewAppFormLayoutPutSpacerFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutSpacerField' }),
)

export type PreviewAppFormLayoutPutSpacerField = v.InferOutput<
  typeof PreviewAppFormLayoutPutSpacerFieldSchema
>

export const PreviewAppFormLayoutPutHrFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutHrField' }),
)

export type PreviewAppFormLayoutPutHrField = v.InferOutput<
  typeof PreviewAppFormLayoutPutHrFieldSchema
>

export const PreviewAppFormLayoutPutRecordIdFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutRecordIdField' }),
)

export type PreviewAppFormLayoutPutRecordIdField = v.InferOutput<
  typeof PreviewAppFormLayoutPutRecordIdFieldSchema
>

export const PreviewAppFormLayoutPutModifierFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutModifierField' }),
)

export type PreviewAppFormLayoutPutModifierField = v.InferOutput<
  typeof PreviewAppFormLayoutPutModifierFieldSchema
>

export const PreviewAppFormLayoutPutModifiedAtFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutModifiedAtField' }),
)

export type PreviewAppFormLayoutPutModifiedAtField = v.InferOutput<
  typeof PreviewAppFormLayoutPutModifiedAtFieldSchema
>

export const PreviewAppFormLayoutPutRowSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutRow' }),
)

export type PreviewAppFormLayoutPutRow = v.InferOutput<typeof PreviewAppFormLayoutPutRowSchema>

export const PreviewAppFormLayoutPutGroupRowSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutGroupRow' }),
)

export type PreviewAppFormLayoutPutGroupRow = v.InferOutput<
  typeof PreviewAppFormLayoutPutGroupRowSchema
>

export const PreviewAppFormLayoutPutSubtableRowSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppFormLayoutPutSubtableRow' }),
)

export type PreviewAppFormLayoutPutSubtableRow = v.InferOutput<
  typeof PreviewAppFormLayoutPutSubtableRowSchema
>

export const PreviewAppNotificationsGeneralGetNotificationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppNotificationsGeneralGetNotification' }),
)

export type PreviewAppNotificationsGeneralGetNotification = v.InferOutput<
  typeof PreviewAppNotificationsGeneralGetNotificationSchema
>

export const PreviewAppNotificationsGeneralPutNotificationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppNotificationsGeneralPutNotification' }),
)

export type PreviewAppNotificationsGeneralPutNotification = v.InferOutput<
  typeof PreviewAppNotificationsGeneralPutNotificationSchema
>

export const PreviewAppNotificationsPerRecordGetTargetSchema = v.pipe(
  v.partial(
    v.object({
      includeSubs: v.boolean(),
      entity: v.partial(
        v.object({
          code: v.string(),
          type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'PreviewAppNotificationsPerRecordGetTarget' }),
)

export type PreviewAppNotificationsPerRecordGetTarget = v.InferOutput<
  typeof PreviewAppNotificationsPerRecordGetTargetSchema
>

export const PreviewAppNotificationsPerRecordGetNotificationSchema = v.pipe(
  v.partial(
    v.object({
      filterCond: v.string(),
      title: v.string(),
      targets: v.array(PreviewAppNotificationsPerRecordGetTargetSchema),
    }),
  ),
  v.metadata({ ref: 'PreviewAppNotificationsPerRecordGetNotification' }),
)

export type PreviewAppNotificationsPerRecordGetNotification = v.InferOutput<
  typeof PreviewAppNotificationsPerRecordGetNotificationSchema
>

export const PreviewAppNotificationsPerRecordPutTargetSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppNotificationsPerRecordPutTarget' }),
)

export type PreviewAppNotificationsPerRecordPutTarget = v.InferOutput<
  typeof PreviewAppNotificationsPerRecordPutTargetSchema
>

export const PreviewAppNotificationsPerRecordPutNotificationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppNotificationsPerRecordPutNotification' }),
)

export type PreviewAppNotificationsPerRecordPutNotification = v.InferOutput<
  typeof PreviewAppNotificationsPerRecordPutNotificationSchema
>

export const PreviewAppNotificationsReminderGetTimingRelativeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppNotificationsReminderGetTimingRelative' }),
)

export type PreviewAppNotificationsReminderGetTimingRelative = v.InferOutput<
  typeof PreviewAppNotificationsReminderGetTimingRelativeSchema
>

export const PreviewAppNotificationsReminderGetTimingAbsoluteSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppNotificationsReminderGetTimingAbsolute' }),
)

export type PreviewAppNotificationsReminderGetTimingAbsolute = v.InferOutput<
  typeof PreviewAppNotificationsReminderGetTimingAbsoluteSchema
>

export const PreviewAppNotificationsReminderGetTargetSchema = v.pipe(
  v.partial(
    v.object({
      includeSubs: v.boolean(),
      entity: v.partial(
        v.object({
          code: v.string(),
          type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'PreviewAppNotificationsReminderGetTarget' }),
)

export type PreviewAppNotificationsReminderGetTarget = v.InferOutput<
  typeof PreviewAppNotificationsReminderGetTargetSchema
>

export const PreviewAppNotificationsReminderGetNotificationSchema = v.pipe(
  v.partial(
    v.object({
      timing: v.union([
        PreviewAppNotificationsReminderGetTimingRelativeSchema,
        PreviewAppNotificationsReminderGetTimingAbsoluteSchema,
      ]),
      filterCond: v.string(),
      title: v.string(),
      targets: v.array(PreviewAppNotificationsReminderGetTargetSchema),
    }),
  ),
  v.metadata({ ref: 'PreviewAppNotificationsReminderGetNotification' }),
)

export type PreviewAppNotificationsReminderGetNotification = v.InferOutput<
  typeof PreviewAppNotificationsReminderGetNotificationSchema
>

export const PreviewAppNotificationsReminderPutTimingRelativeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppNotificationsReminderPutTimingRelative' }),
)

export type PreviewAppNotificationsReminderPutTimingRelative = v.InferOutput<
  typeof PreviewAppNotificationsReminderPutTimingRelativeSchema
>

export const PreviewAppNotificationsReminderPutTimingAbsoluteSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppNotificationsReminderPutTimingAbsolute' }),
)

export type PreviewAppNotificationsReminderPutTimingAbsolute = v.InferOutput<
  typeof PreviewAppNotificationsReminderPutTimingAbsoluteSchema
>

export const PreviewAppNotificationsReminderPutTargetSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppNotificationsReminderPutTarget' }),
)

export type PreviewAppNotificationsReminderPutTarget = v.InferOutput<
  typeof PreviewAppNotificationsReminderPutTargetSchema
>

export const PreviewAppNotificationsReminderPutNotificationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppNotificationsReminderPutNotification' }),
)

export type PreviewAppNotificationsReminderPutNotification = v.InferOutput<
  typeof PreviewAppNotificationsReminderPutNotificationSchema
>

export const PreviewAppPluginsGetPluginFormSchema = v.pipe(
  v.partial(v.object({ name: v.string(), id: v.string(), enabled: v.boolean() })),
  v.metadata({ ref: 'PreviewAppPluginsGetPluginForm' }),
)

export type PreviewAppPluginsGetPluginForm = v.InferOutput<
  typeof PreviewAppPluginsGetPluginFormSchema
>

export const PreviewAppReportsGetFieldAggregationSchema = v.pipe(
  v.partial(v.object({ code: v.string(), type: v.picklist(['SUM', 'AVERAGE', 'MAX', 'MIN']) })),
  v.metadata({ ref: 'PreviewAppReportsGetFieldAggregation' }),
)

export type PreviewAppReportsGetFieldAggregation = v.InferOutput<
  typeof PreviewAppReportsGetFieldAggregationSchema
>

export const PreviewAppReportsGetGroupSchema = v.pipe(
  v.partial(v.object({ code: v.string() })),
  v.metadata({ ref: 'PreviewAppReportsGetGroup' }),
)

export type PreviewAppReportsGetGroup = v.InferOutput<typeof PreviewAppReportsGetGroupSchema>

export const PreviewAppReportsGetGroupDateSchema = v.pipe(
  v.partial(
    v.object({ code: v.string(), per: v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY']) }),
  ),
  v.metadata({ ref: 'PreviewAppReportsGetGroupDate' }),
)

export type PreviewAppReportsGetGroupDate = v.InferOutput<
  typeof PreviewAppReportsGetGroupDateSchema
>

export const PreviewAppReportsGetGroupDateTimeSchema = v.pipe(
  v.partial(
    v.object({
      code: v.string(),
      per: v.picklist(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE']),
    }),
  ),
  v.metadata({ ref: 'PreviewAppReportsGetGroupDateTime' }),
)

export type PreviewAppReportsGetGroupDateTime = v.InferOutput<
  typeof PreviewAppReportsGetGroupDateTimeSchema
>

export const PreviewAppReportsGetGroupTimeSchema = v.pipe(
  v.partial(v.object({ code: v.string(), per: v.picklist(['HOUR', 'MINUTE']) })),
  v.metadata({ ref: 'PreviewAppReportsGetGroupTime' }),
)

export type PreviewAppReportsGetGroupTime = v.InferOutput<
  typeof PreviewAppReportsGetGroupTimeSchema
>

export const PreviewAppReportsGetPeriodDaySchema = v.pipe(
  v.partial(v.object({ time: v.string(), every: v.literal('DAY') })),
  v.metadata({ ref: 'PreviewAppReportsGetPeriodDay' }),
)

export type PreviewAppReportsGetPeriodDay = v.InferOutput<
  typeof PreviewAppReportsGetPeriodDaySchema
>

export const PreviewAppReportsGetPeriodHourSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppReportsGetPeriodHour' }),
)

export type PreviewAppReportsGetPeriodHour = v.InferOutput<
  typeof PreviewAppReportsGetPeriodHourSchema
>

export const PreviewAppReportsGetPeriodMonthSchema = v.pipe(
  v.partial(v.object({ dayOfMonth: v.string(), time: v.string(), every: v.literal('MONTH') })),
  v.metadata({ ref: 'PreviewAppReportsGetPeriodMonth' }),
)

export type PreviewAppReportsGetPeriodMonth = v.InferOutput<
  typeof PreviewAppReportsGetPeriodMonthSchema
>

export const PreviewAppReportsGetPeriodQuarterSchema = v.pipe(
  v.partial(
    v.object({
      dayOfMonth: v.string(),
      pattern: v.picklist(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC']),
      time: v.string(),
      every: v.literal('QUARTER'),
    }),
  ),
  v.metadata({ ref: 'PreviewAppReportsGetPeriodQuarter' }),
)

export type PreviewAppReportsGetPeriodQuarter = v.InferOutput<
  typeof PreviewAppReportsGetPeriodQuarterSchema
>

export const PreviewAppReportsGetPeriodWeekSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppReportsGetPeriodWeek' }),
)

export type PreviewAppReportsGetPeriodWeek = v.InferOutput<
  typeof PreviewAppReportsGetPeriodWeekSchema
>

export const PreviewAppReportsGetPeriodYearSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppReportsGetPeriodYear' }),
)

export type PreviewAppReportsGetPeriodYear = v.InferOutput<
  typeof PreviewAppReportsGetPeriodYearSchema
>

export const PreviewAppReportsGetRecordAggregationSchema = v.pipe(
  v.partial(v.object({ type: v.literal('COUNT') })),
  v.metadata({ ref: 'PreviewAppReportsGetRecordAggregation' }),
)

export type PreviewAppReportsGetRecordAggregation = v.InferOutput<
  typeof PreviewAppReportsGetRecordAggregationSchema
>

export const PreviewAppReportsGetSortSchema = v.pipe(
  v.partial(
    v.object({
      by: v.picklist(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3']),
      order: v.picklist(['ASC', 'DESC']),
    }),
  ),
  v.metadata({ ref: 'PreviewAppReportsGetSort' }),
)

export type PreviewAppReportsGetSort = v.InferOutput<typeof PreviewAppReportsGetSortSchema>

export const PreviewAppReportsGetReportSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppReportsGetReport' }),
)

export type PreviewAppReportsGetReport = v.InferOutput<typeof PreviewAppReportsGetReportSchema>

export const PreviewAppReportsGetReportWithChartModeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppReportsGetReportWithChartMode' }),
)

export type PreviewAppReportsGetReportWithChartMode = v.InferOutput<
  typeof PreviewAppReportsGetReportWithChartModeSchema
>

export const PreviewAppReportsPutFieldAggregationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppReportsPutFieldAggregation' }),
)

export type PreviewAppReportsPutFieldAggregation = v.InferOutput<
  typeof PreviewAppReportsPutFieldAggregationSchema
>

export const PreviewAppReportsPutGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppReportsPutGroup' }),
)

export type PreviewAppReportsPutGroup = v.InferOutput<typeof PreviewAppReportsPutGroupSchema>

export const PreviewAppReportsPutPeriodDaySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppReportsPutPeriodDay' }),
)

export type PreviewAppReportsPutPeriodDay = v.InferOutput<
  typeof PreviewAppReportsPutPeriodDaySchema
>

export const PreviewAppReportsPutPeriodHourSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppReportsPutPeriodHour' }),
)

export type PreviewAppReportsPutPeriodHour = v.InferOutput<
  typeof PreviewAppReportsPutPeriodHourSchema
>

export const PreviewAppReportsPutPeriodYearSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppReportsPutPeriodYear' }),
)

export type PreviewAppReportsPutPeriodYear = v.InferOutput<
  typeof PreviewAppReportsPutPeriodYearSchema
>

export const PreviewAppReportsPutPeriodQuarterSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppReportsPutPeriodQuarter' }),
)

export type PreviewAppReportsPutPeriodQuarter = v.InferOutput<
  typeof PreviewAppReportsPutPeriodQuarterSchema
>

export const PreviewAppReportsPutPeriodMonthSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppReportsPutPeriodMonth' }),
)

export type PreviewAppReportsPutPeriodMonth = v.InferOutput<
  typeof PreviewAppReportsPutPeriodMonthSchema
>

export const PreviewAppReportsPutPeriodWeekSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppReportsPutPeriodWeek' }),
)

export type PreviewAppReportsPutPeriodWeek = v.InferOutput<
  typeof PreviewAppReportsPutPeriodWeekSchema
>

export const PreviewAppReportsPutPeriodicReportSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PreviewAppReportsPutPeriodicReport' }),
)

export type PreviewAppReportsPutPeriodicReport = v.InferOutput<
  typeof PreviewAppReportsPutPeriodicReportSchema
>

export const PreviewAppReportsPutRecordAggregationSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('COUNT'),
      v.description(
        'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
      ),
    ),
  }),
  v.metadata({ ref: 'PreviewAppReportsPutRecordAggregation' }),
)

export type PreviewAppReportsPutRecordAggregation = v.InferOutput<
  typeof PreviewAppReportsPutRecordAggregationSchema
>

export const PreviewAppReportsPutSortSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppReportsPutSort' }),
)

export type PreviewAppReportsPutSort = v.InferOutput<typeof PreviewAppReportsPutSortSchema>

export const PreviewAppReportsPutReportSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppReportsPutReport' }),
)

export type PreviewAppReportsPutReport = v.InferOutput<typeof PreviewAppReportsPutReportSchema>

export const PreviewAppReportsPutReportResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppReportsPutReportResult' }),
)

export type PreviewAppReportsPutReportResult = v.InferOutput<
  typeof PreviewAppReportsPutReportResultSchema
>

export const PreviewAppReportsPutReportWithChartModeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppReportsPutReportWithChartMode' }),
)

export type PreviewAppReportsPutReportWithChartMode = v.InferOutput<
  typeof PreviewAppReportsPutReportWithChartModeSchema
>

export const PreviewAppSettingsGetIconFileFormSchema = v.pipe(
  v.object({
    file: v.object({
      size: v.optional(v.string()),
      name: v.optional(v.string()),
      fileKey: v.string(),
      contentType: v.optional(v.string()),
    }),
    type: v.picklist(['FILE', 'PRESET']),
  }),
  v.metadata({ ref: 'PreviewAppSettingsGetIconFileForm' }),
)

export type PreviewAppSettingsGetIconFileForm = v.InferOutput<
  typeof PreviewAppSettingsGetIconFileFormSchema
>

export const PreviewAppSettingsGetIconPresetFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppSettingsGetIconPresetForm' }),
)

export type PreviewAppSettingsGetIconPresetForm = v.InferOutput<
  typeof PreviewAppSettingsGetIconPresetFormSchema
>

export const PreviewAppSettingsGetNumberPrecisionSchema = v.pipe(
  v.partial(
    v.object({
      roundingMode: v.picklist(['HALF_EVEN', 'UP', 'DOWN']),
      decimalPlaces: v.string(),
      digits: v.string(),
    }),
  ),
  v.metadata({ ref: 'PreviewAppSettingsGetNumberPrecision' }),
)

export type PreviewAppSettingsGetNumberPrecision = v.InferOutput<
  typeof PreviewAppSettingsGetNumberPrecisionSchema
>

export const PreviewAppSettingsGetTitleFieldSchema = v.pipe(
  v.object({ code: v.optional(v.string()), selectionMode: v.picklist(['AUTO', 'MANUAL']) }),
  v.metadata({ ref: 'PreviewAppSettingsGetTitleField' }),
)

export type PreviewAppSettingsGetTitleField = v.InferOutput<
  typeof PreviewAppSettingsGetTitleFieldSchema
>

export const PreviewAppSettingsPutIconFileFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppSettingsPutIconFileForm' }),
)

export type PreviewAppSettingsPutIconFileForm = v.InferOutput<
  typeof PreviewAppSettingsPutIconFileFormSchema
>

export const PreviewAppSettingsPutIconPresetFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppSettingsPutIconPresetForm' }),
)

export type PreviewAppSettingsPutIconPresetForm = v.InferOutput<
  typeof PreviewAppSettingsPutIconPresetFormSchema
>

export const PreviewAppSettingsPutNumberPrecisionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppSettingsPutNumberPrecision' }),
)

export type PreviewAppSettingsPutNumberPrecision = v.InferOutput<
  typeof PreviewAppSettingsPutNumberPrecisionSchema
>

export const PreviewAppSettingsPutTitleFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppSettingsPutTitleField' }),
)

export type PreviewAppSettingsPutTitleField = v.InferOutput<
  typeof PreviewAppSettingsPutTitleFieldSchema
>

export const PreviewAppStatusGetExecutableUserEntityFormSchema = v.pipe(
  v.partial(
    v.object({
      includeSubs: v.boolean(),
      entity: v.partial(
        v.object({
          code: v.string(),
          type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'PreviewAppStatusGetExecutableUserEntityForm' }),
)

export type PreviewAppStatusGetExecutableUserEntityForm = v.InferOutput<
  typeof PreviewAppStatusGetExecutableUserEntityFormSchema
>

export const PreviewAppStatusGetActionFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppStatusGetActionForm' }),
)

export type PreviewAppStatusGetActionForm = v.InferOutput<
  typeof PreviewAppStatusGetActionFormSchema
>

export const PreviewAppStatusGetAssigneeEntityFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppStatusGetAssigneeEntityForm' }),
)

export type PreviewAppStatusGetAssigneeEntityForm = v.InferOutput<
  typeof PreviewAppStatusGetAssigneeEntityFormSchema
>

export const PreviewAppStatusGetStateFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppStatusGetStateForm' }),
)

export type PreviewAppStatusGetStateForm = v.InferOutput<typeof PreviewAppStatusGetStateFormSchema>

export const PreviewAppStatusPutExecutableUserEntityFormSchema = v.pipe(
  v.object({
    includeSubs: v.optional(v.boolean()),
    entity: v.object({
      code: v.optional(v.string()),
      type: v.picklist(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
    }),
  }),
  v.metadata({ ref: 'PreviewAppStatusPutExecutableUserEntityForm' }),
)

export type PreviewAppStatusPutExecutableUserEntityForm = v.InferOutput<
  typeof PreviewAppStatusPutExecutableUserEntityFormSchema
>

export const PreviewAppStatusPutActionFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppStatusPutActionForm' }),
)

export type PreviewAppStatusPutActionForm = v.InferOutput<
  typeof PreviewAppStatusPutActionFormSchema
>

export const PreviewAppStatusPutAssigneeEntityFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppStatusPutAssigneeEntityForm' }),
)

export type PreviewAppStatusPutAssigneeEntityForm = v.InferOutput<
  typeof PreviewAppStatusPutAssigneeEntityFormSchema
>

export const PreviewAppStatusPutStateFormSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PreviewAppStatusPutStateForm' }),
)

export type PreviewAppStatusPutStateForm = v.InferOutput<typeof PreviewAppStatusPutStateFormSchema>

export const PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppViewsGetBuiltinCalendarViewOutputForm' }),
)

export type PreviewAppViewsGetBuiltinCalendarViewOutputForm = v.InferOutput<
  typeof PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema
>

export const PreviewAppViewsGetBuiltinListViewOutputFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppViewsGetBuiltinListViewOutputForm' }),
)

export type PreviewAppViewsGetBuiltinListViewOutputForm = v.InferOutput<
  typeof PreviewAppViewsGetBuiltinListViewOutputFormSchema
>

export const PreviewAppViewsGetCalendarViewOutputFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppViewsGetCalendarViewOutputForm' }),
)

export type PreviewAppViewsGetCalendarViewOutputForm = v.InferOutput<
  typeof PreviewAppViewsGetCalendarViewOutputFormSchema
>

export const PreviewAppViewsGetCustomViewOutputFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppViewsGetCustomViewOutputForm' }),
)

export type PreviewAppViewsGetCustomViewOutputForm = v.InferOutput<
  typeof PreviewAppViewsGetCustomViewOutputFormSchema
>

export const PreviewAppViewsGetListViewOutputFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppViewsGetListViewOutputForm' }),
)

export type PreviewAppViewsGetListViewOutputForm = v.InferOutput<
  typeof PreviewAppViewsGetListViewOutputFormSchema
>

export const PreviewAppViewsPutCalendarViewFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppViewsPutCalendarViewForm' }),
)

export type PreviewAppViewsPutCalendarViewForm = v.InferOutput<
  typeof PreviewAppViewsPutCalendarViewFormSchema
>

export const PreviewAppViewsPutCustomViewFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppViewsPutCustomViewForm' }),
)

export type PreviewAppViewsPutCustomViewForm = v.InferOutput<
  typeof PreviewAppViewsPutCustomViewFormSchema
>

export const PreviewAppViewsPutListViewFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewAppViewsPutListViewForm' }),
)

export type PreviewAppViewsPutListViewForm = v.InferOutput<
  typeof PreviewAppViewsPutListViewFormSchema
>

export const PreviewAppViewsPutResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewAppViewsPutResult' }),
)

export type PreviewAppViewsPutResult = v.InferOutput<typeof PreviewAppViewsPutResultSchema>

export const PreviewFieldAclGetEntityRightSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFieldAclGetEntityRight' }),
)

export type PreviewFieldAclGetEntityRight = v.InferOutput<
  typeof PreviewFieldAclGetEntityRightSchema
>

export const PreviewFieldAclGetRightSchema = v.pipe(
  v.partial(v.object({ code: v.string(), entities: v.array(PreviewFieldAclGetEntityRightSchema) })),
  v.metadata({ ref: 'PreviewFieldAclGetRight' }),
)

export type PreviewFieldAclGetRight = v.InferOutput<typeof PreviewFieldAclGetRightSchema>

export const PreviewFieldAclPutFieldRightEntitySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewFieldAclPutFieldRightEntity' }),
)

export type PreviewFieldAclPutFieldRightEntity = v.InferOutput<
  typeof PreviewFieldAclPutFieldRightEntitySchema
>

export const PreviewFieldAclPutRightSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description('The field code of the field to set permissions around.'),
    ),
    entities: v.pipe(
      v.array(PreviewFieldAclPutFieldRightEntitySchema),
      v.description(
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
      ),
    ),
  }),
  v.metadata({ ref: 'PreviewFieldAclPutRight' }),
)

export type PreviewFieldAclPutRight = v.InferOutput<typeof PreviewFieldAclPutRightSchema>

export const PreviewFormGetBultinPropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetBultinProperties' }),
)

export type PreviewFormGetBultinProperties = v.InferOutput<
  typeof PreviewFormGetBultinPropertiesSchema
>

export const PreviewFormGetCalcSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetCalcSimpleProperties' }),
)

export type PreviewFormGetCalcSimpleProperties = v.InferOutput<
  typeof PreviewFormGetCalcSimplePropertiesSchema
>

export const PreviewFormGetDateSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetDateSimpleProperties' }),
)

export type PreviewFormGetDateSimpleProperties = v.InferOutput<
  typeof PreviewFormGetDateSimplePropertiesSchema
>

export const PreviewFormGetDatetimeSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetDatetimeSimpleProperties' }),
)

export type PreviewFormGetDatetimeSimpleProperties = v.InferOutput<
  typeof PreviewFormGetDatetimeSimplePropertiesSchema
>

export const PreviewFormGetDecimalSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetDecimalSimpleProperties' }),
)

export type PreviewFormGetDecimalSimpleProperties = v.InferOutput<
  typeof PreviewFormGetDecimalSimplePropertiesSchema
>

export const PreviewFormGetEditorSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetEditorSimpleProperties' }),
)

export type PreviewFormGetEditorSimpleProperties = v.InferOutput<
  typeof PreviewFormGetEditorSimplePropertiesSchema
>

export const PreviewFormGetFileSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetFileSimpleProperties' }),
)

export type PreviewFormGetFileSimpleProperties = v.InferOutput<
  typeof PreviewFormGetFileSimplePropertiesSchema
>

export const PreviewFormGetGroupSelectSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetGroupSelectSimpleProperties' }),
)

export type PreviewFormGetGroupSelectSimpleProperties = v.InferOutput<
  typeof PreviewFormGetGroupSelectSimplePropertiesSchema
>

export const PreviewFormGetLabelPropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetLabelProperties' }),
)

export type PreviewFormGetLabelProperties = v.InferOutput<
  typeof PreviewFormGetLabelPropertiesSchema
>

export const PreviewFormGetLayoutPropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetLayoutProperties' }),
)

export type PreviewFormGetLayoutProperties = v.InferOutput<
  typeof PreviewFormGetLayoutPropertiesSchema
>

export const PreviewFormGetLinkSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetLinkSimpleProperties' }),
)

export type PreviewFormGetLinkSimpleProperties = v.InferOutput<
  typeof PreviewFormGetLinkSimplePropertiesSchema
>

export const PreviewFormGetLookupSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetLookupSimpleProperties' }),
)

export type PreviewFormGetLookupSimpleProperties = v.InferOutput<
  typeof PreviewFormGetLookupSimplePropertiesSchema
>

export const PreviewFormGetMultipleLineTextSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetMultipleLineTextSimpleProperties' }),
)

export type PreviewFormGetMultipleLineTextSimpleProperties = v.InferOutput<
  typeof PreviewFormGetMultipleLineTextSimplePropertiesSchema
>

export const PreviewFormGetMultipleSelectSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetMultipleSelectSimpleProperties' }),
)

export type PreviewFormGetMultipleSelectSimpleProperties = v.InferOutput<
  typeof PreviewFormGetMultipleSelectSimplePropertiesSchema
>

export const PreviewFormGetOrganizationSelectSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetOrganizationSelectSimpleProperties' }),
)

export type PreviewFormGetOrganizationSelectSimpleProperties = v.InferOutput<
  typeof PreviewFormGetOrganizationSelectSimplePropertiesSchema
>

export const PreviewFormGetReferenceTableLayoutPropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetReferenceTableLayoutProperties' }),
)

export type PreviewFormGetReferenceTableLayoutProperties = v.InferOutput<
  typeof PreviewFormGetReferenceTableLayoutPropertiesSchema
>

export const PreviewFormGetSingleLineTextSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetSingleLineTextSimpleProperties' }),
)

export type PreviewFormGetSingleLineTextSimpleProperties = v.InferOutput<
  typeof PreviewFormGetSingleLineTextSimplePropertiesSchema
>

export const PreviewFormGetSingleSelectSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetSingleSelectSimpleProperties' }),
)

export type PreviewFormGetSingleSelectSimpleProperties = v.InferOutput<
  typeof PreviewFormGetSingleSelectSimplePropertiesSchema
>

export const PreviewFormGetSpacerPropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetSpacerProperties' }),
)

export type PreviewFormGetSpacerProperties = v.InferOutput<
  typeof PreviewFormGetSpacerPropertiesSchema
>

export const PreviewFormGetTimeSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetTimeSimpleProperties' }),
)

export type PreviewFormGetTimeSimpleProperties = v.InferOutput<
  typeof PreviewFormGetTimeSimplePropertiesSchema
>

export const PreviewFormGetUserSelectSimplePropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewFormGetUserSelectSimpleProperties' }),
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
  v.pipe(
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
    ),
    v.metadata({ ref: 'PreviewFormGetSubTableLayoutProperties' }),
  )

export type PreviewFormGetSubTableLayoutProperties = v.InferOutput<
  typeof PreviewFormGetSubTableLayoutPropertiesSchema
>

export const PreviewRecordAclGetEntityRightSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PreviewRecordAclGetEntityRight' }),
)

export type PreviewRecordAclGetEntityRight = v.InferOutput<
  typeof PreviewRecordAclGetEntityRightSchema
>

export const PreviewRecordAclGetRightSchema = v.pipe(
  v.partial(
    v.object({ entities: v.array(PreviewRecordAclGetEntityRightSchema), filterCond: v.string() }),
  ),
  v.metadata({ ref: 'PreviewRecordAclGetRight' }),
)

export type PreviewRecordAclGetRight = v.InferOutput<typeof PreviewRecordAclGetRightSchema>

export const PreviewRecordAclPutEntityRightFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewRecordAclPutEntityRightForm' }),
)

export type PreviewRecordAclPutEntityRightForm = v.InferOutput<
  typeof PreviewRecordAclPutEntityRightFormSchema
>

export const PreviewRecordAclPutRightFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PreviewRecordAclPutRightForm' }),
)

export type PreviewRecordAclPutRightForm = v.InferOutput<typeof PreviewRecordAclPutRightFormSchema>

export const RadioButtonSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('RADIO_BUTTON'), value: v.optional(v.string()) }),
    v.description('Radio button'),
    v.metadata({ examples: [{ type: 'RADIO_BUTTON', value: 'Choice 3' }] }),
  ),
  v.metadata({ ref: 'RadioButtonSimpleValue' }),
)

export type RadioButtonSimpleValue = v.InferOutput<typeof RadioButtonSimpleValueSchema>

export const RawRecordIdSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('__ID__'), value: v.optional(v.string()) }),
    v.description('Record ID'),
    v.metadata({ examples: [{ type: '__ID__', value: '3' }] }),
  ),
  v.metadata({ ref: 'RawRecordIdSimpleValue' }),
)

export type RawRecordIdSimpleValue = v.InferOutput<typeof RawRecordIdSimpleValueSchema>

export const RecordAclGetEntityRightSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RecordAclGetEntityRight' }),
)

export type RecordAclGetEntityRight = v.InferOutput<typeof RecordAclGetEntityRightSchema>

export const RecordAclGetRightSchema = v.pipe(
  v.partial(v.object({ entities: v.array(RecordAclGetEntityRightSchema), filterCond: v.string() })),
  v.metadata({ ref: 'RecordAclGetRight' }),
)

export type RecordAclGetRight = v.InferOutput<typeof RecordAclGetRightSchema>

export const RecordAclPutEntityRightFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RecordAclPutEntityRightForm' }),
)

export type RecordAclPutEntityRightForm = v.InferOutput<typeof RecordAclPutEntityRightFormSchema>

export const RecordAclPutRightFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RecordAclPutRightForm' }),
)

export type RecordAclPutRightForm = v.InferOutput<typeof RecordAclPutRightFormSchema>

export const RecordCommentPostMentionFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RecordCommentPostMentionForm' }),
)

export type RecordCommentPostMentionForm = v.InferOutput<typeof RecordCommentPostMentionFormSchema>

export const RecordCommentsGetMentionOutputFormSchema = v.pipe(
  v.partial(v.object({ code: v.string(), type: v.picklist(['USER', 'ORGANIZATION', 'GROUP']) })),
  v.metadata({ ref: 'RecordCommentsGetMentionOutputForm' }),
)

export type RecordCommentsGetMentionOutputForm = v.InferOutput<
  typeof RecordCommentsGetMentionOutputFormSchema
>

export const RecordCommentsGetCommentOutputFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RecordCommentsGetCommentOutputForm' }),
)

export type RecordCommentsGetCommentOutputForm = v.InferOutput<
  typeof RecordCommentsGetCommentOutputFormSchema
>

export const RecordIdSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('RECORD_NUMBER'), value: v.optional(v.string()) }),
    v.description('Record number'),
    v.metadata({ examples: [{ type: 'RECORD_NUMBER', value: '7' }] }),
  ),
  v.metadata({ ref: 'RecordIdSimpleValue' }),
)

export type RecordIdSimpleValue = v.InferOutput<typeof RecordIdSimpleValueSchema>

export const RevisionSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('__REVISION__'), value: v.optional(v.string()) }),
    v.description('Revision'),
    v.metadata({ examples: [{ type: '__REVISION__', value: '9' }] }),
  ),
  v.metadata({ ref: 'RevisionSimpleValue' }),
)

export type RevisionSimpleValue = v.InferOutput<typeof RevisionSimpleValueSchema>

export const SingleLineTextSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('SINGLE_LINE_TEXT'), value: v.optional(v.string()) }),
    v.description('Text'),
    v.metadata({ examples: [{ type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone' }] }),
  ),
  v.metadata({ ref: 'SingleLineTextSimpleValue' }),
)

export type SingleLineTextSimpleValue = v.InferOutput<typeof SingleLineTextSimpleValueSchema>

export const SingleSelectSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('DROP_DOWN'), value: v.optional(v.nullable(v.string())) }),
    v.description('Drop-down'),
    v.metadata({ examples: [{ type: 'DROP_DOWN', value: 'Choice 1' }] }),
  ),
  v.metadata({ ref: 'SingleSelectSimpleValue' }),
)

export type SingleSelectSimpleValue = v.InferOutput<typeof SingleSelectSimpleValueSchema>

export const StatusAssigneeSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('STATUS_ASSIGNEE'), value: v.array(UserEntitySimpleValueSchema) }),
    v.description('Assignee (Assignee of the process management status)'),
    v.metadata({
      examples: [{ type: 'STATUS_ASSIGNEE', value: [{ code: 'john-d', name: 'John Doe' }] }],
    }),
  ),
  v.metadata({ ref: 'StatusAssigneeSimpleValue' }),
)

export type StatusAssigneeSimpleValue = v.InferOutput<typeof StatusAssigneeSimpleValueSchema>

export const StatusSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('STATUS'), value: v.optional(v.string()) }),
    v.description('Status (Process management status)'),
    v.metadata({ examples: [{ type: 'STATUS', value: 'Not started' }] }),
  ),
  v.metadata({ ref: 'StatusSimpleValue' }),
)

export type StatusSimpleValue = v.InferOutput<typeof StatusSimpleValueSchema>

export const TimeSimpleValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('TIME'), value: v.optional(v.nullable(v.string())) }),
    v.description('Time'),
    v.metadata({ examples: [{ type: 'TIME', value: '09:00' }] }),
  ),
  v.metadata({ ref: 'TimeSimpleValue' }),
)

export type TimeSimpleValue = v.InferOutput<typeof TimeSimpleValueSchema>

export const UserSelectSimpleValueSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UserSelectSimpleValue' }),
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

export const RecordObjectSchema: v.GenericSchema<RecordObjectType> = v.pipe(
  v.union([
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
    v.intersect([
      SingleLineTextSimpleValueSchema,
      v.object({ type: v.literal('SINGLE_LINE_TEXT') }),
    ]),
    v.intersect([SingleSelectSimpleValueSchema, v.object({ type: v.literal('DROP_DOWN') })]),
    v.intersect([
      StatusAssigneeSimpleValueSchema,
      v.object({ type: v.literal('STATUS_ASSIGNEE') }),
    ]),
    v.intersect([StatusSimpleValueSchema, v.object({ type: v.literal('STATUS') })]),
    v.intersect([TimeSimpleValueSchema, v.object({ type: v.literal('TIME') })]),
    v.intersect([UserSelectSimpleValueSchema, v.object({ type: v.literal('USER_SELECT') })]),
  ]),
  v.metadata({ ref: 'RecordObject' }),
)

export type RecordObject = v.InferOutput<typeof RecordObjectSchema>

type SimpleTableValueType = {
  type: 'SUBTABLE'
  value?: v.InferOutput<typeof SimpleRowValueSchema>[] | undefined
}

export const SimpleTableValueSchema: v.GenericSchema<SimpleTableValueType> = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SimpleTableValue' }),
)

export type SimpleTableValue = v.InferOutput<typeof SimpleTableValueSchema>

type SimpleRowValueType = {
  id?: string | undefined
  value?: { [key: string]: v.InferOutput<typeof RecordObjectSchema> } | undefined
}

export const SimpleRowValueSchema: v.GenericSchema<SimpleRowValueType> = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      value: v.record(
        v.string(),
        v.lazy(() => RecordObjectSchema),
      ),
    }),
  ),
  v.metadata({ ref: 'SimpleRowValue' }),
)

export type SimpleRowValue = v.InferOutput<typeof SimpleRowValueSchema>

export const RecordPutUpdateKeySchema = v.pipe(
  v.object({
    field: v.pipe(
      v.string(),
      v.description(
        'The field code of the unique key.\nRequired, if _updateKey_ will be specified.',
      ),
    ),
    value: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description('The value of the unique key.\nRequired, if _updateKey_ will be specified.'),
    ),
  }),
  v.metadata({ ref: 'RecordPutUpdateKey' }),
)

export type RecordPutUpdateKey = v.InferOutput<typeof RecordPutUpdateKeySchema>

export const RecordsAclEvaluateGetFieldSchema = v.pipe(
  v.partial(v.object({ viewable: v.boolean(), editable: v.boolean() })),
  v.metadata({ ref: 'RecordsAclEvaluateGetField' }),
)

export type RecordsAclEvaluateGetField = v.InferOutput<typeof RecordsAclEvaluateGetFieldSchema>

export const RecordsAclEvaluateGetRightSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RecordsAclEvaluateGetRight' }),
)

export type RecordsAclEvaluateGetRight = v.InferOutput<typeof RecordsAclEvaluateGetRightSchema>

export const RecordsPutRecordBeanSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RecordsPutRecordBean' }),
)

export type RecordsPutRecordBean = v.InferOutput<typeof RecordsPutRecordBeanSchema>

export const RecordsPutUpdateKeySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RecordsPutUpdateKey' }),
)

export type RecordsPutUpdateKey = v.InferOutput<typeof RecordsPutUpdateKeySchema>

export const RecordsPutRecordFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RecordsPutRecordForm' }),
)

export type RecordsPutRecordForm = v.InferOutput<typeof RecordsPutRecordFormSchema>

export const RecordsPutUpsertRecordBeanSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RecordsPutUpsertRecordBean' }),
)

export type RecordsPutUpsertRecordBean = v.InferOutput<typeof RecordsPutUpsertRecordBeanSchema>

export const RecordsStatusPutRecordsStatusPutFormRecordSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RecordsStatusPutRecordsStatusPutFormRecord' }),
)

export type RecordsStatusPutRecordsStatusPutFormRecord = v.InferOutput<
  typeof RecordsStatusPutRecordsStatusPutFormRecordSchema
>

export const RecordsStatusPutRecordsStatusPutOutputFormRecordSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RecordsStatusPutRecordsStatusPutOutputFormRecord' }),
)

export type RecordsStatusPutRecordsStatusPutOutputFormRecord = v.InferOutput<
  typeof RecordsStatusPutRecordsStatusPutOutputFormRecordSchema
>

export const SearchPostFieldSchema = v.pipe(
  v.partial(v.object({ code: v.string(), label: v.string() })),
  v.metadata({ ref: 'SearchPostField' }),
)

export type SearchPostField = v.InferOutput<typeof SearchPostFieldSchema>

export const SearchPostHitSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchPostHit' }),
)

export type SearchPostHit = v.InferOutput<typeof SearchPostHitSchema>

export const SearchPostQueryFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SearchPostQueryForm' }),
)

export type SearchPostQueryForm = v.InferOutput<typeof SearchPostQueryFormSchema>

export const SearchPostScopeFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SearchPostScopeForm' }),
)

export type SearchPostScopeForm = v.InferOutput<typeof SearchPostScopeFormSchema>

export const SpaceGetAttachedAppSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SpaceGetAttachedApp' }),
)

export type SpaceGetAttachedApp = v.InferOutput<typeof SpaceGetAttachedAppSchema>

export const SpaceMembersGetGroupBeanSchema = v.pipe(
  v.partial(
    v.object({
      isAdmin: v.boolean(),
      entity: v.partial(v.object({ code: v.string(), type: v.string() })),
    }),
  ),
  v.metadata({ ref: 'SpaceMembersGetGroupBean' }),
)

export type SpaceMembersGetGroupBean = v.InferOutput<typeof SpaceMembersGetGroupBeanSchema>

export const SpaceMembersGetOrganizationBeanSchema = v.pipe(
  v.partial(
    v.object({
      isAdmin: v.boolean(),
      includeSubs: v.boolean(),
      entity: v.partial(v.object({ code: v.string(), type: v.string() })),
    }),
  ),
  v.metadata({ ref: 'SpaceMembersGetOrganizationBean' }),
)

export type SpaceMembersGetOrganizationBean = v.InferOutput<
  typeof SpaceMembersGetOrganizationBeanSchema
>

export const SpaceMembersGetUserBeanSchema = v.pipe(
  v.partial(
    v.object({
      isImplicit: v.boolean(),
      isAdmin: v.boolean(),
      entity: v.partial(v.object({ code: v.string(), type: v.string() })),
    }),
  ),
  v.metadata({ ref: 'SpaceMembersGetUserBean' }),
)

export type SpaceMembersGetUserBean = v.InferOutput<typeof SpaceMembersGetUserBeanSchema>

export const SpaceMembersPutMemberFormSchema = v.pipe(
  v.object({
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
      v.description(
        'The entity information of the Space member.\nGuest users cannot be specified.',
      ),
    ),
  }),
  v.metadata({ ref: 'SpaceMembersPutMemberForm' }),
)

export type SpaceMembersPutMemberForm = v.InferOutput<typeof SpaceMembersPutMemberFormSchema>

export const SpacesStatisticsGetSpaceFormSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SpacesStatisticsGetSpaceForm' }),
)

export type SpacesStatisticsGetSpaceForm = v.InferOutput<typeof SpacesStatisticsGetSpaceFormSchema>

export const SpaceThreadCommentPostFileFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SpaceThreadCommentPostFileForm' }),
)

export type SpaceThreadCommentPostFileForm = v.InferOutput<
  typeof SpaceThreadCommentPostFileFormSchema
>

export const SpaceThreadCommentPostMentionFormSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SpaceThreadCommentPostMentionForm' }),
)

export type SpaceThreadCommentPostMentionForm = v.InferOutput<
  typeof SpaceThreadCommentPostMentionFormSchema
>

export const TemplateSpacePostMemberFormSchema = v.pipe(
  v.object({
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
      v.description(
        'The entity information of the Space member.\nGuest users cannot be specified.',
      ),
    ),
  }),
  v.metadata({ ref: 'TemplateSpacePostMemberForm' }),
)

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
      schema: resolver(KintoneErrorSchema),
      example: { id: '1505999166-897850006', code: 'CB_IJ01', message: 'Invalid JSON string.' },
    },
  },
}
