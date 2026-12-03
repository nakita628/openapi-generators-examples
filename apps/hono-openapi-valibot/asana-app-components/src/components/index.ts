import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const RootUIComponentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expires_at: v.pipe(
          v.string(),
          v.description('The time (in ISO 8601 date format) when the request should expire.'),
          v.metadata({ examples: ['2019-04-15T01:01:46.055Z'] }),
        ),
        user: v.pipe(
          v.string(),
          v.description('The user GID this hook is coming from.'),
          v.metadata({ examples: ['54321'] }),
        ),
        workspace: v.pipe(
          v.string(),
          v.description('The workspace GID this hook is coming from.'),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
    ),
    v.description('The building block of all app component requests.'),
  ),
  v.metadata({ ref: 'RootUIComponentRequest' }),
)

export type RootUIComponentRequest = v.InferOutput<typeof RootUIComponentRequestSchema>

export const AttachResourceRequestSchema = v.pipe(
  v.intersect([
    RootUIComponentRequestSchema,
    v.pipe(
      v.partial(
        v.object({
          task: v.pipe(v.string(), v.description('The task GID this hook is coming from.')),
          attachment: v.pipe(v.string(), v.description('The attachment ID of the URL attachment')),
          query: v.pipe(
            v.string(),
            v.description(
              'The user’s input in the lookup text input. This is often a resource URL or resource key, such as `"CP-1"` or `"https://abcde.atlassian.net/browse/CP-1"`',
            ),
          ),
        }),
      ),
      v.description('The body of an attach request.'),
    ),
  ]),
  v.metadata({ ref: 'AttachResourceRequest' }),
)

export type AttachResourceRequest = v.InferOutput<typeof AttachResourceRequestSchema>

export const AttachedResourceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      resource_name: v.pipe(
        v.string(),
        v.description('The name of the attached resource'),
        v.metadata({ examples: ['Build the Thing'] }),
      ),
      resource_url: v.pipe(
        v.string(),
        v.description('The URL of the attached resource'),
        v.metadata({ examples: ['https://example.atlassian.net/browse/CP-1'] }),
      ),
      error: v.optional(
        v.pipe(
          v.string(),
          v.description('The error that should be displayed to the user'),
          v.metadata({ examples: ['No resource matched that input'] }),
        ),
      ),
    }),
    v.description('The response to a successful lookup request.'),
  ),
  v.metadata({ ref: 'AttachedResourceResponse' }),
)

export type AttachedResourceResponse = v.InferOutput<typeof AttachedResourceResponseSchema>

export const BadRequestResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('The error to display.'),
          v.metadata({ examples: ['Illegal or malformed request.'] }),
        ),
      }),
    ),
    v.description(
      'An error response object indicating a bad request (i.e., a status code of `400`).',
    ),
  ),
  v.metadata({ ref: 'BadRequestResponse' }),
)

export type BadRequestResponse = v.InferOutput<typeof BadRequestResponseSchema>

export const CheckboxOptionSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the option.'),
        v.metadata({ examples: ['opt-in'] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('The label of the option. Limit 80 characters.'),
        v.metadata({ examples: ['Opt in'] }),
      ),
    }),
    v.description(
      "An option for a checkbox field (i.e., an object in the field's `options` array).",
    ),
  ),
  v.metadata({ ref: 'CheckboxOption' }),
)

export type CheckboxOption = v.InferOutput<typeof CheckboxOptionSchema>

export const DropdownOptionSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the option.'),
        v.metadata({ examples: ['red'] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('The label of the option. Limit 80 characters.'),
        v.metadata({ examples: ['Red'] }),
      ),
      icon_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The URL for the icon beside the label. If not present, no icon will be displayed.',
          ),
          v.metadata({ examples: ['https://example.com/red.png'] }),
        ),
      ),
    }),
    v.description(
      "An option for a dropdown field (i.e., an object in the field's `options` array).",
    ),
  ),
  v.metadata({ ref: 'DropdownOption' }),
)

export type DropdownOption = v.InferOutput<typeof DropdownOptionSchema>

export const ForbiddenResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('The error to display.'),
          v.metadata({ examples: ['Access forbidden.'] }),
        ),
      }),
    ),
    v.description(
      'An error response object indicating a forbidden request (i.e., a status code of `403`).',
    ),
  ),
  v.metadata({ ref: 'ForbiddenResponse' }),
)

export type ForbiddenResponse = v.InferOutput<typeof ForbiddenResponseSchema>

export const InternalServerErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('The error to display.'),
          v.metadata({ examples: ['Internal server error.'] }),
        ),
      }),
    ),
    v.description(
      'An error response object indicating a request that could not be found (i.e., a status code of `500`).',
    ),
  ),
  v.metadata({ ref: 'InternalServerErrorResponse' }),
)

