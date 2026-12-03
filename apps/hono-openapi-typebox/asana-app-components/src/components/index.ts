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

export const RootUIComponentRequestSchema = Type.Object(
  {
    expires_at: Type.Optional(
      Type.String({
        description: 'The time (in ISO 8601 date format) when the request should expire.',
        examples: ['2019-04-15T01:01:46.055Z'],
      }),
    ),
    user: Type.Optional(
      Type.String({ description: 'The user GID this hook is coming from.', examples: ['54321'] }),
    ),
    workspace: Type.Optional(
      Type.String({
        description: 'The workspace GID this hook is coming from.',
        examples: ['12345'],
      }),
    ),
  },
  {
    ref: 'RootUIComponentRequest',
    description: 'The building block of all app component requests.',
  },
)

export type RootUIComponentRequest = Static<typeof RootUIComponentRequestSchema>

export const AttachResourceRequestSchema = Type.Intersect(
  [
    RootUIComponentRequestSchema,
    Type.Object(
      {
        task: Type.Optional(Type.String({ description: 'The task GID this hook is coming from.' })),
        attachment: Type.Optional(
          Type.String({ description: 'The attachment ID of the URL attachment' }),
        ),
        query: Type.Optional(
          Type.String({
            description:
              'The user’s input in the lookup text input. This is often a resource URL or resource key, such as `"CP-1"` or `"https://abcde.atlassian.net/browse/CP-1"`',
          }),
        ),
      },
      { description: 'The body of an attach request.' },
    ),
  ],
  { ref: 'AttachResourceRequest' },
)

export type AttachResourceRequest = Static<typeof AttachResourceRequestSchema>

export const AttachedResourceResponseSchema = Type.Object(
  {
    resource_name: Type.String({
      description: 'The name of the attached resource',
      examples: ['Build the Thing'],
    }),
    resource_url: Type.String({
      description: 'The URL of the attached resource',
      examples: ['https://example.atlassian.net/browse/CP-1'],
    }),
    error: Type.Optional(
      Type.String({
        description: 'The error that should be displayed to the user',
        examples: ['No resource matched that input'],
      }),
    ),
  },
  { ref: 'AttachedResourceResponse', description: 'The response to a successful lookup request.' },
)

export type AttachedResourceResponse = Static<typeof AttachedResourceResponseSchema>

export const BadRequestResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description: 'The error to display.',
        examples: ['Illegal or malformed request.'],
      }),
    ),
  },
  {
    ref: 'BadRequestResponse',
    description:
      'An error response object indicating a bad request (i.e., a status code of `400`).',
  },
)

export type BadRequestResponse = Static<typeof BadRequestResponseSchema>

export const CheckboxOptionSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the option.', examples: ['opt-in'] }),
    label: Type.String({
      description: 'The label of the option. Limit 80 characters.',
      examples: ['Opt in'],
    }),
  },
  {
    ref: 'CheckboxOption',
    description: "An option for a checkbox field (i.e., an object in the field's `options` array).",
  },
)

export type CheckboxOption = Static<typeof CheckboxOptionSchema>

export const DropdownOptionSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the option.', examples: ['red'] }),
    label: Type.String({
      description: 'The label of the option. Limit 80 characters.',
      examples: ['Red'],
    }),
    icon_url: Type.Optional(
      Type.String({
        description:
          '*Optional*. The URL for the icon beside the label. If not present, no icon will be displayed.',
        examples: ['https://example.com/red.png'],
      }),
    ),
  },
  {
    ref: 'DropdownOption',
    description: "An option for a dropdown field (i.e., an object in the field's `options` array).",
  },
)

export type DropdownOption = Static<typeof DropdownOptionSchema>

export const ForbiddenResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'The error to display.', examples: ['Access forbidden.'] }),
    ),
  },
  {
    ref: 'ForbiddenResponse',
    description:
      'An error response object indicating a forbidden request (i.e., a status code of `403`).',
  },
)

export type ForbiddenResponse = Static<typeof ForbiddenResponseSchema>

export const InternalServerErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'The error to display.', examples: ['Internal server error.'] }),
    ),
  },
  {
    ref: 'InternalServerErrorResponse',
    description:
      'An error response object indicating a request that could not be found (i.e., a status code of `500`).',
  },
)

export type InternalServerErrorResponse = Static<typeof InternalServerErrorResponseSchema>

