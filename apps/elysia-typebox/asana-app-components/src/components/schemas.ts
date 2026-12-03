import { t } from 'elysia'

export const RootUIComponentRequestSchema = t.Object(
  {
    expires_at: t.Optional(
      t.String({
        example: '2019-04-15T01:01:46.055Z',
        description: 'The time (in ISO 8601 date format) when the request should expire.',
      }),
    ),
    user: t.Optional(
      t.String({ example: '54321', description: 'The user GID this hook is coming from.' }),
    ),
    workspace: t.Optional(
      t.String({ example: '12345', description: 'The workspace GID this hook is coming from.' }),
    ),
  },
  { description: 'The building block of all app component requests.' },
)

export const AttachResourceRequestSchema = t.Intersect([
  RootUIComponentRequestSchema,
  t.Object(
    {
      task: t.Optional(t.String({ description: 'The task GID this hook is coming from.' })),
      attachment: t.Optional(t.String({ description: 'The attachment ID of the URL attachment' })),
      query: t.Optional(
        t.String({
          description:
            'The user’s input in the lookup text input. This is often a resource URL or resource key, such as `"CP-1"` or `"https://abcde.atlassian.net/browse/CP-1"`',
        }),
      ),
    },
    { description: 'The body of an attach request.' },
  ),
])

export const AttachedResourceResponseSchema = t.Object(
  {
    resource_name: t.String({
      example: 'Build the Thing',
      description: 'The name of the attached resource',
    }),
    resource_url: t.String({
      example: 'https://example.atlassian.net/browse/CP-1',
      description: 'The URL of the attached resource',
    }),
    error: t.Optional(
      t.String({
        example: 'No resource matched that input',
        description: 'The error that should be displayed to the user',
      }),
    ),
  },
  { description: 'The response to a successful lookup request.' },
)

export const BadRequestResponseSchema = t.Object(
  {
    error: t.Optional(
      t.String({ example: 'Illegal or malformed request.', description: 'The error to display.' }),
    ),
  },
  {
    description:
      'An error response object indicating a bad request (i.e., a status code of `400`).',
  },
)

export const CheckboxOptionSchema = t.Object(
  {
    id: t.String({ example: 'opt-in', description: 'The ID of the option.' }),
    label: t.String({
      example: 'Opt in',
      description: 'The label of the option. Limit 80 characters.',
    }),
  },
  {
    description: "An option for a checkbox field (i.e., an object in the field's `options` array).",
  },
)

export const DropdownOptionSchema = t.Object(
  {
    id: t.String({ example: 'red', description: 'The ID of the option.' }),
    label: t.String({
      example: 'Red',
      description: 'The label of the option. Limit 80 characters.',
    }),
    icon_url: t.Optional(
      t.String({
        example: 'https://example.com/red.png',
        description:
          '*Optional*. The URL for the icon beside the label. If not present, no icon will be displayed.',
      }),
    ),
  },
  {
    description: "An option for a dropdown field (i.e., an object in the field's `options` array).",
  },
)

export const ForbiddenResponseSchema = t.Object(
  {
    error: t.Optional(
      t.String({ example: 'Access forbidden.', description: 'The error to display.' }),
    ),
  },
  {
    description:
      'An error response object indicating a forbidden request (i.e., a status code of `403`).',
  },
)

export const InternalServerErrorResponseSchema = t.Object(
  {
    error: t.Optional(
      t.String({ example: 'Internal server error.', description: 'The error to display.' }),
    ),
  },
  {
    description:
      'An error response object indicating a request that could not be found (i.e., a status code of `500`).',
  },
)