export type InternalServerErrorResponse = v.InferOutput<typeof InternalServerErrorResponseSchema>

export const FormFieldStaticTextSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('static_text'),
        v.description('The type of modal form field.'),
        v.metadata({ examples: ['static_text'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        ),
        v.metadata({ examples: ['static_text_field_1'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The text (i.e., label) for the field. Limit 50 characters.'),
        v.metadata({ examples: ['Please enter the following details:'] }),
      ),
      style: v.optional(
        v.pipe(
          v.picklist(['default', 'header']),
          v.description(
            '*Optional*. The style of the field. If not provided, the default value will be `"default"`.',
          ),
          v.metadata({ examples: ['default'] }),
        ),
      ),
    }),
    v.description(
      'A modal form "field" that displays static text. Fields of this type do not collect user input.',
    ),
  ),
  v.metadata({ ref: 'FormField-StaticText' }),
)

export type FormFieldStaticText = v.InferOutput<typeof FormFieldStaticTextSchema>

export const FormFieldSingleLineTextSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('single_line_text'),
        v.description('The type of modal form field.'),
        v.metadata({ examples: ['single_line_text'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        ),
        v.metadata({ examples: ['single_line_text_field_1'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
          ),
          v.metadata({ examples: ['Resource name'] }),
        ),
      ),
      is_required: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_watched: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      error: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
          ),
          v.metadata({ examples: ['Please review and change your input'] }),
        ),
      ),
      placeholder: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
          ),
          v.metadata({ examples: ['Enter the full title of the resource here'] }),
        ),
      ),
      width: v.optional(
        v.pipe(
          v.picklist(['full', 'half']),
          v.description(
            '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
          ),
          v.metadata({ examples: ['full'] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 200 characters.',
          ),
          v.metadata({ examples: ['Annual Kick-Off Meeting'] }),
        ),
      ),
    }),
    v.description('A modal form field that accepts single-line text input.'),
  ),
  v.metadata({ ref: 'FormField-SingleLineText' }),
)

export type FormFieldSingleLineText = v.InferOutput<typeof FormFieldSingleLineTextSchema>

export const FormFieldMultiLineTextSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('multi_line_text'),
        v.description('The type of modal form field.'),
        v.metadata({ examples: ['multi_line_text'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        ),
        v.metadata({ examples: ['multi_line_text_field_1'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
          ),
          v.metadata({ examples: ['Resource name'] }),
        ),
      ),
      is_required: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_watched: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      error: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
          ),
          v.metadata({ examples: ['Please review and change your input'] }),
        ),
      ),
      placeholder: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
          ),
          v.metadata({ examples: ['Enter the full title of the resource here'] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 3000 characters.',
          ),
          v.metadata({ examples: ['Annual Kick-Off Meeting'] }),
        ),
      ),
    }),
    v.description('A modal form field that accepts multi-line text input.'),
  ),
  v.metadata({ ref: 'FormField-MultiLineText' }),
)

export type FormFieldMultiLineText = v.InferOutput<typeof FormFieldMultiLineTextSchema>

export const FormFieldRichTextSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('rich_text'),
        v.description('The type of modal form field.'),
        v.metadata({ examples: ['rich_text'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        ),
        v.metadata({ examples: ['rich_text_field_1'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
          ),
          v.metadata({ examples: ['Resource name'] }),
        ),
      ),
      is_required: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_watched: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      error: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
          ),
          v.metadata({ examples: ['Please review and change your input'] }),
        ),
      ),
      placeholder: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
          ),
          v.metadata({ examples: ['Enter the full title of the resource here'] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 3000 characters.',
          ),
          v.metadata({ examples: ['Annual Kick-Off Meeting'] }),
        ),
      ),
    }),
    v.description('A modal form field that accepts rich text input.'),
  ),
  v.metadata({ ref: 'FormField-RichText' }),
)

export type FormFieldRichText = v.InferOutput<typeof FormFieldRichTextSchema>

export const FormFieldDropdownSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('dropdown'),
        v.description('The type of modal form field.'),
        v.metadata({ examples: ['dropdown'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        ),
        v.metadata({ examples: ['dropdown_field_1'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
          ),
          v.metadata({ examples: ['Resource name'] }),
        ),
      ),
      is_required: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_watched: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      error: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
          ),
          v.metadata({ examples: ['Please review and change your input'] }),
        ),
      ),
      width: v.optional(
        v.pipe(
          v.picklist(['full', 'half']),
          v.description(
            '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
          ),
          v.metadata({ examples: ['full'] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The value for the form field, which is the ID of the chosen DropdownOption object.',
          ),
          v.metadata({ examples: ['dropdown_option_1'] }),
        ),
      ),
      options: v.pipe(
        v.array(DropdownOptionSchema),
        v.description('An array (minimum length: 1) of DropdownOption objects.'),
      ),
    }),
    v.description('A modal form field that accepts input via a dropdown list. Limit 50 options.'),
  ),
  v.metadata({ ref: 'FormField-Dropdown' }),
)