export const FormFieldStaticTextSchema = Type.Object(
  {
    type: Type.Literal('static_text', {
      description: 'The type of modal form field.',
      examples: ['static_text'],
    }),
    id: Type.String({
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
      examples: ['static_text_field_1'],
    }),
    name: Type.String({
      description: 'The text (i.e., label) for the field. Limit 50 characters.',
      examples: ['Please enter the following details:'],
    }),
    style: Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('header')], {
        description:
          '*Optional*. The style of the field. If not provided, the default value will be `"default"`.',
        examples: ['default'],
      }),
    ),
  },
  {
    ref: 'FormField-StaticText',
    description:
      'A modal form "field" that displays static text. Fields of this type do not collect user input.',
  },
)

export type FormFieldStaticText = Static<typeof FormFieldStaticTextSchema>

export const FormFieldSingleLineTextSchema = Type.Object(
  {
    type: Type.Literal('single_line_text', {
      description: 'The type of modal form field.',
      examples: ['single_line_text'],
    }),
    id: Type.String({
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
      examples: ['single_line_text_field_1'],
    }),
    name: Type.Optional(
      Type.String({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Resource name'],
      }),
    ),
    is_required: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    is_watched: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      }),
    ),
    placeholder: Type.Optional(
      Type.String({
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
        examples: ['Enter the full title of the resource here'],
      }),
    ),
    width: Type.Optional(
      Type.Union([Type.Literal('full'), Type.Literal('half')], {
        description:
          '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
        examples: ['full'],
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 200 characters.',
        examples: ['Annual Kick-Off Meeting'],
      }),
    ),
  },
  {
    ref: 'FormField-SingleLineText',
    description: 'A modal form field that accepts single-line text input.',
  },
)

export type FormFieldSingleLineText = Static<typeof FormFieldSingleLineTextSchema>

export const FormFieldMultiLineTextSchema = Type.Object(
  {
    type: Type.Literal('multi_line_text', {
      description: 'The type of modal form field.',
      examples: ['multi_line_text'],
    }),
    id: Type.String({
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
      examples: ['multi_line_text_field_1'],
    }),
    name: Type.Optional(
      Type.String({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Resource name'],
      }),
    ),
    is_required: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    is_watched: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      }),
    ),
    placeholder: Type.Optional(
      Type.String({
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
        examples: ['Enter the full title of the resource here'],
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 3000 characters.',
        examples: ['Annual Kick-Off Meeting'],
      }),
    ),
  },
  {
    ref: 'FormField-MultiLineText',
    description: 'A modal form field that accepts multi-line text input.',
  },
)

export type FormFieldMultiLineText = Static<typeof FormFieldMultiLineTextSchema>

export const FormFieldRichTextSchema = Type.Object(
  {
    type: Type.Literal('rich_text', {
      description: 'The type of modal form field.',
      examples: ['rich_text'],
    }),
    id: Type.String({
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
      examples: ['rich_text_field_1'],
    }),
    name: Type.Optional(
      Type.String({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Resource name'],
      }),
    ),
    is_required: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    is_watched: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      }),
    ),
    placeholder: Type.Optional(
      Type.String({
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
        examples: ['Enter the full title of the resource here'],
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 3000 characters.',
        examples: ['Annual Kick-Off Meeting'],
      }),
    ),
  },
  { ref: 'FormField-RichText', description: 'A modal form field that accepts rich text input.' },
)

export type FormFieldRichText = Static<typeof FormFieldRichTextSchema>

export const FormFieldDropdownSchema = Type.Object(
  {
    type: Type.Literal('dropdown', {
      description: 'The type of modal form field.',
      examples: ['dropdown'],
    }),
    id: Type.String({
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
      examples: ['dropdown_field_1'],
    }),
    name: Type.Optional(
      Type.String({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Resource name'],
      }),
    ),
    is_required: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    is_watched: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      }),
    ),
    width: Type.Optional(
      Type.Union([Type.Literal('full'), Type.Literal('half')], {
        description:
          '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
        examples: ['full'],
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          '*Optional*. The value for the form field, which is the ID of the chosen DropdownOption object.',
        examples: ['dropdown_option_1'],
      }),
    ),
    options: Type.Array(DropdownOptionSchema, {
      description: 'An array (minimum length: 1) of DropdownOption objects.',
    }),
  },
  {
    ref: 'FormField-Dropdown',
    description: 'A modal form field that accepts input via a dropdown list. Limit 50 options.',
  },
)

export type FormFieldDropdown = Static<typeof FormFieldDropdownSchema>