export const FormFieldStaticTextSchema = t.Object(
  {
    type: t.Literal('static_text', {
      example: 'static_text',
      description: 'The type of modal form field.',
    }),
    id: t.String({
      example: 'static_text_field_1',
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    }),
    name: t.String({
      example: 'Please enter the following details:',
      description: 'The text (i.e., label) for the field. Limit 50 characters.',
    }),
    style: t.Optional(
      t.UnionEnum(['default', 'header'], {
        example: 'default',
        description:
          '*Optional*. The style of the field. If not provided, the default value will be `"default"`.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A modal form "field" that displays static text. Fields of this type do not collect user input.',
  },
)

export const FormFieldSingleLineTextSchema = t.Object(
  {
    type: t.Literal('single_line_text', {
      example: 'single_line_text',
      description: 'The type of modal form field.',
    }),
    id: t.String({
      example: 'single_line_text_field_1',
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    }),
    name: t.Optional(
      t.String({
        example: 'Resource name',
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      }),
    ),
    is_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    is_watched: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Please review and change your input',
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      }),
    ),
    placeholder: t.Optional(
      t.String({
        example: 'Enter the full title of the resource here',
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
      }),
    ),
    width: t.Optional(
      t.UnionEnum(['full', 'half'], {
        example: 'full',
        description:
          '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.String({
        example: 'Annual Kick-Off Meeting',
        description:
          'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 200 characters.',
      }),
    ),
  },
  { description: 'A modal form field that accepts single-line text input.' },
)

export const FormFieldMultiLineTextSchema = t.Object(
  {
    type: t.Literal('multi_line_text', {
      example: 'multi_line_text',
      description: 'The type of modal form field.',
    }),
    id: t.String({
      example: 'multi_line_text_field_1',
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    }),
    name: t.Optional(
      t.String({
        example: 'Resource name',
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      }),
    ),
    is_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    is_watched: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Please review and change your input',
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      }),
    ),
    placeholder: t.Optional(
      t.String({
        example: 'Enter the full title of the resource here',
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
      }),
    ),
    value: t.Optional(
      t.String({
        example: 'Annual Kick-Off Meeting',
        description:
          'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 3000 characters.',
      }),
    ),
  },
  { description: 'A modal form field that accepts multi-line text input.' },
)

export const FormFieldRichTextSchema = t.Object(
  {
    type: t.Literal('rich_text', {
      example: 'rich_text',
      description: 'The type of modal form field.',
    }),
    id: t.String({
      example: 'rich_text_field_1',
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    }),
    name: t.Optional(
      t.String({
        example: 'Resource name',
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      }),
    ),
    is_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    is_watched: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Please review and change your input',
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      }),
    ),
    placeholder: t.Optional(
      t.String({
        example: 'Enter the full title of the resource here',
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
      }),
    ),
    value: t.Optional(
      t.String({
        example: 'Annual Kick-Off Meeting',
        description:
          'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 3000 characters.',
      }),
    ),
  },
  { description: 'A modal form field that accepts rich text input.' },
)

export const FormFieldDropdownSchema = t.Object(
  {
    type: t.Literal('dropdown', {
      example: 'dropdown',
      description: 'The type of modal form field.',
    }),
    id: t.String({
      example: 'dropdown_field_1',
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    }),
    name: t.Optional(
      t.String({
        example: 'Resource name',
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      }),
    ),
    is_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    is_watched: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Please review and change your input',
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      }),
    ),
    width: t.Optional(
      t.UnionEnum(['full', 'half'], {
        example: 'full',
        description:
          '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.String({
        example: 'dropdown_option_1',
        description:
          '*Optional*. The value for the form field, which is the ID of the chosen DropdownOption object.',
      }),
    ),
    options: t.Array(DropdownOptionSchema, {
      description: 'An array (minimum length: 1) of DropdownOption objects.',
    }),
  },
  { description: 'A modal form field that accepts input via a dropdown list. Limit 50 options.' },
)

export const RadioOptionSchema = t.Object(
  {
    id: t.String({ example: 'radio_option_1', description: 'The ID of the option.' }),
    label: t.String({
      example: 'Radio Option 1',
      description: 'The label of the option. Limit 80 characters.',
    }),
    sub_label: t.Optional(
      t.String({
        example: '#0000FF',
        description: '*Optional*. The label to display as subtext for the `label`.',
      }),
    ),
  },
  {
    description:
      "An option for a radio button field (i.e., an object in the field's `options` array).",
  },
)