export type FormFieldDropdown = v.InferOutput<typeof FormFieldDropdownSchema>

export const RadioOptionSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the option.'),
        v.metadata({ examples: ['radio_option_1'] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('The label of the option. Limit 80 characters.'),
        v.metadata({ examples: ['Radio Option 1'] }),
      ),
      sub_label: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. The label to display as subtext for the `label`.'),
          v.metadata({ examples: ['#0000FF'] }),
        ),
      ),
    }),
    v.description(
      "An option for a radio button field (i.e., an object in the field's `options` array).",
    ),
  ),
  v.metadata({ ref: 'RadioOption' }),
)

export type RadioOption = v.InferOutput<typeof RadioOptionSchema>

export const FormFieldRadioButtonSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('radio_button'),
        v.description('The type of modal form field.'),
        v.metadata({ examples: ['radio_button'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        ),
        v.metadata({ examples: ['radio_button_field_1'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
          ),
          v.metadata({ examples: ['Resource name'] }),
        ),
      ),
      is_required: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_watched: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      error: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
          ),
          v.metadata({ examples: ['Please review and change your input'] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The value for the form field, which is the ID of the chosen RadioOption object.',
          ),
          v.metadata({ examples: ['radio_option_1'] }),
        ),
      ),
      options: v.pipe(
        v.array(RadioOptionSchema),
        v.description('An array (minimum length: 1) of RadioOption objects.'),
      ),
    }),
    v.description('A modal form field that accepts radio button input. Limit 5 options.'),
  ),
  v.metadata({ ref: 'FormField-RadioButton' }),
)

export type FormFieldRadioButton = v.InferOutput<typeof FormFieldRadioButtonSchema>

export const FormFieldCheckboxSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('checkbox'),
        v.description('The type of modal form field.'),
        v.metadata({ examples: ['checkbox'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        ),
        v.metadata({ examples: ['checkbox_field_1'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
          ),
          v.metadata({ examples: ['Resource name'] }),
        ),
      ),
      is_required: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_watched: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      error: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
          ),
          v.metadata({ examples: ['Please review and change your input'] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            '*Optional*. The values for the form field, which are the IDs of the chosen CheckboxOption objects.',
          ),
          v.metadata({ examples: [['opt-in']] }),
        ),
      ),
      options: v.pipe(
        v.array(CheckboxOptionSchema),
        v.description('An array (minimum length: 1) of CheckboxOption objects.'),
      ),
    }),
    v.description('A modal form field that accepts checkbox input. Limit 10 options.'),
  ),
  v.metadata({ ref: 'FormField-Checkbox' }),
)

export type FormFieldCheckbox = v.InferOutput<typeof FormFieldCheckboxSchema>

export const FormFieldDateSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('date'),
        v.description('The type of modal form field.'),
        v.metadata({ examples: ['date'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        ),
        v.metadata({ examples: ['date_field_1'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
          ),
          v.metadata({ examples: ['Date'] }),
        ),
      ),
      is_required: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_watched: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      error: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
          ),
          v.metadata({ examples: ['Please review and change your input'] }),
        ),
      ),
      placeholder: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
          ),
          v.metadata({ examples: ['2022-02-01'] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            'The value of the field. This takes a date with format YYYY-MM-DD or ISO 8601 date string in UTC.',
          ),
          v.metadata({ examples: ['2022-02-01'] }),
        ),
      ),
    }),
    v.description('A modal form field that accepts date input.'),
  ),
  v.metadata({ ref: 'FormField-Date' }),
)

export type FormFieldDate = v.InferOutput<typeof FormFieldDateSchema>

export const FormFieldDatetimeSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('datetime'),
        v.description('The type of modal form field.'),
        v.metadata({ examples: ['datetime'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        ),
        v.metadata({ examples: ['datetime_field_1'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
          ),
          v.metadata({ examples: ['Datetime'] }),
        ),
      ),
      is_required: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_watched: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      error: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
          ),
          v.metadata({ examples: ['Please review and change your input'] }),
        ),
      ),
      placeholder: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
          ),
          v.metadata({ examples: ['2022-02-01T14:48:00.000Z'] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The value of the field. This value takes the form of an ISO 8601 date string in UTC.',
          ),
          v.metadata({ examples: ['2022-02-01T14:48:00.000Z'] }),
        ),
      ),
    }),
    v.description('A modal form field that accepts datetime input.'),
  ),
  v.metadata({ ref: 'FormField-Datetime' }),
)

export type FormFieldDatetime = v.InferOutput<typeof FormFieldDatetimeSchema>

