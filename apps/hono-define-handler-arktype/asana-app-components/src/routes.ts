import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RootUIComponentRequestSchema = type({
  'expires_at?': type('string').describe(
    'The time (in ISO 8601 date format) when the request should expire.',
  ),
  'user?': type('string').describe('The user GID this hook is coming from.'),
  'workspace?': type('string').describe('The workspace GID this hook is coming from.'),
}).describe('The building block of all app component requests.')

export type RootUIComponentRequest = typeof RootUIComponentRequestSchema.infer

export const AttachResourceRequestSchema = type(RootUIComponentRequestSchema).and(
  type({
    'task?': type('string').describe('The task GID this hook is coming from.'),
    'attachment?': type('string').describe('The attachment ID of the URL attachment'),
    'query?': type('string').describe(
      'The user’s input in the lookup text input. This is often a resource URL or resource key, such as `"CP-1"` or `"https://abcde.atlassian.net/browse/CP-1"`',
    ),
  }).describe('The body of an attach request.'),
)

export type AttachResourceRequest = typeof AttachResourceRequestSchema.infer

export const AttachedResourceResponseSchema = type({
  resource_name: type('string').describe('The name of the attached resource'),
  resource_url: type('string').describe('The URL of the attached resource'),
  'error?': type('string').describe('The error that should be displayed to the user'),
}).describe('The response to a successful lookup request.')

export type AttachedResourceResponse = typeof AttachedResourceResponseSchema.infer

export const BadRequestResponseSchema = type({
  'error?': type('string').describe('The error to display.'),
}).describe('An error response object indicating a bad request (i.e., a status code of `400`).')

export type BadRequestResponse = typeof BadRequestResponseSchema.infer

export const CheckboxOptionSchema = type({
  id: type('string').describe('The ID of the option.'),
  label: type('string').describe('The label of the option. Limit 80 characters.'),
}).describe("An option for a checkbox field (i.e., an object in the field's `options` array).")

export type CheckboxOption = typeof CheckboxOptionSchema.infer

export const DropdownOptionSchema = type({
  id: type('string').describe('The ID of the option.'),
  label: type('string').describe('The label of the option. Limit 80 characters.'),
  'icon_url?': type('string').describe(
    '*Optional*. The URL for the icon beside the label. If not present, no icon will be displayed.',
  ),
}).describe("An option for a dropdown field (i.e., an object in the field's `options` array).")

export type DropdownOption = typeof DropdownOptionSchema.infer

export const ForbiddenResponseSchema = type({
  'error?': type('string').describe('The error to display.'),
}).describe(
  'An error response object indicating a forbidden request (i.e., a status code of `403`).',
)

export type ForbiddenResponse = typeof ForbiddenResponseSchema.infer

export const InternalServerErrorResponseSchema = type({
  'error?': type('string').describe('The error to display.'),
}).describe(
  'An error response object indicating a request that could not be found (i.e., a status code of `500`).',
)

export type InternalServerErrorResponse = typeof InternalServerErrorResponseSchema.infer

export const FormFieldStaticTextSchema = type({
  type: type("'static_text'").describe('The type of modal form field.'),
  id: type('string').describe(
    'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
  ),
  name: type('string').describe('The text (i.e., label) for the field. Limit 50 characters.'),
  'style?': type("'default' | 'header'").describe(
    '*Optional*. The style of the field. If not provided, the default value will be `"default"`.',
  ),
}).describe(
  'A modal form "field" that displays static text. Fields of this type do not collect user input.',
)

export type FormFieldStaticText = typeof FormFieldStaticTextSchema.infer

export const FormFieldSingleLineTextSchema = type({
  type: type("'single_line_text'").describe('The type of modal form field.'),
  id: type('string').describe(
    'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
  ),
  'name?': type('string').describe(
    'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
  ),
  'is_required?': type('boolean').describe(
    '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
  ),
  'is_watched?': type('boolean').describe(
    '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
  ),
  'error?': type('string').describe(
    '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
  ),
  'placeholder?': type('string').describe(
    'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
  ),
  'width?': type("'full' | 'half'").describe(
    '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
  ),
  'value?': type('string').describe(
    'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 200 characters.',
  ),
}).describe('A modal form field that accepts single-line text input.')