export const FormFieldRadioButtonSchema = t.Object(
  {
    type: t.Literal('radio_button', {
      example: 'radio_button',
      description: 'The type of modal form field.',
    }),
    id: t.String({
      example: 'radio_button_field_1',
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    }),
    name: t.Optional(
      t.String({
        example: 'Resource name',
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      }),
    ),
    is_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    is_watched: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Please review and change your input',
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      }),
    ),
    value: t.Optional(
      t.String({
        example: 'radio_option_1',
        description:
          '*Optional*. The value for the form field, which is the ID of the chosen RadioOption object.',
      }),
    ),
    options: t.Array(RadioOptionSchema, {
      description: 'An array (minimum length: 1) of RadioOption objects.',
    }),
  },
  { description: 'A modal form field that accepts radio button input. Limit 5 options.' },
)

export const FormFieldCheckboxSchema = t.Object(
  {
    type: t.Literal('checkbox', {
      example: 'checkbox',
      description: 'The type of modal form field.',
    }),
    id: t.String({
      example: 'checkbox_field_1',
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    }),
    name: t.Optional(
      t.String({
        example: 'Resource name',
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      }),
    ),
    is_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    is_watched: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Please review and change your input',
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      }),
    ),
    value: t.Optional(
      t.Array(t.String(), {
        example: ['opt-in'],
        description:
          '*Optional*. The values for the form field, which are the IDs of the chosen CheckboxOption objects.',
      }),
    ),
    options: t.Array(CheckboxOptionSchema, {
      description: 'An array (minimum length: 1) of CheckboxOption objects.',
    }),
  },
  { description: 'A modal form field that accepts checkbox input. Limit 10 options.' },
)