export const TypeaheadItemSchema = v.pipe(
  v.pipe(
    v.object({
      title: v.pipe(
        v.string(),
        v.description('The title of the typeahead item.'),
        v.metadata({ examples: ['OTP Team PF'] }),
      ),
      subtitle: v.optional(
        v.pipe(
          v.string(),
          v.description('The subtitle of the typeahead item.'),
          v.metadata({ examples: ['OTP'] }),
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value of the typeahead item.'),
        v.metadata({ examples: ['OTP'] }),
      ),
      icon_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL of the icon to display next to the title.'),
          v.metadata({ examples: ['https://example-icon.png'] }),
        ),
      ),
    }),
    v.description('An object describing a typeahead result.'),
  ),
  v.metadata({ ref: 'TypeaheadItem' }),
)

export type TypeaheadItem = v.InferOutput<typeof TypeaheadItemSchema>

export const FormFieldTypeaheadSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('typeahead'),
        v.description('The type of modal form field.'),
        v.metadata({ examples: ['typeahead'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        ),
        v.metadata({ examples: ['typeahead_field_1'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
          ),
          v.metadata({ examples: ['Statuses'] }),
        ),
      ),
      is_required: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_watched: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      error: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
          ),
          v.metadata({ examples: ['Please review and change your input'] }),
        ),
      ),
      width: v.optional(
        v.pipe(
          v.picklist(['full', 'half']),
          v.description(
            '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
          ),
          v.metadata({ examples: ['full'] }),
        ),
      ),
      typeahead_url: v.pipe(
        v.string(),
        v.description(
          'The URL that Asana uses to request typehead results from the application server.',
        ),
        v.metadata({ examples: ['https://www.app-server.com/app/typeahead'] }),
      ),
      value: v.optional(
        v.intersect([
          TypeaheadItemSchema,
          v.pipe(
            v.object({}),
            v.description(
              '*Optional*. The value for the form field, which is the chosen [TypeaheadItem](/reference/lookups#typeaheaditem) object.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A modal form field that accepts typeahead input.'),
  ),
  v.metadata({ ref: 'FormField-Typeahead' }),
)

export type FormFieldTypeahead = v.InferOutput<typeof FormFieldTypeaheadSchema>

export const FormMetadataResponseSchema = v.pipe(
  v.pipe(
    v.object({
      template: v.pipe(
        v.literal('form_metadata_v0'),
        v.description(
          'The interface name and version of a distinct form UI layout. A `template` is directly associated with a particular `metadata` schema.',
        ),
        v.metadata({ examples: ['form_metadata_v0'] }),
      ),
      metadata: v.pipe(
        v.object({
          title: v.pipe(
            v.string(),
            v.description(
              'The title of the form, which is displayed at the top of the creation form',
            ),
            v.metadata({ examples: ['Create New Issue'] }),
          ),
          fields: v.pipe(
            v.array(v.any()),
            v.description(
              'An array of form field objects that are rendered in the order they are in the array. Limit of 30 fields.\n\nValid object schemas: [FormField-Checkbox](/reference/modal-forms#formfield-checkbox), [FormField-Date](/reference/modal-forms#formfield-date), [FormField-Datetime](/reference/modal-forms#formfield-datetime), [FormField-Dropdown](/reference/modal-forms#formfield-dropdown), [FormField-MultiLineText](/reference/modal-forms#formfield-multilinetext), [FormField-RadioButton](/reference/modal-forms#formfield-radiobutton), [FormField-RichText](/reference/modal-forms#formfield-richtext), [FormField-SingleLineText](/reference/modal-forms#formfield-singlelinetext), [FormField-StaticText](/reference/modal-forms#formfield-statictext), [FormField-Typeahead](/reference/modal-forms#formfield-typeahead)',
            ),
          ),
          on_submit_callback: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The URL to `POST` the form to when the user clicks the submit button. If this is field is omitted then the submission button will be disabled. This is useful if the user must enter information in a watched field first, such as to show additional fields.',
              ),
              v.metadata({ examples: ['https://www.example.com/on_submit'] }),
            ),
          ),
          on_change_callback: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The URL to `POST` the form to whenever watched field values are changed.',
              ),
              v.metadata({ examples: ['https://www.example.com/on_change'] }),
            ),
          ),
        }),
        v.description(
          'The metadata (i.e., underlying definition) of a form. `metadata` must exist alongside a `template`, and its schema must be specific to the value of that `template`.',
        ),
      ),
    }),
    v.description('Contains the metadata that describes how to display and manage a form.'),
  ),
  v.metadata({ ref: 'FormMetadataResponse' }),
)

export type FormMetadataResponse = v.InferOutput<typeof FormMetadataResponseSchema>

export const FormOnChangeFormSubmissionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        values: v.pipe(
          v.object({}),
          v.description(
            'An object that maps each FormField’s GID to its value.\nRefer to the `value` property on the FormField schema: [FormField-Checkbox](/reference/modal-forms#formfield-checkbox), [FormField-Date](/reference/modal-forms#formfield-date), [FormField-Datetime](/reference/modal-forms#formfield-datetime), [FormField-Dropdown](/reference/modal-forms#formfield-dropdown), [FormField-MultiLineText](/reference/modal-forms#formfield-multilinetext), [FormField-RadioButton](/reference/modal-forms#formfield-radiobutton), [FormField-RichText](/reference/modal-forms#formfield-richtext), [FormField-SingleLineText](/reference/modal-forms#formfield-singlelinetext), [FormField-StaticText](/reference/modal-forms#formfield-statictext), [FormField-Typeahead](/reference/modal-forms#formfield-typeahead)',
          ),
          v.metadata({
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
          }),
        ),
      }),
    ),
    v.description('Common properties between app component on change and on submit requests.'),
  ),
  v.metadata({ ref: 'FormOnChangeFormSubmissionRequest' }),
)

export type FormOnChangeFormSubmissionRequest = v.InferOutput<
  typeof FormOnChangeFormSubmissionRequestSchema
>

export const FormSubmissionRequestSchema = v.pipe(
  v.intersect([
    RootUIComponentRequestSchema,
    FormOnChangeFormSubmissionRequestSchema,
    v.pipe(
      v.partial(
        v.object({
          task: v.pipe(
            v.string(),
            v.description('The task GID this hook is coming from.'),
            v.metadata({ examples: ['67890'] }),
          ),
        }),
      ),
      v.description('The body of a form submission.'),
    ),
  ]),
  v.metadata({ ref: 'FormSubmissionRequest' }),
)

export type FormSubmissionRequest = v.InferOutput<typeof FormSubmissionRequestSchema>

export const OnSubmitCallbackRequestSchema = v.pipe(
  v.intersect([
    FormSubmissionRequestSchema,
    v.partial(
      v.object({
        attachment: v.pipe(
          v.string(),
          v.description('The GID of the attachment created from the form submission.'),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'OnSubmitCallbackRequest' }),
)

export type OnSubmitCallbackRequest = v.InferOutput<typeof OnSubmitCallbackRequestSchema>

export const ActionFormSubmissionRequestSchema = v.pipe(
  v.intersect([
    FormSubmissionRequestSchema,
    v.pipe(
      v.partial(
        v.object({
          rule_name: v.pipe(
            v.string(),
            v.description('The name of the rule being created'),
            v.metadata({ examples: ['rule name'] }),
          ),
          action: v.pipe(
            v.string(),
            v.description('The ID of an existing rule action that is being edited'),
            v.metadata({ examples: ['12345'] }),
          ),
          action_type: v.pipe(
            v.string(),
            v.description('The ID of the configuration used to create the rule action.'),
            v.metadata({ examples: ['45678'] }),
          ),
          project: v.pipe(
            v.string(),
            v.description('The project GID this hook is coming from.'),
            v.metadata({ examples: ['12345'] }),
          ),
        }),
      ),
      v.description('The body of a form submission.'),
    ),
  ]),
  v.metadata({ ref: 'ActionFormSubmissionRequest' }),
)

export type ActionFormSubmissionRequest = v.InferOutput<typeof ActionFormSubmissionRequestSchema>

export const WidgetFooterCreatedSchema = v.pipe(
  v.pipe(
    v.object({
      footer_type: v.pipe(
        v.literal('created'),
        v.description('The type of widget footer.'),
        v.metadata({ examples: ['created'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The time (in ISO 8601 date format) to show in the footer.'),
        v.metadata({ examples: ['2012-02-22T02:06:58.147Z'] }),
      ),
    }),
    v.description("A widget footer that displays the timestamp of the resource's creation time."),
  ),
  v.metadata({ ref: 'WidgetFooter-Created' }),
)

export type WidgetFooterCreated = v.InferOutput<typeof WidgetFooterCreatedSchema>

export const WidgetFooterCustomTextSchema = v.pipe(
  v.pipe(
    v.object({
      footer_type: v.pipe(
        v.literal('custom_text'),
        v.description('The text to show in the footer.'),
        v.metadata({ examples: ['custom_text'] }),
      ),
      text: v.pipe(
        v.string(),
        v.description('The text to show in the footer.'),
        v.metadata({ examples: ['This is a custom footer message'] }),
      ),
      icon_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The icon to show in the footer next to the text. If not provided, no icon will be shown.',
          ),
          v.metadata({ examples: ['https://example-icon.png'] }),
        ),
      ),
    }),
    v.description('A widget footer that displays custom text and an optional icon.'),
  ),
  v.metadata({ ref: 'WidgetFooter-CustomText' }),
)

export type WidgetFooterCustomText = v.InferOutput<typeof WidgetFooterCustomTextSchema>

export const FormOnChangeBaseRequestSchema = v.pipe(
  v.intersect([
    RootUIComponentRequestSchema,
    FormOnChangeFormSubmissionRequestSchema,
    v.pipe(
      v.partial(
        v.object({
          changed_field: v.pipe(
            v.string(),
            v.description('The name of the changed FormField.'),
            v.metadata({ examples: ['checkbox_field_1'] }),
          ),
        }),
      ),
      v.description('The body of an onchange event.'),
    ),
  ]),
  v.metadata({ ref: 'FormOnChangeBaseRequest' }),
)

export type FormOnChangeBaseRequest = v.InferOutput<typeof FormOnChangeBaseRequestSchema>

export const FormOnChangeRequestSchema = v.pipe(
  v.intersect([
    FormOnChangeBaseRequestSchema,
    v.pipe(
      v.partial(
        v.object({
          task: v.pipe(
            v.string(),
            v.description('The task GID this hook is coming from.'),
            v.metadata({ examples: ['67890'] }),
          ),
        }),
      ),
      v.description('The body of an onchange event.'),
    ),
  ]),
  v.metadata({ ref: 'FormOnChangeRequest' }),
)

export type FormOnChangeRequest = v.InferOutput<typeof FormOnChangeRequestSchema>

export const ActionFormOnChangeRequestSchema = v.pipe(
  v.intersect([
    FormOnChangeBaseRequestSchema,
    v.pipe(
      v.partial(
        v.object({
          action: v.pipe(
            v.string(),
            v.description('The ID of an existing rule action that is being edited.'),
            v.metadata({ examples: ['12345'] }),
          ),
          action_type: v.pipe(
            v.string(),
            v.description('The ID of the configuration used to create the rule action.'),
            v.metadata({ examples: ['45678'] }),
          ),
          project: v.pipe(
            v.string(),
            v.description('The project GID this hook is coming from.'),
            v.metadata({ examples: ['12345'] }),
          ),
        }),
      ),
      v.description('The body of an action onchange event.'),
    ),
  ]),
  v.metadata({ ref: 'ActionFormOnChangeRequest' }),
)

export type ActionFormOnChangeRequest = v.InferOutput<typeof ActionFormOnChangeRequestSchema>

export const NotFoundResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('The error to display.'),
          v.metadata({ examples: ['Not found.'] }),
        ),
      }),
    ),
    v.description(
      'An error response object indicating a request that could not be found (i.e., a status code of `404`).',
    ),
  ),
  v.metadata({ ref: 'NotFoundResponse' }),
)