export const RadioOptionSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the option.', examples: ['radio_option_1'] }),
    label: Type.String({
      description: 'The label of the option. Limit 80 characters.',
      examples: ['Radio Option 1'],
    }),
    sub_label: Type.Optional(
      Type.String({
        description: '*Optional*. The label to display as subtext for the `label`.',
        examples: ['#0000FF'],
      }),
    ),
  },
  {
    ref: 'RadioOption',
    description:
      "An option for a radio button field (i.e., an object in the field's `options` array).",
  },
)

export type RadioOption = Static<typeof RadioOptionSchema>

export const FormFieldRadioButtonSchema = Type.Object(
  {
    type: Type.Literal('radio_button', {
      description: 'The type of modal form field.',
      examples: ['radio_button'],
    }),
    id: Type.String({
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
      examples: ['radio_button_field_1'],
    }),
    name: Type.Optional(
      Type.String({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Resource name'],
      }),
    ),
    is_required: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    is_watched: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          '*Optional*. The value for the form field, which is the ID of the chosen RadioOption object.',
        examples: ['radio_option_1'],
      }),
    ),
    options: Type.Array(RadioOptionSchema, {
      description: 'An array (minimum length: 1) of RadioOption objects.',
    }),
  },
  {
    ref: 'FormField-RadioButton',
    description: 'A modal form field that accepts radio button input. Limit 5 options.',
  },
)

export type FormFieldRadioButton = Static<typeof FormFieldRadioButtonSchema>

export const FormFieldCheckboxSchema = Type.Object(
  {
    type: Type.Literal('checkbox', {
      description: 'The type of modal form field.',
      examples: ['checkbox'],
    }),
    id: Type.String({
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
      examples: ['checkbox_field_1'],
    }),
    name: Type.Optional(
      Type.String({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Resource name'],
      }),
    ),
    is_required: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    is_watched: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      }),
    ),
    value: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '*Optional*. The values for the form field, which are the IDs of the chosen CheckboxOption objects.',
        examples: [['opt-in']],
      }),
    ),
    options: Type.Array(CheckboxOptionSchema, {
      description: 'An array (minimum length: 1) of CheckboxOption objects.',
    }),
  },
  {
    ref: 'FormField-Checkbox',
    description: 'A modal form field that accepts checkbox input. Limit 10 options.',
  },
)

export type FormFieldCheckbox = Static<typeof FormFieldCheckboxSchema>