export type FormFieldSingleLineText = typeof FormFieldSingleLineTextSchema.infer

export const FormFieldMultiLineTextSchema = type({
  type: type("'multi_line_text'").describe('The type of modal form field.'),
  id: type('string').describe(
    'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
  ),
  'name?': type('string').describe(
    'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
  ),
  'is_required?': type('boolean').describe(
    '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
  ),
  'is_watched?': type('boolean').describe(
    '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
  ),
  'error?': type('string').describe(
    '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
  ),
  'placeholder?': type('string').describe(
    'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
  ),
  'value?': type('string').describe(
    'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 3000 characters.',
  ),
}).describe('A modal form field that accepts multi-line text input.')

export type FormFieldMultiLineText = typeof FormFieldMultiLineTextSchema.infer

export const FormFieldRichTextSchema = type({
  type: type("'rich_text'").describe('The type of modal form field.'),
  id: type('string').describe(
    'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
  ),
  'name?': type('string').describe(
    'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
  ),
  'is_required?': type('boolean').describe(
    '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
  ),
  'is_watched?': type('boolean').describe(
    '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
  ),
  'error?': type('string').describe(
    '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
  ),
  'placeholder?': type('string').describe(
    'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
  ),
  'value?': type('string').describe(
    'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 3000 characters.',
  ),
}).describe('A modal form field that accepts rich text input.')

export type FormFieldRichText = typeof FormFieldRichTextSchema.infer

export const FormFieldDropdownSchema = type({
  type: type("'dropdown'").describe('The type of modal form field.'),
  id: type('string').describe(
    'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
  ),
  'name?': type('string').describe(
    'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
  ),
  'is_required?': type('boolean').describe(
    '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
  ),
  'is_watched?': type('boolean').describe(
    '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
  ),
  'error?': type('string').describe(
    '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
  ),
  'width?': type("'full' | 'half'").describe(
    '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
  ),
  'value?': type('string').describe(
    '*Optional*. The value for the form field, which is the ID of the chosen DropdownOption object.',
  ),
  options: type(DropdownOptionSchema)
    .array()
    .describe('An array (minimum length: 1) of DropdownOption objects.'),
}).describe('A modal form field that accepts input via a dropdown list. Limit 50 options.')

export type FormFieldDropdown = typeof FormFieldDropdownSchema.infer

export const RadioOptionSchema = type({
  id: type('string').describe('The ID of the option.'),
  label: type('string').describe('The label of the option. Limit 80 characters.'),
  'sub_label?': type('string').describe(
    '*Optional*. The label to display as subtext for the `label`.',
  ),
}).describe("An option for a radio button field (i.e., an object in the field's `options` array).")

export type RadioOption = typeof RadioOptionSchema.infer

export const FormFieldRadioButtonSchema = type({
  type: type("'radio_button'").describe('The type of modal form field.'),
  id: type('string').describe(
    'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
  ),
  'name?': type('string').describe(
    'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
  ),
  'is_required?': type('boolean').describe(
    '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
  ),
  'is_watched?': type('boolean').describe(
    '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
  ),
  'error?': type('string').describe(
    '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
  ),
  'value?': type('string').describe(
    '*Optional*. The value for the form field, which is the ID of the chosen RadioOption object.',
  ),
  options: type(RadioOptionSchema)
    .array()
    .describe('An array (minimum length: 1) of RadioOption objects.'),
}).describe('A modal form field that accepts radio button input. Limit 5 options.')

export type FormFieldRadioButton = typeof FormFieldRadioButtonSchema.infer

export const FormFieldCheckboxSchema = type({
  type: type("'checkbox'").describe('The type of modal form field.'),
  id: type('string').describe(
    'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
  ),
  'name?': type('string').describe(
    'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
  ),
  'is_required?': type('boolean').describe(
    '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
  ),
  'is_watched?': type('boolean').describe(
    '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
  ),
  'error?': type('string').describe(
    '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
  ),
  'value?': type('string[]').describe(
    '*Optional*. The values for the form field, which are the IDs of the chosen CheckboxOption objects.',
  ),
  options: type(CheckboxOptionSchema)
    .array()
    .describe('An array (minimum length: 1) of CheckboxOption objects.'),
}).describe('A modal form field that accepts checkbox input. Limit 10 options.')