export type NotFoundResponse = v.InferOutput<typeof NotFoundResponseSchema>

export const RunActionRequestSchema = v.pipe(
  v.intersect([
    RootUIComponentRequestSchema,
    v.pipe(
      v.object({
        project: v.optional(
          v.pipe(
            v.string(),
            v.description('The project GID this hook is coming from.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        target_object: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the target object that the rule action is acting on. Currently, this value is always a task GID.',
            ),
          ),
        ),
        action: v.optional(
          v.pipe(v.string(), v.description('The action ID generated from rule creation.')),
        ),
        action_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID from the configuration used to create the rule action.'),
          ),
        ),
        idempotency_key: v.pipe(
          v.string(),
          v.description(
            'A unique key associated with the "run action" request. App servers should use this key to implement idempotency.',
          ),
        ),
      }),
      v.description('The body of an action request.'),
    ),
  ]),
  v.metadata({ ref: 'RunActionRequest' }),
)

export type RunActionRequest = v.InferOutput<typeof RunActionRequestSchema>

export const RanActionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      error: v.optional(
        v.pipe(
          v.string(),
          v.description('The error that should be displayed to the user.'),
          v.metadata({ examples: ['That resource no longer exists'] }),
        ),
      ),
      action_result: v.pipe(
        v.picklist(['resources_created', 'ok']),
        v.description(
          'Specifies any additional information that the app wants to send to Asana on completion of the action. Can only be `resources_created` or `ok`.',
        ),
        v.metadata({ examples: ['ok'] }),
      ),
      resources_created: v.optional(
        v.pipe(
          v.array(AttachedResourceResponseSchema),
          v.description(
            'A field with the data corresponding to the action_result value. Each `action_result` has its own data field shape that Asana expects. `resources_created` expects the name and URL of the resources that the action created.',
          ),
        ),
      ),
    }),
    v.description('The response to an action request.'),
  ),
  v.metadata({ ref: 'RanActionResponse' }),
)

export type RanActionResponse = v.InferOutput<typeof RanActionResponseSchema>