export const FormFieldDateSchema = Type.Object(
  {
    type: Type.Literal('date', {
      description: 'The type of modal form field.',
      examples: ['date'],
    }),
    id: Type.String({
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
      examples: ['date_field_1'],
    }),
    name: Type.Optional(
      Type.String({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Date'],
      }),
    ),
    is_required: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    is_watched: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      }),
    ),
    placeholder: Type.Optional(
      Type.String({
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
        examples: ['2022-02-01'],
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The value of the field. This takes a date with format YYYY-MM-DD or ISO 8601 date string in UTC.',
          examples: ['2022-02-01'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FormField-Date', description: 'A modal form field that accepts date input.' },
)

export type FormFieldDate = Static<typeof FormFieldDateSchema>

export const FormFieldDatetimeSchema = Type.Object(
  {
    type: Type.Literal('datetime', {
      description: 'The type of modal form field.',
      examples: ['datetime'],
    }),
    id: Type.String({
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
      examples: ['datetime_field_1'],
    }),
    name: Type.Optional(
      Type.String({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Datetime'],
      }),
    ),
    is_required: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    is_watched: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      }),
    ),
    placeholder: Type.Optional(
      Type.String({
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
        examples: ['2022-02-01T14:48:00.000Z'],
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The value of the field. This value takes the form of an ISO 8601 date string in UTC.',
          examples: ['2022-02-01T14:48:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FormField-Datetime', description: 'A modal form field that accepts datetime input.' },
)

export type FormFieldDatetime = Static<typeof FormFieldDatetimeSchema>

export const TypeaheadItemSchema = Type.Object(
  {
    title: Type.String({
      description: 'The title of the typeahead item.',
      examples: ['OTP Team PF'],
    }),
    subtitle: Type.Optional(
      Type.String({ description: 'The subtitle of the typeahead item.', examples: ['OTP'] }),
    ),
    value: Type.String({ description: 'The value of the typeahead item.', examples: ['OTP'] }),
    icon_url: Type.Optional(
      Type.String({
        description: 'The URL of the icon to display next to the title.',
        examples: ['https://example-icon.png'],
      }),
    ),
  },
  { ref: 'TypeaheadItem', description: 'An object describing a typeahead result.' },
)

export type TypeaheadItem = Static<typeof TypeaheadItemSchema>

export const FormFieldTypeaheadSchema = Type.Object(
  {
    type: Type.Literal('typeahead', {
      description: 'The type of modal form field.',
      examples: ['typeahead'],
    }),
    id: Type.String({
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
      examples: ['typeahead_field_1'],
    }),
    name: Type.Optional(
      Type.String({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Statuses'],
      }),
    ),
    is_required: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    is_watched: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      }),
    ),
    width: Type.Optional(
      Type.Union([Type.Literal('full'), Type.Literal('half')], {
        description:
          '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
        examples: ['full'],
      }),
    ),
    typeahead_url: Type.String({
      description:
        'The URL that Asana uses to request typehead results from the application server.',
      examples: ['https://www.app-server.com/app/typeahead'],
    }),
    value: Type.Optional(
      Type.Intersect([
        TypeaheadItemSchema,
        Type.Object(
          {},
          {
            description:
              '*Optional*. The value for the form field, which is the chosen [TypeaheadItem](/reference/lookups#typeaheaditem) object.',
          },
        ),
      ]),
    ),
  },
  { ref: 'FormField-Typeahead', description: 'A modal form field that accepts typeahead input.' },
)

export type FormFieldTypeahead = Static<typeof FormFieldTypeaheadSchema>

export const FormMetadataResponseSchema = Type.Object(
  {
    template: Type.Literal('form_metadata_v0', {
      description:
        'The interface name and version of a distinct form UI layout. A `template` is directly associated with a particular `metadata` schema.',
      examples: ['form_metadata_v0'],
    }),
    metadata: Type.Object(
      {
        title: Type.String({
          description: 'The title of the form, which is displayed at the top of the creation form',
          examples: ['Create New Issue'],
        }),
        fields: Type.Array(Type.Any(), {
          description:
            'An array of form field objects that are rendered in the order they are in the array. Limit of 30 fields.\n\nValid object schemas: [FormField-Checkbox](/reference/modal-forms#formfield-checkbox), [FormField-Date](/reference/modal-forms#formfield-date), [FormField-Datetime](/reference/modal-forms#formfield-datetime), [FormField-Dropdown](/reference/modal-forms#formfield-dropdown), [FormField-MultiLineText](/reference/modal-forms#formfield-multilinetext), [FormField-RadioButton](/reference/modal-forms#formfield-radiobutton), [FormField-RichText](/reference/modal-forms#formfield-richtext), [FormField-SingleLineText](/reference/modal-forms#formfield-singlelinetext), [FormField-StaticText](/reference/modal-forms#formfield-statictext), [FormField-Typeahead](/reference/modal-forms#formfield-typeahead)',
        }),
        on_submit_callback: Type.Optional(
          Type.String({
            description:
              'The URL to `POST` the form to when the user clicks the submit button. If this is field is omitted then the submission button will be disabled. This is useful if the user must enter information in a watched field first, such as to show additional fields.',
            examples: ['https://www.example.com/on_submit'],
          }),
        ),
        on_change_callback: Type.Optional(
          Type.String({
            description: 'The URL to `POST` the form to whenever watched field values are changed.',
            examples: ['https://www.example.com/on_change'],
          }),
        ),
      },
      {
        description:
          'The metadata (i.e., underlying definition) of a form. `metadata` must exist alongside a `template`, and its schema must be specific to the value of that `template`.',
      },
    ),
  },
  {
    ref: 'FormMetadataResponse',
    description: 'Contains the metadata that describes how to display and manage a form.',
  },
)

export type FormMetadataResponse = Static<typeof FormMetadataResponseSchema>

export const FormOnChangeFormSubmissionRequestSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'An object that maps each FormField’s GID to its value.\nRefer to the `value` property on the FormField schema: [FormField-Checkbox](/reference/modal-forms#formfield-checkbox), [FormField-Date](/reference/modal-forms#formfield-date), [FormField-Datetime](/reference/modal-forms#formfield-datetime), [FormField-Dropdown](/reference/modal-forms#formfield-dropdown), [FormField-MultiLineText](/reference/modal-forms#formfield-multilinetext), [FormField-RadioButton](/reference/modal-forms#formfield-radiobutton), [FormField-RichText](/reference/modal-forms#formfield-richtext), [FormField-SingleLineText](/reference/modal-forms#formfield-singlelinetext), [FormField-StaticText](/reference/modal-forms#formfield-statictext), [FormField-Typeahead](/reference/modal-forms#formfield-typeahead)',
          examples: [
            {
              checkbox_field_1: ['opt-in'],
              date_field_1: '2021-12-31T08:00:00.000Z',
              datetime_field_1: '2023-01-01T00:00:00.000Z',
              dropdown_field_1: 'red',
              multi_line_text_field_1: 'Multiline Text',
              radio_button_field_1: 'blue',
              rich_text_field_1: '<BODY>Rich Text</BODY>',
              single_line_text_field_1: 'Single Line Text',
              static_text_field_1: 'Static Text',
              typeahead_field_1: {
                icon_url: 'https://example.com/icon.png',
                subtitle: 'Subtitle',
                title: 'Title',
                value: 'Typeahead',
              },
            },
          ],
        },
      ),
    ),
  },
  {
    ref: 'FormOnChangeFormSubmissionRequest',
    description: 'Common properties between app component on change and on submit requests.',
  },
)