export type FormFieldCheckbox = typeof FormFieldCheckboxSchema.infer

export const FormFieldDateSchema = type({
  type: type("'date'").describe('The type of modal form field.'),
  id: type('string').describe(
    'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
  ),
  'name?': type('string').describe(
    'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
  ),
  'is_required?': type('boolean').describe(
    '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
  ),
  'is_watched?': type('boolean').describe(
    '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
  ),
  'error?': type('string').describe(
    '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
  ),
  'placeholder?': type('string').describe(
    'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
  ),
  'value?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The value of the field. This takes a date with format YYYY-MM-DD or ISO 8601 date string in UTC.',
    ),
}).describe('A modal form field that accepts date input.')

export type FormFieldDate = typeof FormFieldDateSchema.infer

export const FormFieldDatetimeSchema = type({
  type: type("'datetime'").describe('The type of modal form field.'),
  id: type('string').describe(
    'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
  ),
  'name?': type('string').describe(
    'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
  ),
  'is_required?': type('boolean').describe(
    '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
  ),
  'is_watched?': type('boolean').describe(
    '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
  ),
  'error?': type('string').describe(
    '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
  ),
  'placeholder?': type('string').describe(
    'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
  ),
  'value?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The value of the field. This value takes the form of an ISO 8601 date string in UTC.',
    ),
}).describe('A modal form field that accepts datetime input.')

export type FormFieldDatetime = typeof FormFieldDatetimeSchema.infer

export const TypeaheadItemSchema = type({
  title: type('string').describe('The title of the typeahead item.'),
  'subtitle?': type('string').describe('The subtitle of the typeahead item.'),
  value: type('string').describe('The value of the typeahead item.'),
  'icon_url?': type('string').describe('The URL of the icon to display next to the title.'),
}).describe('An object describing a typeahead result.')

export type TypeaheadItem = typeof TypeaheadItemSchema.infer

export const FormFieldTypeaheadSchema = type({
  type: type("'typeahead'").describe('The type of modal form field.'),
  id: type('string').describe(
    'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
  ),
  'name?': type('string').describe(
    'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
  ),
  'is_required?': type('boolean').describe(
    '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
  ),
  'is_watched?': type('boolean').describe(
    '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
  ),
  'error?': type('string').describe(
    '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
  ),
  'width?': type("'full' | 'half'").describe(
    '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
  ),
  typeahead_url: type('string').describe(
    'The URL that Asana uses to request typehead results from the application server.',
  ),
  'value?': type(TypeaheadItemSchema).and(
    type({}).describe(
      '*Optional*. The value for the form field, which is the chosen [TypeaheadItem](/reference/lookups#typeaheaditem) object.',
    ),
  ),
}).describe('A modal form field that accepts typeahead input.')

export type FormFieldTypeahead = typeof FormFieldTypeaheadSchema.infer

export const FormMetadataResponseSchema = type({
  template: type("'form_metadata_v0'").describe(
    'The interface name and version of a distinct form UI layout. A `template` is directly associated with a particular `metadata` schema.',
  ),
  metadata: type({
    title: type('string').describe(
      'The title of the form, which is displayed at the top of the creation form',
    ),
    fields: type('unknown[]').describe(
      'An array of form field objects that are rendered in the order they are in the array. Limit of 30 fields.\n\nValid object schemas: [FormField-Checkbox](/reference/modal-forms#formfield-checkbox), [FormField-Date](/reference/modal-forms#formfield-date), [FormField-Datetime](/reference/modal-forms#formfield-datetime), [FormField-Dropdown](/reference/modal-forms#formfield-dropdown), [FormField-MultiLineText](/reference/modal-forms#formfield-multilinetext), [FormField-RadioButton](/reference/modal-forms#formfield-radiobutton), [FormField-RichText](/reference/modal-forms#formfield-richtext), [FormField-SingleLineText](/reference/modal-forms#formfield-singlelinetext), [FormField-StaticText](/reference/modal-forms#formfield-statictext), [FormField-Typeahead](/reference/modal-forms#formfield-typeahead)',
    ),
    'on_submit_callback?': type('string').describe(
      'The URL to `POST` the form to when the user clicks the submit button. If this is field is omitted then the submission button will be disabled. This is useful if the user must enter information in a watched field first, such as to show additional fields.',
    ),
    'on_change_callback?': type('string').describe(
      'The URL to `POST` the form to whenever watched field values are changed.',
    ),
  }).describe(
    'The metadata (i.e., underlying definition) of a form. `metadata` must exist alongside a `template`, and its schema must be specific to the value of that `template`.',
  ),
}).describe('Contains the metadata that describes how to display and manage a form.')