export const FormFieldDateSchema = t.Object(
  {
    type: t.Literal('date', { example: 'date', description: 'The type of modal form field.' }),
    id: t.String({
      example: 'date_field_1',
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    }),
    name: t.Optional(
      t.String({
        example: 'Date',
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      }),
    ),
    is_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    is_watched: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Please review and change your input',
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      }),
    ),
    placeholder: t.Optional(
      t.String({
        example: '2022-02-01',
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
      }),
    ),
    value: t.Optional(
      t.Union([
        t.Date({
          example: '2022-02-01',
          description:
            'The value of the field. This takes a date with format YYYY-MM-DD or ISO 8601 date string in UTC.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'A modal form field that accepts date input.' },
)

export const FormFieldDatetimeSchema = t.Object(
  {
    type: t.Literal('datetime', {
      example: 'datetime',
      description: 'The type of modal form field.',
    }),
    id: t.String({
      example: 'datetime_field_1',
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    }),
    name: t.Optional(
      t.String({
        example: 'Datetime',
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      }),
    ),
    is_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    is_watched: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Please review and change your input',
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      }),
    ),
    placeholder: t.Optional(
      t.String({
        example: '2022-02-01T14:48:00.000Z',
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
      }),
    ),
    value: t.Optional(
      t.Union([
        t.Date({
          example: '2022-02-01T14:48:00.000Z',
          description:
            'The value of the field. This value takes the form of an ISO 8601 date string in UTC.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'A modal form field that accepts datetime input.' },
)

export const TypeaheadItemSchema = t.Object(
  {
    title: t.String({ example: 'OTP Team PF', description: 'The title of the typeahead item.' }),
    subtitle: t.Optional(
      t.String({ example: 'OTP', description: 'The subtitle of the typeahead item.' }),
    ),
    value: t.String({ example: 'OTP', description: 'The value of the typeahead item.' }),
    icon_url: t.Optional(
      t.String({
        example: 'https://example-icon.png',
        description: 'The URL of the icon to display next to the title.',
      }),
    ),
  },
  { description: 'An object describing a typeahead result.' },
)

export const FormFieldTypeaheadSchema = t.Object(
  {
    type: t.Literal('typeahead', {
      example: 'typeahead',
      description: 'The type of modal form field.',
    }),
    id: t.String({
      example: 'typeahead_field_1',
      description:
        'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    }),
    name: t.Optional(
      t.String({
        example: 'Statuses',
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      }),
    ),
    is_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    is_watched: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Please review and change your input',
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      }),
    ),
    width: t.Optional(
      t.UnionEnum(['full', 'half'], {
        example: 'full',
        description:
          '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
        default: undefined,
      }),
    ),
    typeahead_url: t.String({
      example: 'https://www.app-server.com/app/typeahead',
      description:
        'The URL that Asana uses to request typehead results from the application server.',
    }),
    value: t.Optional(
      t.Intersect([
        TypeaheadItemSchema,
        t.Object(
          {},
          {
            description:
              '*Optional*. The value for the form field, which is the chosen [TypeaheadItem](/reference/lookups#typeaheaditem) object.',
          },
        ),
      ]),
    ),
  },
  { description: 'A modal form field that accepts typeahead input.' },
)

export const FormMetadataResponseSchema = t.Object(
  {
    template: t.Literal('form_metadata_v0', {
      example: 'form_metadata_v0',
      description:
        'The interface name and version of a distinct form UI layout. A `template` is directly associated with a particular `metadata` schema.',
    }),
    metadata: t.Object(
      {
        title: t.String({
          example: 'Create New Issue',
          description: 'The title of the form, which is displayed at the top of the creation form',
        }),
        fields: t.Array(t.Unknown(), {
          description:
            'An array of form field objects that are rendered in the order they are in the array. Limit of 30 fields.\n\nValid object schemas: [FormField-Checkbox](/reference/modal-forms#formfield-checkbox), [FormField-Date](/reference/modal-forms#formfield-date), [FormField-Datetime](/reference/modal-forms#formfield-datetime), [FormField-Dropdown](/reference/modal-forms#formfield-dropdown), [FormField-MultiLineText](/reference/modal-forms#formfield-multilinetext), [FormField-RadioButton](/reference/modal-forms#formfield-radiobutton), [FormField-RichText](/reference/modal-forms#formfield-richtext), [FormField-SingleLineText](/reference/modal-forms#formfield-singlelinetext), [FormField-StaticText](/reference/modal-forms#formfield-statictext), [FormField-Typeahead](/reference/modal-forms#formfield-typeahead)',
        }),
        on_submit_callback: t.Optional(
          t.String({
            example: 'https://www.example.com/on_submit',
            description:
              'The URL to `POST` the form to when the user clicks the submit button. If this is field is omitted then the submission button will be disabled. This is useful if the user must enter information in a watched field first, such as to show additional fields.',
          }),
        ),
        on_change_callback: t.Optional(
          t.String({
            example: 'https://www.example.com/on_change',
            description: 'The URL to `POST` the form to whenever watched field values are changed.',
          }),
        ),
      },
      {
        description:
          'The metadata (i.e., underlying definition) of a form. `metadata` must exist alongside a `template`, and its schema must be specific to the value of that `template`.',
      },
    ),
  },
  { description: 'Contains the metadata that describes how to display and manage a form.' },
)

export const FormOnChangeFormSubmissionRequestSchema = t.Object(
  {
    values: t.Optional(
      t.Object(
        {},
        {
          example: {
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
          description:
            'An object that maps each FormField’s GID to its value.\nRefer to the `value` property on the FormField schema: [FormField-Checkbox](/reference/modal-forms#formfield-checkbox), [FormField-Date](/reference/modal-forms#formfield-date), [FormField-Datetime](/reference/modal-forms#formfield-datetime), [FormField-Dropdown](/reference/modal-forms#formfield-dropdown), [FormField-MultiLineText](/reference/modal-forms#formfield-multilinetext), [FormField-RadioButton](/reference/modal-forms#formfield-radiobutton), [FormField-RichText](/reference/modal-forms#formfield-richtext), [FormField-SingleLineText](/reference/modal-forms#formfield-singlelinetext), [FormField-StaticText](/reference/modal-forms#formfield-statictext), [FormField-Typeahead](/reference/modal-forms#formfield-typeahead)',
        },
      ),
    ),
  },
  { description: 'Common properties between app component on change and on submit requests.' },
)

export const FormSubmissionRequestSchema = t.Intersect([
  RootUIComponentRequestSchema,
  FormOnChangeFormSubmissionRequestSchema,
  t.Object(
    {
      task: t.Optional(
        t.String({ example: '67890', description: 'The task GID this hook is coming from.' }),
      ),
    },
    { description: 'The body of a form submission.' },
  ),
])

export const OnSubmitCallbackRequestSchema = t.Intersect([
  FormSubmissionRequestSchema,
  t.Object({
    attachment: t.Optional(
      t.String({
        example: '12345',
        description: 'The GID of the attachment created from the form submission.',
      }),
    ),
  }),
])

export const ActionFormSubmissionRequestSchema = t.Intersect([
  FormSubmissionRequestSchema,
  t.Object(
    {
      rule_name: t.Optional(
        t.String({ example: 'rule name', description: 'The name of the rule being created' }),
      ),
      action: t.Optional(
        t.String({
          example: '12345',
          description: 'The ID of an existing rule action that is being edited',
        }),
      ),
      action_type: t.Optional(
        t.String({
          example: '45678',
          description: 'The ID of the configuration used to create the rule action.',
        }),
      ),
      project: t.Optional(
        t.String({ example: '12345', description: 'The project GID this hook is coming from.' }),
      ),
    },
    { description: 'The body of a form submission.' },
  ),
])

export const WidgetFooterCreatedSchema = t.Object(
  {
    footer_type: t.Literal('created', {
      example: 'created',
      description: 'The type of widget footer.',
    }),
    created_at: t.String({
      example: '2012-02-22T02:06:58.147Z',
      description: 'The time (in ISO 8601 date format) to show in the footer.',
    }),
  },
  { description: "A widget footer that displays the timestamp of the resource's creation time." },
)

export const WidgetFooterCustomTextSchema = t.Object(
  {
    footer_type: t.Literal('custom_text', {
      example: 'custom_text',
      description: 'The text to show in the footer.',
    }),
    text: t.String({
      example: 'This is a custom footer message',
      description: 'The text to show in the footer.',
    }),
    icon_url: t.Optional(
      t.String({
        example: 'https://example-icon.png',
        description:
          '*Optional*. The icon to show in the footer next to the text. If not provided, no icon will be shown.',
      }),
    ),
  },
  { description: 'A widget footer that displays custom text and an optional icon.' },
)

export const FormOnChangeBaseRequestSchema = t.Intersect([
  RootUIComponentRequestSchema,
  FormOnChangeFormSubmissionRequestSchema,
  t.Object(
    {
      changed_field: t.Optional(
        t.String({
          example: 'checkbox_field_1',
          description: 'The name of the changed FormField.',
        }),
      ),
    },
    { description: 'The body of an onchange event.' },
  ),
])

export const FormOnChangeRequestSchema = t.Intersect([
  FormOnChangeBaseRequestSchema,
  t.Object(
    {
      task: t.Optional(
        t.String({ example: '67890', description: 'The task GID this hook is coming from.' }),
      ),
    },
    { description: 'The body of an onchange event.' },
  ),
])

export const ActionFormOnChangeRequestSchema = t.Intersect([
  FormOnChangeBaseRequestSchema,
  t.Object(
    {
      action: t.Optional(
        t.String({
          example: '12345',
          description: 'The ID of an existing rule action that is being edited.',
        }),
      ),
      action_type: t.Optional(
        t.String({
          example: '45678',
          description: 'The ID of the configuration used to create the rule action.',
        }),
      ),
      project: t.Optional(
        t.String({ example: '12345', description: 'The project GID this hook is coming from.' }),
      ),
    },
    { description: 'The body of an action onchange event.' },
  ),
])

export const NotFoundResponseSchema = t.Object(
  { error: t.Optional(t.String({ example: 'Not found.', description: 'The error to display.' })) },
  {
    description:
      'An error response object indicating a request that could not be found (i.e., a status code of `404`).',
  },
)

export const RunActionRequestSchema = t.Intersect([
  RootUIComponentRequestSchema,
  t.Object(
    {
      project: t.Optional(
        t.String({ example: '12345', description: 'The project GID this hook is coming from.' }),
      ),
      target_object: t.Optional(
        t.String({
          description:
            'The ID of the target object that the rule action is acting on. Currently, this value is always a task GID.',
        }),
      ),
      action: t.Optional(t.String({ description: 'The action ID generated from rule creation.' })),
      action_type: t.Optional(
        t.String({ description: 'The ID from the configuration used to create the rule action.' }),
      ),
      idempotency_key: t.String({
        description:
          'A unique key associated with the "run action" request. App servers should use this key to implement idempotency.',
      }),
    },
    { description: 'The body of an action request.' },
  ),
])

export const RanActionResponseSchema = t.Object(
  {
    error: t.Optional(
      t.String({
        example: 'That resource no longer exists',
        description: 'The error that should be displayed to the user.',
      }),
    ),
    action_result: t.UnionEnum(['resources_created', 'ok'], {
      example: 'ok',
      description:
        'Specifies any additional information that the app wants to send to Asana on completion of the action. Can only be `resources_created` or `ok`.',
      default: undefined,
    }),
    resources_created: t.Optional(
      t.Array(AttachedResourceResponseSchema, {
        description:
          'A field with the data corresponding to the action_result value. Each `action_result` has its own data field shape that Asana expects. `resources_created` expects the name and URL of the resources that the action created.',
      }),
    ),
  },
  { description: 'The response to an action request.' },
)

export const TypeaheadListRequestSchema = t.Intersect([
  RootUIComponentRequestSchema,
  t.Object(
    {
      workspace: t.Optional(
        t.String({ example: '12345', description: 'The workspace GID this hook is coming from.' }),
      ),
      query: t.Optional(
        t.String({
          example: 'Messages',
          description: "The user's input in the typeahead text input.",
        }),
      ),
      task: t.Optional(
        t.String({
          example: '67890',
          description:
            '*Conditional*. The task GID this hook is coming from. `task` is only present in the [modal form](/docs/modal-form) (as there is a "context task"), but not in the [rule action](/docs/rule-action) (as rules are associated with a _project_).',
        }),
      ),
      user: t.Optional(
        t.String({ example: '54321', description: 'The user GID this hook is coming from.' }),
      ),
      expires_at: t.Optional(
        t.String({
          example: '2019-04-15T01:01:46.055Z',
          description: 'The time (in ISO 8601 format) when the request should expire.',
        }),
      ),
    },
    { description: 'The body of a typeahead request.' },
  ),
])

export const TypeaheadListResponseSchema = t.Object(
  {
    header: t.Optional(
      t.String({
        example: 'List of messages',
        description:
          '*Optional*. Header text to display above the list of typeahead results. If no `header` is passed in or the value is an empty string, only the typeahead results with be rendered.',
      }),
    ),
    items: t.Array(TypeaheadItemSchema, {
      description:
        'Array of [TypeaheadItem](/reference/lookups#typeaheaditem) objects that indicate typeahead results.',
    }),
  },
  { description: 'The response to a successful typeahead request.' },
)

export const UnauthorizedResponseSchema = t.Object(
  {
    error: t.Optional(
      t.String({ example: 'Authorization required.', description: 'The error to display.' }),
    ),
  },
  {
    description:
      'An error response object indicating a unauthorized request (i.e., a status code of `401`).',
  },
)

export const WidgetFooterUpdatedSchema = t.Object(
  {
    footer_type: t.Literal('updated', {
      example: 'updated',
      description: 'The type of widget footer.',
    }),
    last_updated_at: t.String({
      example: '2012-02-22T02:06:58.147Z',
      description: 'The time (in ISO 8601 date format) to show in the footer.',
    }),
  },
  {
    description: "A widget footer that displays the timestamp of the resource's last updated time.",
  },
)

export const WidgetFieldDatetimeWithIconSchema = t.Object(
  {
    type: t.Literal('datetime_with_icon', {
      example: 'datetime_with_icon',
      description: 'The type of widget field.',
    }),
    name: t.String({
      example: 'Status',
      description: 'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
    }),
    datetime: t.Optional(
      t.String({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time (in ISO 8601 date format) to display next to the icon.',
      }),
    ),
    icon_url: t.Optional(
      t.String({
        example: 'https://example-icon.png',
        description: '*Optional*. The URL of the icon to display next to the time.',
      }),
    ),
  },
  { description: 'A widget field that displays a timestamp and an optional icon.' },
)

export const WidgetFieldPillSchema = t.Object(
  {
    type: t.Literal('pill', { example: 'pill', description: 'The type of widget field.' }),
    name: t.String({
      example: 'Status',
      description: 'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
    }),
    text: t.String({
      example: 'In Progress',
      description: 'The text to show in the field. Limit 40 characters.',
    }),
    color: t.UnionEnum(
      [
        'none',
        'red',
        'orange',
        'yellow-orange',
        'yellow',
        'yellow-green',
        'green',
        'blue-green',
        'aqua',
        'blue',
        'indigo',
        'purple',
        'magenta',
        'hot-pink',
        'pink',
        'cool-gray',
      ],
      { example: 'cool-gray', description: 'The color of the pill.', default: undefined },
    ),
  },
  { description: 'A widget field that displays custom text in a colored "pill" format.' },
)

export const WidgetFieldTextWithIconSchema = t.Object(
  {
    type: t.Literal('text_with_icon', {
      example: 'text_with_icon',
      description: 'The type of widget field.',
    }),
    name: t.String({
      example: 'Status',
      description: 'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
    }),
    text: t.String({
      example: 'In Progress',
      description: 'The text to show in the field. Limit 40 characters.',
    }),
    icon_url: t.Optional(
      t.String({
        example: 'https://example-icon.png',
        description: '*Optional*. The URL of the icon to display next to the text.',
      }),
    ),
  },
  { description: 'A widget field that displays custom text with an optional icon.' },
)

export const WidgetMetadataResponseSchema = t.Object(
  {
    template: t.Literal('summary_with_details_v0', {
      example: 'summary_with_details_v0',
      description:
        'The interface name and version of a distinct widget UI layout. A `template` is directly associated with a particular `metadata` schema.',
    }),
    metadata: t.Object(
      {
        title: t.String({
          example: 'Status',
          description: 'The text to show in the title of the widget. Max length of 200 characters.',
        }),
        fields: t.Array(t.Unknown(), {
          description:
            'A list of fields showing data from external resources (i.e., an array of WidgetField objects). A widget must contain at least 1 field and no more than 5 fields.\n\nValid object schemas: [WidgetField-DatetimeWithIcon](/reference/widgets#widgetfield-datetimewithicon), [WidgetField-Pill](/reference/widgets#widgetfield-pill), [WidgetField-TextWithIcon](/reference/widgets#widgetfield-textwithicon).',
        }),
        subtitle: t.Optional(
          t.String({
            example: 'Custom App Story · Open in Custom App',
            description:
              'The text to show under the title of the widget, next to "Open in {App Name}". If not provided, the `resource_name` from the app definition will be used as default.',
          }),
        ),
        subicon_url: t.Optional(
          t.String({
            example: 'https://example-icon.png',
            description:
              'The URL of the subicon next to the subtitle . If not provided, no icon will be shown.',
          }),
        ),
        footer: t.Object(
          {},
          {
            description:
              'Contains the information to display a footer on the widget.\n\nValid schemas: [WidgetFooter-Created](/reference/widgets#widgetfooter-created), [WidgetFooter-CustomText](/reference/widgets#widgetfooter-customtext), [WidgetFooter-Updated](/reference/widgets#widgetfooter-updated).',
          },
        ),
        num_comments: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description:
              'The number of comments to display on the lower right corner of the widget. If not provided, no comment count will be shown',
          }),
        ),
      },
      {
        description:
          'The metadata (i.e., underlying definition) of a widget. `metadata` must exist alongside a `template`, and its schema must be specific to the value of that `template`.',
      },
    ),
  },
  { description: 'An object containing information about the widget.' },
)