export type FormOnChangeFormSubmissionRequest = Static<
  typeof FormOnChangeFormSubmissionRequestSchema
>

export const FormSubmissionRequestSchema = Type.Intersect(
  [
    RootUIComponentRequestSchema,
    FormOnChangeFormSubmissionRequestSchema,
    Type.Object(
      {
        task: Type.Optional(
          Type.String({
            description: 'The task GID this hook is coming from.',
            examples: ['67890'],
          }),
        ),
      },
      { description: 'The body of a form submission.' },
    ),
  ],
  { ref: 'FormSubmissionRequest' },
)

export type FormSubmissionRequest = Static<typeof FormSubmissionRequestSchema>

export const OnSubmitCallbackRequestSchema = Type.Intersect(
  [
    FormSubmissionRequestSchema,
    Type.Object({
      attachment: Type.Optional(
        Type.String({
          description: 'The GID of the attachment created from the form submission.',
          examples: ['12345'],
        }),
      ),
    }),
  ],
  { ref: 'OnSubmitCallbackRequest' },
)

export type OnSubmitCallbackRequest = Static<typeof OnSubmitCallbackRequestSchema>

export const ActionFormSubmissionRequestSchema = Type.Intersect(
  [
    FormSubmissionRequestSchema,
    Type.Object(
      {
        rule_name: Type.Optional(
          Type.String({
            description: 'The name of the rule being created',
            examples: ['rule name'],
          }),
        ),
        action: Type.Optional(
          Type.String({
            description: 'The ID of an existing rule action that is being edited',
            examples: ['12345'],
          }),
        ),
        action_type: Type.Optional(
          Type.String({
            description: 'The ID of the configuration used to create the rule action.',
            examples: ['45678'],
          }),
        ),
        project: Type.Optional(
          Type.String({
            description: 'The project GID this hook is coming from.',
            examples: ['12345'],
          }),
        ),
      },
      { description: 'The body of a form submission.' },
    ),
  ],
  { ref: 'ActionFormSubmissionRequest' },
)

export type ActionFormSubmissionRequest = Static<typeof ActionFormSubmissionRequestSchema>

export const WidgetFooterCreatedSchema = Type.Object(
  {
    footer_type: Type.Literal('created', {
      description: 'The type of widget footer.',
      examples: ['created'],
    }),
    created_at: Type.String({
      description: 'The time (in ISO 8601 date format) to show in the footer.',
      examples: ['2012-02-22T02:06:58.147Z'],
    }),
  },
  {
    ref: 'WidgetFooter-Created',
    description: "A widget footer that displays the timestamp of the resource's creation time.",
  },
)

export type WidgetFooterCreated = Static<typeof WidgetFooterCreatedSchema>

export const WidgetFooterCustomTextSchema = Type.Object(
  {
    footer_type: Type.Literal('custom_text', {
      description: 'The text to show in the footer.',
      examples: ['custom_text'],
    }),
    text: Type.String({
      description: 'The text to show in the footer.',
      examples: ['This is a custom footer message'],
    }),
    icon_url: Type.Optional(
      Type.String({
        description:
          '*Optional*. The icon to show in the footer next to the text. If not provided, no icon will be shown.',
        examples: ['https://example-icon.png'],
      }),
    ),
  },
  {
    ref: 'WidgetFooter-CustomText',
    description: 'A widget footer that displays custom text and an optional icon.',
  },
)