export type FormMetadataResponse = typeof FormMetadataResponseSchema.infer

export const FormOnChangeFormSubmissionRequestSchema = type({
  'values?': type({}).describe(
    'An object that maps each FormField’s GID to its value.\nRefer to the `value` property on the FormField schema: [FormField-Checkbox](/reference/modal-forms#formfield-checkbox), [FormField-Date](/reference/modal-forms#formfield-date), [FormField-Datetime](/reference/modal-forms#formfield-datetime), [FormField-Dropdown](/reference/modal-forms#formfield-dropdown), [FormField-MultiLineText](/reference/modal-forms#formfield-multilinetext), [FormField-RadioButton](/reference/modal-forms#formfield-radiobutton), [FormField-RichText](/reference/modal-forms#formfield-richtext), [FormField-SingleLineText](/reference/modal-forms#formfield-singlelinetext), [FormField-StaticText](/reference/modal-forms#formfield-statictext), [FormField-Typeahead](/reference/modal-forms#formfield-typeahead)',
  ),
}).describe('Common properties between app component on change and on submit requests.')

export type FormOnChangeFormSubmissionRequest = typeof FormOnChangeFormSubmissionRequestSchema.infer

export const FormSubmissionRequestSchema = type(
  type(RootUIComponentRequestSchema).and(FormOnChangeFormSubmissionRequestSchema),
).and(
  type({ 'task?': type('string').describe('The task GID this hook is coming from.') }).describe(
    'The body of a form submission.',
  ),
)

export type FormSubmissionRequest = typeof FormSubmissionRequestSchema.infer

export const OnSubmitCallbackRequestSchema = type(FormSubmissionRequestSchema).and(
  type({
    'attachment?': type('string').describe(
      'The GID of the attachment created from the form submission.',
    ),
  }),
)

export type OnSubmitCallbackRequest = typeof OnSubmitCallbackRequestSchema.infer

export const ActionFormSubmissionRequestSchema = type(FormSubmissionRequestSchema).and(
  type({
    'rule_name?': type('string').describe('The name of the rule being created'),
    'action?': type('string').describe('The ID of an existing rule action that is being edited'),
    'action_type?': type('string').describe(
      'The ID of the configuration used to create the rule action.',
    ),
    'project?': type('string').describe('The project GID this hook is coming from.'),
  }).describe('The body of a form submission.'),
)

export type ActionFormSubmissionRequest = typeof ActionFormSubmissionRequestSchema.infer

export const WidgetFooterCreatedSchema = type({
  footer_type: type("'created'").describe('The type of widget footer.'),
  created_at: type('string').describe('The time (in ISO 8601 date format) to show in the footer.'),
}).describe("A widget footer that displays the timestamp of the resource's creation time.")

export type WidgetFooterCreated = typeof WidgetFooterCreatedSchema.infer

export const WidgetFooterCustomTextSchema = type({
  footer_type: type("'custom_text'").describe('The text to show in the footer.'),
  text: type('string').describe('The text to show in the footer.'),
  'icon_url?': type('string').describe(
    '*Optional*. The icon to show in the footer next to the text. If not provided, no icon will be shown.',
  ),
}).describe('A widget footer that displays custom text and an optional icon.')

export type WidgetFooterCustomText = typeof WidgetFooterCustomTextSchema.infer

export const FormOnChangeBaseRequestSchema = type(
  type(RootUIComponentRequestSchema).and(FormOnChangeFormSubmissionRequestSchema),
).and(
  type({
    'changed_field?': type('string').describe('The name of the changed FormField.'),
  }).describe('The body of an onchange event.'),
)