export const TypeaheadListRequestSchema = v.pipe(
  v.intersect([
    RootUIComponentRequestSchema,
    v.pipe(
      v.partial(
        v.object({
          workspace: v.pipe(
            v.string(),
            v.description('The workspace GID this hook is coming from.'),
            v.metadata({ examples: ['12345'] }),
          ),
          query: v.pipe(
            v.string(),
            v.description("The user's input in the typeahead text input."),
            v.metadata({ examples: ['Messages'] }),
          ),
          task: v.pipe(
            v.string(),
            v.description(
              '*Conditional*. The task GID this hook is coming from. `task` is only present in the [modal form](/docs/modal-form) (as there is a "context task"), but not in the [rule action](/docs/rule-action) (as rules are associated with a _project_).',
            ),
            v.metadata({ examples: ['67890'] }),
          ),
          user: v.pipe(
            v.string(),
            v.description('The user GID this hook is coming from.'),
            v.metadata({ examples: ['54321'] }),
          ),
          expires_at: v.pipe(
            v.string(),
            v.description('The time (in ISO 8601 format) when the request should expire.'),
            v.metadata({ examples: ['2019-04-15T01:01:46.055Z'] }),
          ),
        }),
      ),
      v.description('The body of a typeahead request.'),
    ),
  ]),
  v.metadata({ ref: 'TypeaheadListRequest' }),
)

export type TypeaheadListRequest = v.InferOutput<typeof TypeaheadListRequestSchema>

export const TypeaheadListResponseSchema = v.pipe(
  v.pipe(
    v.object({
      header: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Header text to display above the list of typeahead results. If no `header` is passed in or the value is an empty string, only the typeahead results with be rendered.',
          ),
          v.metadata({ examples: ['List of messages'] }),
        ),
      ),
      items: v.pipe(
        v.array(TypeaheadItemSchema),
        v.description(
          'Array of [TypeaheadItem](/reference/lookups#typeaheaditem) objects that indicate typeahead results.',
        ),
      ),
    }),
    v.description('The response to a successful typeahead request.'),
  ),
  v.metadata({ ref: 'TypeaheadListResponse' }),
)

export type TypeaheadListResponse = v.InferOutput<typeof TypeaheadListResponseSchema>

export const UnauthorizedResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('The error to display.'),
          v.metadata({ examples: ['Authorization required.'] }),
        ),
      }),
    ),
    v.description(
      'An error response object indicating a unauthorized request (i.e., a status code of `401`).',
    ),
  ),
  v.metadata({ ref: 'UnauthorizedResponse' }),
)

export type UnauthorizedResponse = v.InferOutput<typeof UnauthorizedResponseSchema>

export const WidgetFooterUpdatedSchema = v.pipe(
  v.pipe(
    v.object({
      footer_type: v.pipe(
        v.literal('updated'),
        v.description('The type of widget footer.'),
        v.metadata({ examples: ['updated'] }),
      ),
      last_updated_at: v.pipe(
        v.string(),
        v.description('The time (in ISO 8601 date format) to show in the footer.'),
        v.metadata({ examples: ['2012-02-22T02:06:58.147Z'] }),
      ),
    }),
    v.description(
      "A widget footer that displays the timestamp of the resource's last updated time.",
    ),
  ),
  v.metadata({ ref: 'WidgetFooter-Updated' }),
)

export type WidgetFooterUpdated = v.InferOutput<typeof WidgetFooterUpdatedSchema>

export const WidgetFieldDatetimeWithIconSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('datetime_with_icon'),
        v.description('The type of widget field.'),
        v.metadata({ examples: ['datetime_with_icon'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
        ),
        v.metadata({ examples: ['Status'] }),
      ),
      datetime: v.optional(
        v.pipe(
          v.string(),
          v.description('The time (in ISO 8601 date format) to display next to the icon.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'] }),
        ),
      ),
      icon_url: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. The URL of the icon to display next to the time.'),
          v.metadata({ examples: ['https://example-icon.png'] }),
        ),
      ),
    }),
    v.description('A widget field that displays a timestamp and an optional icon.'),
  ),
  v.metadata({ ref: 'WidgetField-DatetimeWithIcon' }),
)

export type WidgetFieldDatetimeWithIcon = v.InferOutput<typeof WidgetFieldDatetimeWithIconSchema>

export const WidgetFieldPillSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('pill'),
        v.description('The type of widget field.'),
        v.metadata({ examples: ['pill'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
        ),
        v.metadata({ examples: ['Status'] }),
      ),
      text: v.pipe(
        v.string(),
        v.description('The text to show in the field. Limit 40 characters.'),
        v.metadata({ examples: ['In Progress'] }),
      ),
      color: v.pipe(
        v.picklist([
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
        ]),
        v.description('The color of the pill.'),
        v.metadata({ examples: ['cool-gray'] }),
      ),
    }),
    v.description('A widget field that displays custom text in a colored "pill" format.'),
  ),
  v.metadata({ ref: 'WidgetField-Pill' }),
)