export type WidgetFooterCustomText = Static<typeof WidgetFooterCustomTextSchema>

export const FormOnChangeBaseRequestSchema = Type.Intersect(
  [
    RootUIComponentRequestSchema,
    FormOnChangeFormSubmissionRequestSchema,
    Type.Object(
      {
        changed_field: Type.Optional(
          Type.String({
            description: 'The name of the changed FormField.',
            examples: ['checkbox_field_1'],
          }),
        ),
      },
      { description: 'The body of an onchange event.' },
    ),
  ],
  { ref: 'FormOnChangeBaseRequest' },
)

export type FormOnChangeBaseRequest = Static<typeof FormOnChangeBaseRequestSchema>

export const FormOnChangeRequestSchema = Type.Intersect(
  [
    FormOnChangeBaseRequestSchema,
    Type.Object(
      {
        task: Type.Optional(
          Type.String({
            description: 'The task GID this hook is coming from.',
            examples: ['67890'],
          }),
        ),
      },
      { description: 'The body of an onchange event.' },
    ),
  ],
  { ref: 'FormOnChangeRequest' },
)

export type FormOnChangeRequest = Static<typeof FormOnChangeRequestSchema>

export const ActionFormOnChangeRequestSchema = Type.Intersect(
  [
    FormOnChangeBaseRequestSchema,
    Type.Object(
      {
        action: Type.Optional(
          Type.String({
            description: 'The ID of an existing rule action that is being edited.',
            examples: ['12345'],
          }),
        ),
        action_type: Type.Optional(
          Type.String({
            description: 'The ID of the configuration used to create the rule action.',
            examples: ['45678'],
          }),
        ),
        project: Type.Optional(
          Type.String({
            description: 'The project GID this hook is coming from.',
            examples: ['12345'],
          }),
        ),
      },
      { description: 'The body of an action onchange event.' },
    ),
  ],
  { ref: 'ActionFormOnChangeRequest' },
)

export type ActionFormOnChangeRequest = Static<typeof ActionFormOnChangeRequestSchema>

export const NotFoundResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'The error to display.', examples: ['Not found.'] }),
    ),
  },
  {
    ref: 'NotFoundResponse',
    description:
      'An error response object indicating a request that could not be found (i.e., a status code of `404`).',
  },
)

export type NotFoundResponse = Static<typeof NotFoundResponseSchema>

export const RunActionRequestSchema = Type.Intersect(
  [
    RootUIComponentRequestSchema,
    Type.Object(
      {
        project: Type.Optional(
          Type.String({
            description: 'The project GID this hook is coming from.',
            examples: ['12345'],
          }),
        ),
        target_object: Type.Optional(
          Type.String({
            description:
              'The ID of the target object that the rule action is acting on. Currently, this value is always a task GID.',
          }),
        ),
        action: Type.Optional(
          Type.String({ description: 'The action ID generated from rule creation.' }),
        ),
        action_type: Type.Optional(
          Type.String({
            description: 'The ID from the configuration used to create the rule action.',
          }),
        ),
        idempotency_key: Type.String({
          description:
            'A unique key associated with the "run action" request. App servers should use this key to implement idempotency.',
        }),
      },
      { description: 'The body of an action request.' },
    ),
  ],
  { ref: 'RunActionRequest' },
)

export type RunActionRequest = Static<typeof RunActionRequestSchema>

export const RanActionResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description: 'The error that should be displayed to the user.',
        examples: ['That resource no longer exists'],
      }),
    ),
    action_result: Type.Union([Type.Literal('resources_created'), Type.Literal('ok')], {
      description:
        'Specifies any additional information that the app wants to send to Asana on completion of the action. Can only be `resources_created` or `ok`.',
      examples: ['ok'],
    }),
    resources_created: Type.Optional(
      Type.Array(AttachedResourceResponseSchema, {
        description:
          'A field with the data corresponding to the action_result value. Each `action_result` has its own data field shape that Asana expects. `resources_created` expects the name and URL of the resources that the action created.',
      }),
    ),
  },
  { ref: 'RanActionResponse', description: 'The response to an action request.' },
)

export type RanActionResponse = Static<typeof RanActionResponseSchema>