export type FormOnChangeBaseRequest = typeof FormOnChangeBaseRequestSchema.infer

export const FormOnChangeRequestSchema = type(FormOnChangeBaseRequestSchema).and(
  type({ 'task?': type('string').describe('The task GID this hook is coming from.') }).describe(
    'The body of an onchange event.',
  ),
)

export type FormOnChangeRequest = typeof FormOnChangeRequestSchema.infer

export const ActionFormOnChangeRequestSchema = type(FormOnChangeBaseRequestSchema).and(
  type({
    'action?': type('string').describe('The ID of an existing rule action that is being edited.'),
    'action_type?': type('string').describe(
      'The ID of the configuration used to create the rule action.',
    ),
    'project?': type('string').describe('The project GID this hook is coming from.'),
  }).describe('The body of an action onchange event.'),
)

export type ActionFormOnChangeRequest = typeof ActionFormOnChangeRequestSchema.infer

export const NotFoundResponseSchema = type({
  'error?': type('string').describe('The error to display.'),
}).describe(
  'An error response object indicating a request that could not be found (i.e., a status code of `404`).',
)

export type NotFoundResponse = typeof NotFoundResponseSchema.infer

export const RunActionRequestSchema = type(RootUIComponentRequestSchema).and(
  type({
    'project?': type('string').describe('The project GID this hook is coming from.'),
    'target_object?': type('string').describe(
      'The ID of the target object that the rule action is acting on. Currently, this value is always a task GID.',
    ),
    'action?': type('string').describe('The action ID generated from rule creation.'),
    'action_type?': type('string').describe(
      'The ID from the configuration used to create the rule action.',
    ),
    idempotency_key: type('string').describe(
      'A unique key associated with the "run action" request. App servers should use this key to implement idempotency.',
    ),
  }).describe('The body of an action request.'),
)

export type RunActionRequest = typeof RunActionRequestSchema.infer

export const RanActionResponseSchema = type({
  'error?': type('string').describe('The error that should be displayed to the user.'),
  action_result: type("'resources_created' | 'ok'").describe(
    'Specifies any additional information that the app wants to send to Asana on completion of the action. Can only be `resources_created` or `ok`.',
  ),
  'resources_created?': type(AttachedResourceResponseSchema)
    .array()
    .describe(
      'A field with the data corresponding to the action_result value. Each `action_result` has its own data field shape that Asana expects. `resources_created` expects the name and URL of the resources that the action created.',
    ),
}).describe('The response to an action request.')

export type RanActionResponse = typeof RanActionResponseSchema.infer

export const TypeaheadListRequestSchema = type(RootUIComponentRequestSchema).and(
  type({
    'workspace?': type('string').describe('The workspace GID this hook is coming from.'),
    'query?': type('string').describe("The user's input in the typeahead text input."),
    'task?': type('string').describe(
      '*Conditional*. The task GID this hook is coming from. `task` is only present in the [modal form](/docs/modal-form) (as there is a "context task"), but not in the [rule action](/docs/rule-action) (as rules are associated with a _project_).',
    ),
    'user?': type('string').describe('The user GID this hook is coming from.'),
    'expires_at?': type('string').describe(
      'The time (in ISO 8601 format) when the request should expire.',
    ),
  }).describe('The body of a typeahead request.'),
)

export type TypeaheadListRequest = typeof TypeaheadListRequestSchema.infer

export const TypeaheadListResponseSchema = type({
  'header?': type('string').describe(
    '*Optional*. Header text to display above the list of typeahead results. If no `header` is passed in or the value is an empty string, only the typeahead results with be rendered.',
  ),
  items: type(TypeaheadItemSchema)
    .array()
    .describe(
      'Array of [TypeaheadItem](/reference/lookups#typeaheaditem) objects that indicate typeahead results.',
    ),
}).describe('The response to a successful typeahead request.')

export type TypeaheadListResponse = typeof TypeaheadListResponseSchema.infer

export const UnauthorizedResponseSchema = type({
  'error?': type('string').describe('The error to display.'),
}).describe(
  'An error response object indicating a unauthorized request (i.e., a status code of `401`).',
)

export type UnauthorizedResponse = typeof UnauthorizedResponseSchema.infer