export type WidgetFieldPill = v.InferOutput<typeof WidgetFieldPillSchema>

export const WidgetFieldTextWithIconSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('text_with_icon'),
        v.description('The type of widget field.'),
        v.metadata({ examples: ['text_with_icon'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
        ),
        v.metadata({ examples: ['Status'] }),
      ),
      text: v.pipe(
        v.string(),
        v.description('The text to show in the field. Limit 40 characters.'),
        v.metadata({ examples: ['In Progress'] }),
      ),
      icon_url: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. The URL of the icon to display next to the text.'),
          v.metadata({ examples: ['https://example-icon.png'] }),
        ),
      ),
    }),
    v.description('A widget field that displays custom text with an optional icon.'),
  ),
  v.metadata({ ref: 'WidgetField-TextWithIcon' }),
)

export type WidgetFieldTextWithIcon = v.InferOutput<typeof WidgetFieldTextWithIconSchema>

export const WidgetMetadataResponseSchema = v.pipe(
  v.pipe(
    v.object({
      template: v.pipe(
        v.literal('summary_with_details_v0'),
        v.description(
          'The interface name and version of a distinct widget UI layout. A `template` is directly associated with a particular `metadata` schema.',
        ),
        v.metadata({ examples: ['summary_with_details_v0'] }),
      ),
      metadata: v.pipe(
        v.object({
          title: v.pipe(
            v.string(),
            v.description(
              'The text to show in the title of the widget. Max length of 200 characters.',
            ),
            v.metadata({ examples: ['Status'] }),
          ),
          fields: v.pipe(
            v.array(v.any()),
            v.description(
              'A list of fields showing data from external resources (i.e., an array of WidgetField objects). A widget must contain at least 1 field and no more than 5 fields.\n\nValid object schemas: [WidgetField-DatetimeWithIcon](/reference/widgets#widgetfield-datetimewithicon), [WidgetField-Pill](/reference/widgets#widgetfield-pill), [WidgetField-TextWithIcon](/reference/widgets#widgetfield-textwithicon).',
            ),
          ),
          subtitle: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The text to show under the title of the widget, next to "Open in {App Name}". If not provided, the `resource_name` from the app definition will be used as default.',
              ),
              v.metadata({ examples: ['Custom App Story · Open in Custom App'] }),
            ),
          ),
          subicon_url: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The URL of the subicon next to the subtitle . If not provided, no icon will be shown.',
              ),
              v.metadata({ examples: ['https://example-icon.png'] }),
            ),
          ),
          footer: v.pipe(
            v.object({}),
            v.description(
              'Contains the information to display a footer on the widget.\n\nValid schemas: [WidgetFooter-Created](/reference/widgets#widgetfooter-created), [WidgetFooter-CustomText](/reference/widgets#widgetfooter-customtext), [WidgetFooter-Updated](/reference/widgets#widgetfooter-updated).',
            ),
          ),
          num_comments: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The number of comments to display on the lower right corner of the widget. If not provided, no comment count will be shown',
              ),
              v.metadata({ examples: [2] }),
            ),
          ),
        }),
        v.description(
          'The metadata (i.e., underlying definition) of a widget. `metadata` must exist alongside a `template`, and its schema must be specific to the value of that `template`.',
        ),
      ),
    }),
    v.description('An object containing information about the widget.'),
  ),
  v.metadata({ ref: 'WidgetMetadataResponse' }),
)

export type WidgetMetadataResponse = v.InferOutput<typeof WidgetMetadataResponseSchema>

export const ActionParamsSchema = resolver(v.string())
export const ActionTypeParamsSchema = resolver(v.string())
export const AttachmentParamsSchema = resolver(v.string())
export const ExpiresAtParamsSchema = resolver(v.string())
export const FragmentParamsSchema = resolver(v.string())
export const ProjectParamsSchema = resolver(v.string())
export const UserParamsSchema = resolver(v.string())
export const ResourceUrlParamsSchema = resolver(v.string())
export const TaskParamsSchema = resolver(v.string())
export const WorkspaceParamsSchema = resolver(v.string())

export const BadRequestResponse = {
  description: 'Bad request',
  content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(UnauthorizedResponseSchema) } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: resolver(ForbiddenResponseSchema) } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'application/json': { schema: resolver(NotFoundResponseSchema) } },
}
export const TooManyRequestsResponse = { description: 'Too Many Requests' }
export const GoneResponse = { description: 'Gone' }
export const InternalServerErrorResponse = {
  description: 'Server error',
  content: { 'application/json': { schema: resolver(InternalServerErrorResponseSchema) } },
}
export const ImATeapotResponse = { description: "I'm A Teapot" }