export const TypeaheadListRequestSchema = Type.Intersect(
  [
    RootUIComponentRequestSchema,
    Type.Object(
      {
        workspace: Type.Optional(
          Type.String({
            description: 'The workspace GID this hook is coming from.',
            examples: ['12345'],
          }),
        ),
        query: Type.Optional(
          Type.String({
            description: "The user's input in the typeahead text input.",
            examples: ['Messages'],
          }),
        ),
        task: Type.Optional(
          Type.String({
            description:
              '*Conditional*. The task GID this hook is coming from. `task` is only present in the [modal form](/docs/modal-form) (as there is a "context task"), but not in the [rule action](/docs/rule-action) (as rules are associated with a _project_).',
            examples: ['67890'],
          }),
        ),
        user: Type.Optional(
          Type.String({
            description: 'The user GID this hook is coming from.',
            examples: ['54321'],
          }),
        ),
        expires_at: Type.Optional(
          Type.String({
            description: 'The time (in ISO 8601 format) when the request should expire.',
            examples: ['2019-04-15T01:01:46.055Z'],
          }),
        ),
      },
      { description: 'The body of a typeahead request.' },
    ),
  ],
  { ref: 'TypeaheadListRequest' },
)

export type TypeaheadListRequest = Static<typeof TypeaheadListRequestSchema>

export const TypeaheadListResponseSchema = Type.Object(
  {
    header: Type.Optional(
      Type.String({
        description:
          '*Optional*. Header text to display above the list of typeahead results. If no `header` is passed in or the value is an empty string, only the typeahead results with be rendered.',
        examples: ['List of messages'],
      }),
    ),
    items: Type.Array(TypeaheadItemSchema, {
      description:
        'Array of [TypeaheadItem](/reference/lookups#typeaheaditem) objects that indicate typeahead results.',
    }),
  },
  { ref: 'TypeaheadListResponse', description: 'The response to a successful typeahead request.' },
)

export type TypeaheadListResponse = Static<typeof TypeaheadListResponseSchema>

export const UnauthorizedResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'The error to display.', examples: ['Authorization required.'] }),
    ),
  },
  {
    ref: 'UnauthorizedResponse',
    description:
      'An error response object indicating a unauthorized request (i.e., a status code of `401`).',
  },
)

export type UnauthorizedResponse = Static<typeof UnauthorizedResponseSchema>

export const WidgetFooterUpdatedSchema = Type.Object(
  {
    footer_type: Type.Literal('updated', {
      description: 'The type of widget footer.',
      examples: ['updated'],
    }),
    last_updated_at: Type.String({
      description: 'The time (in ISO 8601 date format) to show in the footer.',
      examples: ['2012-02-22T02:06:58.147Z'],
    }),
  },
  {
    ref: 'WidgetFooter-Updated',
    description: "A widget footer that displays the timestamp of the resource's last updated time.",
  },
)

export type WidgetFooterUpdated = Static<typeof WidgetFooterUpdatedSchema>

export const WidgetFieldDatetimeWithIconSchema = Type.Object(
  {
    type: Type.Literal('datetime_with_icon', {
      description: 'The type of widget field.',
      examples: ['datetime_with_icon'],
    }),
    name: Type.String({
      description: 'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
      examples: ['Status'],
    }),
    datetime: Type.Optional(
      Type.String({
        description: 'The time (in ISO 8601 date format) to display next to the icon.',
        examples: ['2012-02-22T02:06:58.147Z'],
      }),
    ),
    icon_url: Type.Optional(
      Type.String({
        description: '*Optional*. The URL of the icon to display next to the time.',
        examples: ['https://example-icon.png'],
      }),
    ),
  },
  {
    ref: 'WidgetField-DatetimeWithIcon',
    description: 'A widget field that displays a timestamp and an optional icon.',
  },
)

export type WidgetFieldDatetimeWithIcon = Static<typeof WidgetFieldDatetimeWithIconSchema>

export const WidgetFieldPillSchema = Type.Object(
  {
    type: Type.Literal('pill', { description: 'The type of widget field.', examples: ['pill'] }),
    name: Type.String({
      description: 'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
      examples: ['Status'],
    }),
    text: Type.String({
      description: 'The text to show in the field. Limit 40 characters.',
      examples: ['In Progress'],
    }),
    color: Type.Union(
      [
        Type.Literal('none'),
        Type.Literal('red'),
        Type.Literal('orange'),
        Type.Literal('yellow-orange'),
        Type.Literal('yellow'),
        Type.Literal('yellow-green'),
        Type.Literal('green'),
        Type.Literal('blue-green'),
        Type.Literal('aqua'),
        Type.Literal('blue'),
        Type.Literal('indigo'),
        Type.Literal('purple'),
        Type.Literal('magenta'),
        Type.Literal('hot-pink'),
        Type.Literal('pink'),
        Type.Literal('cool-gray'),
      ],
      { description: 'The color of the pill.', examples: ['cool-gray'] },
    ),
  },
  {
    ref: 'WidgetField-Pill',
    description: 'A widget field that displays custom text in a colored "pill" format.',
  },
)