export const WidgetFooterUpdatedSchema = type({
  footer_type: type("'updated'").describe('The type of widget footer.'),
  last_updated_at: type('string').describe(
    'The time (in ISO 8601 date format) to show in the footer.',
  ),
}).describe("A widget footer that displays the timestamp of the resource's last updated time.")

export type WidgetFooterUpdated = typeof WidgetFooterUpdatedSchema.infer

export const WidgetFieldDatetimeWithIconSchema = type({
  type: type("'datetime_with_icon'").describe('The type of widget field.'),
  name: type('string').describe(
    'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
  ),
  'datetime?': type('string').describe(
    'The time (in ISO 8601 date format) to display next to the icon.',
  ),
  'icon_url?': type('string').describe(
    '*Optional*. The URL of the icon to display next to the time.',
  ),
}).describe('A widget field that displays a timestamp and an optional icon.')

export type WidgetFieldDatetimeWithIcon = typeof WidgetFieldDatetimeWithIconSchema.infer

export const WidgetFieldPillSchema = type({
  type: type("'pill'").describe('The type of widget field.'),
  name: type('string').describe(
    'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
  ),
  text: type('string').describe('The text to show in the field. Limit 40 characters.'),
  color: type(
    "'none' | 'red' | 'orange' | 'yellow-orange' | 'yellow' | 'yellow-green' | 'green' | 'blue-green' | 'aqua' | 'blue' | 'indigo' | 'purple' | 'magenta' | 'hot-pink' | 'pink' | 'cool-gray'",
  ).describe('The color of the pill.'),
}).describe('A widget field that displays custom text in a colored "pill" format.')

export type WidgetFieldPill = typeof WidgetFieldPillSchema.infer

export const WidgetFieldTextWithIconSchema = type({
  type: type("'text_with_icon'").describe('The type of widget field.'),
  name: type('string').describe(
    'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
  ),
  text: type('string').describe('The text to show in the field. Limit 40 characters.'),
  'icon_url?': type('string').describe(
    '*Optional*. The URL of the icon to display next to the text.',
  ),
}).describe('A widget field that displays custom text with an optional icon.')

export type WidgetFieldTextWithIcon = typeof WidgetFieldTextWithIconSchema.infer

export const WidgetMetadataResponseSchema = type({
  template: type("'summary_with_details_v0'").describe(
    'The interface name and version of a distinct widget UI layout. A `template` is directly associated with a particular `metadata` schema.',
  ),
  metadata: type({
    title: type('string').describe(
      'The text to show in the title of the widget. Max length of 200 characters.',
    ),
    fields: type('unknown[]').describe(
      'A list of fields showing data from external resources (i.e., an array of WidgetField objects). A widget must contain at least 1 field and no more than 5 fields.\n\nValid object schemas: [WidgetField-DatetimeWithIcon](/reference/widgets#widgetfield-datetimewithicon), [WidgetField-Pill](/reference/widgets#widgetfield-pill), [WidgetField-TextWithIcon](/reference/widgets#widgetfield-textwithicon).',
    ),
    'subtitle?': type('string').describe(
      'The text to show under the title of the widget, next to "Open in {App Name}". If not provided, the `resource_name` from the app definition will be used as default.',
    ),
    'subicon_url?': type('string').describe(
      'The URL of the subicon next to the subtitle . If not provided, no icon will be shown.',
    ),
    footer: type({}).describe(
      'Contains the information to display a footer on the widget.\n\nValid schemas: [WidgetFooter-Created](/reference/widgets#widgetfooter-created), [WidgetFooter-CustomText](/reference/widgets#widgetfooter-customtext), [WidgetFooter-Updated](/reference/widgets#widgetfooter-updated).',
    ),
    'num_comments?': type('number.integer').describe(
      'The number of comments to display on the lower right corner of the widget. If not provided, no comment count will be shown',
    ),
  }).describe(
    'The metadata (i.e., underlying definition) of a widget. `metadata` must exist alongside a `template`, and its schema must be specific to the value of that `template`.',
  ),
}).describe('An object containing information about the widget.')

export type WidgetMetadataResponse = typeof WidgetMetadataResponseSchema.infer

export const ActionParamsSchema = type('string')
export const ActionTypeParamsSchema = type('string')
export const AttachmentParamsSchema = type('string')
export const ExpiresAtParamsSchema = type('string')
export const FragmentParamsSchema = type('string')
export const ProjectParamsSchema = type('string')
export const UserParamsSchema = type('string')
export const ResourceUrlParamsSchema = type('string')
export const TaskParamsSchema = type('string')
export const WorkspaceParamsSchema = type('string')

export const BadRequestResponse = {
  description: 'Bad request',
  content: { 'application/json': { schema: BadRequestResponseSchema } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: UnauthorizedResponseSchema } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: ForbiddenResponseSchema } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'application/json': { schema: NotFoundResponseSchema } },
}
export const TooManyRequestsResponse = { description: 'Too Many Requests' }
export const GoneResponse = { description: 'Gone' }
export const InternalServerErrorResponse = {
  description: 'Server error',
  content: { 'application/json': { schema: InternalServerErrorResponseSchema } },
}
export const ImATeapotResponse = { description: "I'm A Teapot" }

export const getWidgetMetadataUrlPathPlaceholderHandler = defineHandler({
  query: {
    '~standard': type({
      resource_url: 'string',
      workspace: 'string',
      task: 'string',
      user: 'string',
      attachment: 'string',
      expires_at: 'string',
    })['~standard'],
  },
  response: { '~standard': WidgetMetadataResponseSchema['~standard'] },
})

export const postResourceAttachUrlPathPlaceholderHandler = defineHandler({
  json: { '~standard': AttachResourceRequestSchema['~standard'] },
  response: { '~standard': AttachedResourceResponseSchema['~standard'] },
})

export const getResourceTypeaheadUrlPathPlaceholderHandler = defineHandler({
  json: { '~standard': TypeaheadListRequestSchema['~standard'] },
  response: { '~standard': TypeaheadListResponseSchema['~standard'] },
})

export const getFormMetadataUrlPathPlaceholderHandler = defineHandler({
  query: {
    '~standard': type({
      workspace: 'string',
      task: 'string',
      user: 'string',
      expires_at: 'string',
    })['~standard'],
  },
  response: { '~standard': FormMetadataResponseSchema['~standard'] },
})

export const getModalFormTypeaheadUrlPathPlaceholderHandler = defineHandler({
  json: { '~standard': TypeaheadListRequestSchema['~standard'] },
  response: { '~standard': TypeaheadListResponseSchema['~standard'] },
})

export const getRuleActionTypeaheadUrlPathPlaceholderHandler = defineHandler({
  json: { '~standard': TypeaheadListRequestSchema['~standard'] },
  response: { '~standard': TypeaheadListResponseSchema['~standard'] },
})

export const postOnChangeCallbackPathPlaceholderHandler = defineHandler({
  json: { '~standard': FormOnChangeRequestSchema['~standard'] },
  response: { '~standard': FormMetadataResponseSchema['~standard'] },
})

export const postOnSubmitCallbackPathPlaceholderHandler = defineHandler({
  json: { '~standard': OnSubmitCallbackRequestSchema['~standard'] },
  response: { '~standard': AttachedResourceResponseSchema['~standard'] },
})

export const postRunActionUrlPathPlaceholderHandler = defineHandler({
  json: { '~standard': RunActionRequestSchema['~standard'] },
  response: { '~standard': RanActionResponseSchema['~standard'] },
})

export const getActionMetadataUrlPathPlaceholderHandler = defineHandler({
  query: {
    '~standard': type({
      'action?': 'string',
      action_type: 'string',
      project: 'string',
      workspace: 'string',
      user: 'string',
      expires_at: 'string',
    })['~standard'],
  },
  response: { '~standard': FormMetadataResponseSchema['~standard'] },
})

export const postActionOnChangeCallbackPathPlaceholderHandler = defineHandler({
  json: { '~standard': ActionFormOnChangeRequestSchema['~standard'] },
  response: { '~standard': FormMetadataResponseSchema['~standard'] },
})

export const postActionOnSubmitCallbackPathPlaceholderHandler = defineHandler({
  json: { '~standard': ActionFormSubmissionRequestSchema['~standard'] },
})