export type WidgetFieldPill = Static<typeof WidgetFieldPillSchema>

export const WidgetFieldTextWithIconSchema = Type.Object(
  {
    type: Type.Literal('text_with_icon', {
      description: 'The type of widget field.',
      examples: ['text_with_icon'],
    }),
    name: Type.String({
      description: 'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
      examples: ['Status'],
    }),
    text: Type.String({
      description: 'The text to show in the field. Limit 40 characters.',
      examples: ['In Progress'],
    }),
    icon_url: Type.Optional(
      Type.String({
        description: '*Optional*. The URL of the icon to display next to the text.',
        examples: ['https://example-icon.png'],
      }),
    ),
  },
  {
    ref: 'WidgetField-TextWithIcon',
    description: 'A widget field that displays custom text with an optional icon.',
  },
)

export type WidgetFieldTextWithIcon = Static<typeof WidgetFieldTextWithIconSchema>

export const WidgetMetadataResponseSchema = Type.Object(
  {
    template: Type.Literal('summary_with_details_v0', {
      description:
        'The interface name and version of a distinct widget UI layout. A `template` is directly associated with a particular `metadata` schema.',
      examples: ['summary_with_details_v0'],
    }),
    metadata: Type.Object(
      {
        title: Type.String({
          description: 'The text to show in the title of the widget. Max length of 200 characters.',
          examples: ['Status'],
        }),
        fields: Type.Array(Type.Any(), {
          description:
            'A list of fields showing data from external resources (i.e., an array of WidgetField objects). A widget must contain at least 1 field and no more than 5 fields.\n\nValid object schemas: [WidgetField-DatetimeWithIcon](/reference/widgets#widgetfield-datetimewithicon), [WidgetField-Pill](/reference/widgets#widgetfield-pill), [WidgetField-TextWithIcon](/reference/widgets#widgetfield-textwithicon).',
        }),
        subtitle: Type.Optional(
          Type.String({
            description:
              'The text to show under the title of the widget, next to "Open in {App Name}". If not provided, the `resource_name` from the app definition will be used as default.',
            examples: ['Custom App Story · Open in Custom App'],
          }),
        ),
        subicon_url: Type.Optional(
          Type.String({
            description:
              'The URL of the subicon next to the subtitle . If not provided, no icon will be shown.',
            examples: ['https://example-icon.png'],
          }),
        ),
        footer: Type.Object(
          {},
          {
            description:
              'Contains the information to display a footer on the widget.\n\nValid schemas: [WidgetFooter-Created](/reference/widgets#widgetfooter-created), [WidgetFooter-CustomText](/reference/widgets#widgetfooter-customtext), [WidgetFooter-Updated](/reference/widgets#widgetfooter-updated).',
          },
        ),
        num_comments: Type.Optional(
          Type.Integer({
            description:
              'The number of comments to display on the lower right corner of the widget. If not provided, no comment count will be shown',
            examples: [2],
          }),
        ),
      },
      {
        description:
          'The metadata (i.e., underlying definition) of a widget. `metadata` must exist alongside a `template`, and its schema must be specific to the value of that `template`.',
      },
    ),
  },
  {
    ref: 'WidgetMetadataResponse',
    description: 'An object containing information about the widget.',
  },
)

export type WidgetMetadataResponse = Static<typeof WidgetMetadataResponseSchema>

export const ActionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ActionTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AttachmentParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ExpiresAtParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FragmentParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ResourceUrlParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TaskParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WorkspaceParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BadRequestResponse = {
  description: 'Bad request',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
  },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedResponseSchema)) },
  },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenResponseSchema)) },
  },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundResponseSchema)) } },
}
export const TooManyRequestsResponse = { description: 'Too Many Requests' }
export const GoneResponse = { description: 'Gone' }
export const InternalServerErrorResponse = {
  description: 'Server error',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorResponseSchema)) },
  },
}
export const ImATeapotResponse = { description: "I'm A Teapot" }
