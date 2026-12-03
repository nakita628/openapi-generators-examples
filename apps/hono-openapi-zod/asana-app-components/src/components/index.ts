import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const RootUIComponentRequestSchema = z
  .object({
    expires_at: z
      .string()
      .meta({
        description: 'The time (in ISO 8601 date format) when the request should expire.',
        examples: ['2019-04-15T01:01:46.055Z'],
      })
      .exactOptional(),
    user: z
      .string()
      .meta({ description: 'The user GID this hook is coming from.', examples: ['54321'] })
      .exactOptional(),
    workspace: z
      .string()
      .meta({ description: 'The workspace GID this hook is coming from.', examples: ['12345'] })
      .exactOptional(),
  })
  .meta({ description: 'The building block of all app component requests.' })
  .meta({ ref: 'RootUIComponentRequest' })

export type RootUIComponentRequest = z.infer<typeof RootUIComponentRequestSchema>

export const AttachResourceRequestSchema = z
  .intersection(
    RootUIComponentRequestSchema,
    z
      .object({
        task: z
          .string()
          .meta({ description: 'The task GID this hook is coming from.' })
          .exactOptional(),
        attachment: z
          .string()
          .meta({ description: 'The attachment ID of the URL attachment' })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'The user’s input in the lookup text input. This is often a resource URL or resource key, such as `"CP-1"` or `"https://abcde.atlassian.net/browse/CP-1"`',
          })
          .exactOptional(),
      })
      .meta({ description: 'The body of an attach request.' }),
  )
  .meta({ ref: 'AttachResourceRequest' })

export type AttachResourceRequest = z.infer<typeof AttachResourceRequestSchema>

export const AttachedResourceResponseSchema = z
  .object({
    resource_name: z
      .string()
      .meta({ description: 'The name of the attached resource', examples: ['Build the Thing'] }),
    resource_url: z
      .string()
      .meta({
        description: 'The URL of the attached resource',
        examples: ['https://example.atlassian.net/browse/CP-1'],
      }),
    error: z
      .string()
      .meta({
        description: 'The error that should be displayed to the user',
        examples: ['No resource matched that input'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The response to a successful lookup request.' })
  .meta({ ref: 'AttachedResourceResponse' })

export type AttachedResourceResponse = z.infer<typeof AttachedResourceResponseSchema>

export const BadRequestResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'The error to display.', examples: ['Illegal or malformed request.'] })
      .exactOptional(),
  })
  .meta({
    description:
      'An error response object indicating a bad request (i.e., a status code of `400`).',
  })
  .meta({ ref: 'BadRequestResponse' })

export type BadRequestResponse = z.infer<typeof BadRequestResponseSchema>

export const CheckboxOptionSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the option.', examples: ['opt-in'] }),
    label: z
      .string()
      .meta({ description: 'The label of the option. Limit 80 characters.', examples: ['Opt in'] }),
  })
  .meta({
    description: "An option for a checkbox field (i.e., an object in the field's `options` array).",
  })
  .meta({ ref: 'CheckboxOption' })

export type CheckboxOption = z.infer<typeof CheckboxOptionSchema>

export const DropdownOptionSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the option.', examples: ['red'] }),
    label: z
      .string()
      .meta({ description: 'The label of the option. Limit 80 characters.', examples: ['Red'] }),
    icon_url: z
      .string()
      .meta({
        description:
          '*Optional*. The URL for the icon beside the label. If not present, no icon will be displayed.',
        examples: ['https://example.com/red.png'],
      })
      .exactOptional(),
  })
  .meta({
    description: "An option for a dropdown field (i.e., an object in the field's `options` array).",
  })
  .meta({ ref: 'DropdownOption' })

export type DropdownOption = z.infer<typeof DropdownOptionSchema>

export const ForbiddenResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'The error to display.', examples: ['Access forbidden.'] })
      .exactOptional(),
  })
  .meta({
    description:
      'An error response object indicating a forbidden request (i.e., a status code of `403`).',
  })
  .meta({ ref: 'ForbiddenResponse' })

export type ForbiddenResponse = z.infer<typeof ForbiddenResponseSchema>

export const InternalServerErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'The error to display.', examples: ['Internal server error.'] })
      .exactOptional(),
  })
  .meta({
    description:
      'An error response object indicating a request that could not be found (i.e., a status code of `500`).',
  })
  .meta({ ref: 'InternalServerErrorResponse' })

export type InternalServerErrorResponse = z.infer<typeof InternalServerErrorResponseSchema>

export const FormFieldStaticTextSchema = z
  .object({
    type: z
      .literal('static_text')
      .meta({ description: 'The type of modal form field.', examples: ['static_text'] }),
    id: z
      .string()
      .meta({
        description:
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        examples: ['static_text_field_1'],
      }),
    name: z
      .string()
      .meta({
        description: 'The text (i.e., label) for the field. Limit 50 characters.',
        examples: ['Please enter the following details:'],
      }),
    style: z
      .enum(['default', 'header'])
      .meta({
        description:
          '*Optional*. The style of the field. If not provided, the default value will be `"default"`.',
        examples: ['default'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A modal form "field" that displays static text. Fields of this type do not collect user input.',
  })
  .meta({ ref: 'FormField-StaticText' })

export type FormFieldStaticText = z.infer<typeof FormFieldStaticTextSchema>

export const FormFieldSingleLineTextSchema = z
  .object({
    type: z
      .literal('single_line_text')
      .meta({ description: 'The type of modal form field.', examples: ['single_line_text'] }),
    id: z
      .string()
      .meta({
        description:
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        examples: ['single_line_text_field_1'],
      }),
    name: z
      .string()
      .meta({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Resource name'],
      })
      .exactOptional(),
    is_required: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    is_watched: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      })
      .exactOptional(),
    placeholder: z
      .string()
      .meta({
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
        examples: ['Enter the full title of the resource here'],
      })
      .exactOptional(),
    width: z
      .enum(['full', 'half'])
      .meta({
        description:
          '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
        examples: ['full'],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 200 characters.',
        examples: ['Annual Kick-Off Meeting'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A modal form field that accepts single-line text input.' })
  .meta({ ref: 'FormField-SingleLineText' })

export type FormFieldSingleLineText = z.infer<typeof FormFieldSingleLineTextSchema>

export const FormFieldMultiLineTextSchema = z
  .object({
    type: z
      .literal('multi_line_text')
      .meta({ description: 'The type of modal form field.', examples: ['multi_line_text'] }),
    id: z
      .string()
      .meta({
        description:
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        examples: ['multi_line_text_field_1'],
      }),
    name: z
      .string()
      .meta({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Resource name'],
      })
      .exactOptional(),
    is_required: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    is_watched: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      })
      .exactOptional(),
    placeholder: z
      .string()
      .meta({
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
        examples: ['Enter the full title of the resource here'],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 3000 characters.',
        examples: ['Annual Kick-Off Meeting'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A modal form field that accepts multi-line text input.' })
  .meta({ ref: 'FormField-MultiLineText' })

export type FormFieldMultiLineText = z.infer<typeof FormFieldMultiLineTextSchema>

export const FormFieldRichTextSchema = z
  .object({
    type: z
      .literal('rich_text')
      .meta({ description: 'The type of modal form field.', examples: ['rich_text'] }),
    id: z
      .string()
      .meta({
        description:
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        examples: ['rich_text_field_1'],
      }),
    name: z
      .string()
      .meta({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Resource name'],
      })
      .exactOptional(),
    is_required: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    is_watched: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      })
      .exactOptional(),
    placeholder: z
      .string()
      .meta({
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
        examples: ['Enter the full title of the resource here'],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 3000 characters.',
        examples: ['Annual Kick-Off Meeting'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A modal form field that accepts rich text input.' })
  .meta({ ref: 'FormField-RichText' })

export type FormFieldRichText = z.infer<typeof FormFieldRichTextSchema>

export const FormFieldDropdownSchema = z
  .object({
    type: z
      .literal('dropdown')
      .meta({ description: 'The type of modal form field.', examples: ['dropdown'] }),
    id: z
      .string()
      .meta({
        description:
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        examples: ['dropdown_field_1'],
      }),
    name: z
      .string()
      .meta({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Resource name'],
      })
      .exactOptional(),
    is_required: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    is_watched: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      })
      .exactOptional(),
    width: z
      .enum(['full', 'half'])
      .meta({
        description:
          '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
        examples: ['full'],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          '*Optional*. The value for the form field, which is the ID of the chosen DropdownOption object.',
        examples: ['dropdown_option_1'],
      })
      .exactOptional(),
    options: z
      .array(DropdownOptionSchema)
      .meta({ description: 'An array (minimum length: 1) of DropdownOption objects.' }),
  })
  .meta({
    description: 'A modal form field that accepts input via a dropdown list. Limit 50 options.',
  })
  .meta({ ref: 'FormField-Dropdown' })

export type FormFieldDropdown = z.infer<typeof FormFieldDropdownSchema>

export const RadioOptionSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the option.', examples: ['radio_option_1'] }),
    label: z
      .string()
      .meta({
        description: 'The label of the option. Limit 80 characters.',
        examples: ['Radio Option 1'],
      }),
    sub_label: z
      .string()
      .meta({
        description: '*Optional*. The label to display as subtext for the `label`.',
        examples: ['#0000FF'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An option for a radio button field (i.e., an object in the field's `options` array).",
  })
  .meta({ ref: 'RadioOption' })

export type RadioOption = z.infer<typeof RadioOptionSchema>

export const FormFieldRadioButtonSchema = z
  .object({
    type: z
      .literal('radio_button')
      .meta({ description: 'The type of modal form field.', examples: ['radio_button'] }),
    id: z
      .string()
      .meta({
        description:
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        examples: ['radio_button_field_1'],
      }),
    name: z
      .string()
      .meta({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Resource name'],
      })
      .exactOptional(),
    is_required: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    is_watched: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          '*Optional*. The value for the form field, which is the ID of the chosen RadioOption object.',
        examples: ['radio_option_1'],
      })
      .exactOptional(),
    options: z
      .array(RadioOptionSchema)
      .meta({ description: 'An array (minimum length: 1) of RadioOption objects.' }),
  })
  .meta({ description: 'A modal form field that accepts radio button input. Limit 5 options.' })
  .meta({ ref: 'FormField-RadioButton' })

export type FormFieldRadioButton = z.infer<typeof FormFieldRadioButtonSchema>

export const FormFieldCheckboxSchema = z
  .object({
    type: z
      .literal('checkbox')
      .meta({ description: 'The type of modal form field.', examples: ['checkbox'] }),
    id: z
      .string()
      .meta({
        description:
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        examples: ['checkbox_field_1'],
      }),
    name: z
      .string()
      .meta({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Resource name'],
      })
      .exactOptional(),
    is_required: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    is_watched: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      })
      .exactOptional(),
    value: z
      .array(z.string())
      .meta({
        description:
          '*Optional*. The values for the form field, which are the IDs of the chosen CheckboxOption objects.',
        examples: [['opt-in']],
      })
      .exactOptional(),
    options: z
      .array(CheckboxOptionSchema)
      .meta({ description: 'An array (minimum length: 1) of CheckboxOption objects.' }),
  })
  .meta({ description: 'A modal form field that accepts checkbox input. Limit 10 options.' })
  .meta({ ref: 'FormField-Checkbox' })

export type FormFieldCheckbox = z.infer<typeof FormFieldCheckboxSchema>

export const FormFieldDateSchema = z
  .object({
    type: z
      .literal('date')
      .meta({ description: 'The type of modal form field.', examples: ['date'] }),
    id: z
      .string()
      .meta({
        description:
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        examples: ['date_field_1'],
      }),
    name: z
      .string()
      .meta({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Date'],
      })
      .exactOptional(),
    is_required: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    is_watched: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      })
      .exactOptional(),
    placeholder: z
      .string()
      .meta({
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
        examples: ['2022-02-01'],
      })
      .exactOptional(),
    value: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The value of the field. This takes a date with format YYYY-MM-DD or ISO 8601 date string in UTC.',
        examples: ['2022-02-01'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A modal form field that accepts date input.' })
  .meta({ ref: 'FormField-Date' })

export type FormFieldDate = z.infer<typeof FormFieldDateSchema>

export const FormFieldDatetimeSchema = z
  .object({
    type: z
      .literal('datetime')
      .meta({ description: 'The type of modal form field.', examples: ['datetime'] }),
    id: z
      .string()
      .meta({
        description:
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        examples: ['datetime_field_1'],
      }),
    name: z
      .string()
      .meta({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Datetime'],
      })
      .exactOptional(),
    is_required: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    is_watched: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      })
      .exactOptional(),
    placeholder: z
      .string()
      .meta({
        description:
          'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
        examples: ['2022-02-01T14:48:00.000Z'],
      })
      .exactOptional(),
    value: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The value of the field. This value takes the form of an ISO 8601 date string in UTC.',
        examples: ['2022-02-01T14:48:00.000Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A modal form field that accepts datetime input.' })
  .meta({ ref: 'FormField-Datetime' })

export type FormFieldDatetime = z.infer<typeof FormFieldDatetimeSchema>

export const TypeaheadItemSchema = z
  .object({
    title: z
      .string()
      .meta({ description: 'The title of the typeahead item.', examples: ['OTP Team PF'] }),
    subtitle: z
      .string()
      .meta({ description: 'The subtitle of the typeahead item.', examples: ['OTP'] })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the typeahead item.', examples: ['OTP'] }),
    icon_url: z
      .string()
      .meta({
        description: 'The URL of the icon to display next to the title.',
        examples: ['https://example-icon.png'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An object describing a typeahead result.' })
  .meta({ ref: 'TypeaheadItem' })

export type TypeaheadItem = z.infer<typeof TypeaheadItemSchema>

export const FormFieldTypeaheadSchema = z
  .object({
    type: z
      .literal('typeahead')
      .meta({ description: 'The type of modal form field.', examples: ['typeahead'] }),
    id: z
      .string()
      .meta({
        description:
          'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
        examples: ['typeahead_field_1'],
      }),
    name: z
      .string()
      .meta({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
        examples: ['Statuses'],
      })
      .exactOptional(),
    is_required: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    is_watched: z
      .boolean()
      .meta({
        description:
          '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
        examples: [true],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
        examples: ['Please review and change your input'],
      })
      .exactOptional(),
    width: z
      .enum(['full', 'half'])
      .meta({
        description:
          '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
        examples: ['full'],
      })
      .exactOptional(),
    typeahead_url: z
      .string()
      .meta({
        description:
          'The URL that Asana uses to request typehead results from the application server.',
        examples: ['https://www.app-server.com/app/typeahead'],
      }),
    value: z
      .intersection(
        TypeaheadItemSchema,
        z
          .object({})
          .meta({
            description:
              '*Optional*. The value for the form field, which is the chosen [TypeaheadItem](/reference/lookups#typeaheaditem) object.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A modal form field that accepts typeahead input.' })
  .meta({ ref: 'FormField-Typeahead' })

export type FormFieldTypeahead = z.infer<typeof FormFieldTypeaheadSchema>

export const FormMetadataResponseSchema = z
  .object({
    template: z
      .literal('form_metadata_v0')
      .meta({
        description:
          'The interface name and version of a distinct form UI layout. A `template` is directly associated with a particular `metadata` schema.',
        examples: ['form_metadata_v0'],
      }),
    metadata: z
      .object({
        title: z
          .string()
          .meta({
            description:
              'The title of the form, which is displayed at the top of the creation form',
            examples: ['Create New Issue'],
          }),
        fields: z
          .array(z.any())
          .meta({
            description:
              'An array of form field objects that are rendered in the order they are in the array. Limit of 30 fields.\n\nValid object schemas: [FormField-Checkbox](/reference/modal-forms#formfield-checkbox), [FormField-Date](/reference/modal-forms#formfield-date), [FormField-Datetime](/reference/modal-forms#formfield-datetime), [FormField-Dropdown](/reference/modal-forms#formfield-dropdown), [FormField-MultiLineText](/reference/modal-forms#formfield-multilinetext), [FormField-RadioButton](/reference/modal-forms#formfield-radiobutton), [FormField-RichText](/reference/modal-forms#formfield-richtext), [FormField-SingleLineText](/reference/modal-forms#formfield-singlelinetext), [FormField-StaticText](/reference/modal-forms#formfield-statictext), [FormField-Typeahead](/reference/modal-forms#formfield-typeahead)',
          }),
        on_submit_callback: z
          .string()
          .meta({
            description:
              'The URL to `POST` the form to when the user clicks the submit button. If this is field is omitted then the submission button will be disabled. This is useful if the user must enter information in a watched field first, such as to show additional fields.',
            examples: ['https://www.example.com/on_submit'],
          })
          .exactOptional(),
        on_change_callback: z
          .string()
          .meta({
            description: 'The URL to `POST` the form to whenever watched field values are changed.',
            examples: ['https://www.example.com/on_change'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The metadata (i.e., underlying definition) of a form. `metadata` must exist alongside a `template`, and its schema must be specific to the value of that `template`.',
      }),
  })
  .meta({ description: 'Contains the metadata that describes how to display and manage a form.' })
  .meta({ ref: 'FormMetadataResponse' })

export type FormMetadataResponse = z.infer<typeof FormMetadataResponseSchema>

export const FormOnChangeFormSubmissionRequestSchema = z
  .object({
    values: z
      .object({})
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({
    description: 'Common properties between app component on change and on submit requests.',
  })
  .meta({ ref: 'FormOnChangeFormSubmissionRequest' })

export type FormOnChangeFormSubmissionRequest = z.infer<
  typeof FormOnChangeFormSubmissionRequestSchema
>

export const FormSubmissionRequestSchema = z
  .intersection(
    z.intersection(RootUIComponentRequestSchema, FormOnChangeFormSubmissionRequestSchema),
    z
      .object({
        task: z
          .string()
          .meta({ description: 'The task GID this hook is coming from.', examples: ['67890'] })
          .exactOptional(),
      })
      .meta({ description: 'The body of a form submission.' }),
  )
  .meta({ ref: 'FormSubmissionRequest' })

export type FormSubmissionRequest = z.infer<typeof FormSubmissionRequestSchema>

export const OnSubmitCallbackRequestSchema = z
  .intersection(
    FormSubmissionRequestSchema,
    z.object({
      attachment: z
        .string()
        .meta({
          description: 'The GID of the attachment created from the form submission.',
          examples: ['12345'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'OnSubmitCallbackRequest' })

export type OnSubmitCallbackRequest = z.infer<typeof OnSubmitCallbackRequestSchema>

export const ActionFormSubmissionRequestSchema = z
  .intersection(
    FormSubmissionRequestSchema,
    z
      .object({
        rule_name: z
          .string()
          .meta({ description: 'The name of the rule being created', examples: ['rule name'] })
          .exactOptional(),
        action: z
          .string()
          .meta({
            description: 'The ID of an existing rule action that is being edited',
            examples: ['12345'],
          })
          .exactOptional(),
        action_type: z
          .string()
          .meta({
            description: 'The ID of the configuration used to create the rule action.',
            examples: ['45678'],
          })
          .exactOptional(),
        project: z
          .string()
          .meta({ description: 'The project GID this hook is coming from.', examples: ['12345'] })
          .exactOptional(),
      })
      .meta({ description: 'The body of a form submission.' }),
  )
  .meta({ ref: 'ActionFormSubmissionRequest' })

export type ActionFormSubmissionRequest = z.infer<typeof ActionFormSubmissionRequestSchema>

export const WidgetFooterCreatedSchema = z
  .object({
    footer_type: z
      .literal('created')
      .meta({ description: 'The type of widget footer.', examples: ['created'] }),
    created_at: z
      .string()
      .meta({
        description: 'The time (in ISO 8601 date format) to show in the footer.',
        examples: ['2012-02-22T02:06:58.147Z'],
      }),
  })
  .meta({
    description: "A widget footer that displays the timestamp of the resource's creation time.",
  })
  .meta({ ref: 'WidgetFooter-Created' })

export type WidgetFooterCreated = z.infer<typeof WidgetFooterCreatedSchema>

export const WidgetFooterCustomTextSchema = z
  .object({
    footer_type: z
      .literal('custom_text')
      .meta({ description: 'The text to show in the footer.', examples: ['custom_text'] }),
    text: z
      .string()
      .meta({
        description: 'The text to show in the footer.',
        examples: ['This is a custom footer message'],
      }),
    icon_url: z
      .string()
      .meta({
        description:
          '*Optional*. The icon to show in the footer next to the text. If not provided, no icon will be shown.',
        examples: ['https://example-icon.png'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A widget footer that displays custom text and an optional icon.' })
  .meta({ ref: 'WidgetFooter-CustomText' })

export type WidgetFooterCustomText = z.infer<typeof WidgetFooterCustomTextSchema>

export const FormOnChangeBaseRequestSchema = z
  .intersection(
    z.intersection(RootUIComponentRequestSchema, FormOnChangeFormSubmissionRequestSchema),
    z
      .object({
        changed_field: z
          .string()
          .meta({
            description: 'The name of the changed FormField.',
            examples: ['checkbox_field_1'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The body of an onchange event.' }),
  )
  .meta({ ref: 'FormOnChangeBaseRequest' })

export type FormOnChangeBaseRequest = z.infer<typeof FormOnChangeBaseRequestSchema>

export const FormOnChangeRequestSchema = z
  .intersection(
    FormOnChangeBaseRequestSchema,
    z
      .object({
        task: z
          .string()
          .meta({ description: 'The task GID this hook is coming from.', examples: ['67890'] })
          .exactOptional(),
      })
      .meta({ description: 'The body of an onchange event.' }),
  )
  .meta({ ref: 'FormOnChangeRequest' })

export type FormOnChangeRequest = z.infer<typeof FormOnChangeRequestSchema>

export const ActionFormOnChangeRequestSchema = z
  .intersection(
    FormOnChangeBaseRequestSchema,
    z
      .object({
        action: z
          .string()
          .meta({
            description: 'The ID of an existing rule action that is being edited.',
            examples: ['12345'],
          })
          .exactOptional(),
        action_type: z
          .string()
          .meta({
            description: 'The ID of the configuration used to create the rule action.',
            examples: ['45678'],
          })
          .exactOptional(),
        project: z
          .string()
          .meta({ description: 'The project GID this hook is coming from.', examples: ['12345'] })
          .exactOptional(),
      })
      .meta({ description: 'The body of an action onchange event.' }),
  )
  .meta({ ref: 'ActionFormOnChangeRequest' })

export type ActionFormOnChangeRequest = z.infer<typeof ActionFormOnChangeRequestSchema>

export const NotFoundResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'The error to display.', examples: ['Not found.'] })
      .exactOptional(),
  })
  .meta({
    description:
      'An error response object indicating a request that could not be found (i.e., a status code of `404`).',
  })
  .meta({ ref: 'NotFoundResponse' })

export type NotFoundResponse = z.infer<typeof NotFoundResponseSchema>

export const RunActionRequestSchema = z
  .intersection(
    RootUIComponentRequestSchema,
    z
      .object({
        project: z
          .string()
          .meta({ description: 'The project GID this hook is coming from.', examples: ['12345'] })
          .exactOptional(),
        target_object: z
          .string()
          .meta({
            description:
              'The ID of the target object that the rule action is acting on. Currently, this value is always a task GID.',
          })
          .exactOptional(),
        action: z
          .string()
          .meta({ description: 'The action ID generated from rule creation.' })
          .exactOptional(),
        action_type: z
          .string()
          .meta({ description: 'The ID from the configuration used to create the rule action.' })
          .exactOptional(),
        idempotency_key: z
          .string()
          .meta({
            description:
              'A unique key associated with the "run action" request. App servers should use this key to implement idempotency.',
          }),
      })
      .meta({ description: 'The body of an action request.' }),
  )
  .meta({ ref: 'RunActionRequest' })

export type RunActionRequest = z.infer<typeof RunActionRequestSchema>

export const RanActionResponseSchema = z
  .object({
    error: z
      .string()
      .meta({
        description: 'The error that should be displayed to the user.',
        examples: ['That resource no longer exists'],
      })
      .exactOptional(),
    action_result: z
      .enum(['resources_created', 'ok'])
      .meta({
        description:
          'Specifies any additional information that the app wants to send to Asana on completion of the action. Can only be `resources_created` or `ok`.',
        examples: ['ok'],
      }),
    resources_created: z
      .array(AttachedResourceResponseSchema)
      .meta({
        description:
          'A field with the data corresponding to the action_result value. Each `action_result` has its own data field shape that Asana expects. `resources_created` expects the name and URL of the resources that the action created.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response to an action request.' })
  .meta({ ref: 'RanActionResponse' })

export type RanActionResponse = z.infer<typeof RanActionResponseSchema>

export const TypeaheadListRequestSchema = z
  .intersection(
    RootUIComponentRequestSchema,
    z
      .object({
        workspace: z
          .string()
          .meta({ description: 'The workspace GID this hook is coming from.', examples: ['12345'] })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description: "The user's input in the typeahead text input.",
            examples: ['Messages'],
          })
          .exactOptional(),
        task: z
          .string()
          .meta({
            description:
              '*Conditional*. The task GID this hook is coming from. `task` is only present in the [modal form](/docs/modal-form) (as there is a "context task"), but not in the [rule action](/docs/rule-action) (as rules are associated with a _project_).',
            examples: ['67890'],
          })
          .exactOptional(),
        user: z
          .string()
          .meta({ description: 'The user GID this hook is coming from.', examples: ['54321'] })
          .exactOptional(),
        expires_at: z
          .string()
          .meta({
            description: 'The time (in ISO 8601 format) when the request should expire.',
            examples: ['2019-04-15T01:01:46.055Z'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The body of a typeahead request.' }),
  )
  .meta({ ref: 'TypeaheadListRequest' })

export type TypeaheadListRequest = z.infer<typeof TypeaheadListRequestSchema>

export const TypeaheadListResponseSchema = z
  .object({
    header: z
      .string()
      .meta({
        description:
          '*Optional*. Header text to display above the list of typeahead results. If no `header` is passed in or the value is an empty string, only the typeahead results with be rendered.',
        examples: ['List of messages'],
      })
      .exactOptional(),
    items: z
      .array(TypeaheadItemSchema)
      .meta({
        description:
          'Array of [TypeaheadItem](/reference/lookups#typeaheaditem) objects that indicate typeahead results.',
      }),
  })
  .meta({ description: 'The response to a successful typeahead request.' })
  .meta({ ref: 'TypeaheadListResponse' })

export type TypeaheadListResponse = z.infer<typeof TypeaheadListResponseSchema>

export const UnauthorizedResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'The error to display.', examples: ['Authorization required.'] })
      .exactOptional(),
  })
  .meta({
    description:
      'An error response object indicating a unauthorized request (i.e., a status code of `401`).',
  })
  .meta({ ref: 'UnauthorizedResponse' })

export type UnauthorizedResponse = z.infer<typeof UnauthorizedResponseSchema>

export const WidgetFooterUpdatedSchema = z
  .object({
    footer_type: z
      .literal('updated')
      .meta({ description: 'The type of widget footer.', examples: ['updated'] }),
    last_updated_at: z
      .string()
      .meta({
        description: 'The time (in ISO 8601 date format) to show in the footer.',
        examples: ['2012-02-22T02:06:58.147Z'],
      }),
  })
  .meta({
    description: "A widget footer that displays the timestamp of the resource's last updated time.",
  })
  .meta({ ref: 'WidgetFooter-Updated' })

export type WidgetFooterUpdated = z.infer<typeof WidgetFooterUpdatedSchema>

export const WidgetFieldDatetimeWithIconSchema = z
  .object({
    type: z
      .literal('datetime_with_icon')
      .meta({ description: 'The type of widget field.', examples: ['datetime_with_icon'] }),
    name: z
      .string()
      .meta({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
        examples: ['Status'],
      }),
    datetime: z
      .string()
      .meta({
        description: 'The time (in ISO 8601 date format) to display next to the icon.',
        examples: ['2012-02-22T02:06:58.147Z'],
      })
      .exactOptional(),
    icon_url: z
      .string()
      .meta({
        description: '*Optional*. The URL of the icon to display next to the time.',
        examples: ['https://example-icon.png'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A widget field that displays a timestamp and an optional icon.' })
  .meta({ ref: 'WidgetField-DatetimeWithIcon' })

export type WidgetFieldDatetimeWithIcon = z.infer<typeof WidgetFieldDatetimeWithIconSchema>

export const WidgetFieldPillSchema = z
  .object({
    type: z.literal('pill').meta({ description: 'The type of widget field.', examples: ['pill'] }),
    name: z
      .string()
      .meta({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
        examples: ['Status'],
      }),
    text: z
      .string()
      .meta({
        description: 'The text to show in the field. Limit 40 characters.',
        examples: ['In Progress'],
      }),
    color: z
      .enum([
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
      ])
      .meta({ description: 'The color of the pill.', examples: ['cool-gray'] }),
  })
  .meta({ description: 'A widget field that displays custom text in a colored "pill" format.' })
  .meta({ ref: 'WidgetField-Pill' })

export type WidgetFieldPill = z.infer<typeof WidgetFieldPillSchema>

export const WidgetFieldTextWithIconSchema = z
  .object({
    type: z
      .literal('text_with_icon')
      .meta({ description: 'The type of widget field.', examples: ['text_with_icon'] }),
    name: z
      .string()
      .meta({
        description:
          'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
        examples: ['Status'],
      }),
    text: z
      .string()
      .meta({
        description: 'The text to show in the field. Limit 40 characters.',
        examples: ['In Progress'],
      }),
    icon_url: z
      .string()
      .meta({
        description: '*Optional*. The URL of the icon to display next to the text.',
        examples: ['https://example-icon.png'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A widget field that displays custom text with an optional icon.' })
  .meta({ ref: 'WidgetField-TextWithIcon' })

export type WidgetFieldTextWithIcon = z.infer<typeof WidgetFieldTextWithIconSchema>

export const WidgetMetadataResponseSchema = z
  .object({
    template: z
      .literal('summary_with_details_v0')
      .meta({
        description:
          'The interface name and version of a distinct widget UI layout. A `template` is directly associated with a particular `metadata` schema.',
        examples: ['summary_with_details_v0'],
      }),
    metadata: z
      .object({
        title: z
          .string()
          .meta({
            description:
              'The text to show in the title of the widget. Max length of 200 characters.',
            examples: ['Status'],
          }),
        fields: z
          .array(z.any())
          .meta({
            description:
              'A list of fields showing data from external resources (i.e., an array of WidgetField objects). A widget must contain at least 1 field and no more than 5 fields.\n\nValid object schemas: [WidgetField-DatetimeWithIcon](/reference/widgets#widgetfield-datetimewithicon), [WidgetField-Pill](/reference/widgets#widgetfield-pill), [WidgetField-TextWithIcon](/reference/widgets#widgetfield-textwithicon).',
          }),
        subtitle: z
          .string()
          .meta({
            description:
              'The text to show under the title of the widget, next to "Open in {App Name}". If not provided, the `resource_name` from the app definition will be used as default.',
            examples: ['Custom App Story · Open in Custom App'],
          })
          .exactOptional(),
        subicon_url: z
          .string()
          .meta({
            description:
              'The URL of the subicon next to the subtitle . If not provided, no icon will be shown.',
            examples: ['https://example-icon.png'],
          })
          .exactOptional(),
        footer: z
          .object({})
          .meta({
            description:
              'Contains the information to display a footer on the widget.\n\nValid schemas: [WidgetFooter-Created](/reference/widgets#widgetfooter-created), [WidgetFooter-CustomText](/reference/widgets#widgetfooter-customtext), [WidgetFooter-Updated](/reference/widgets#widgetfooter-updated).',
          }),
        num_comments: z
          .int()
          .meta({
            description:
              'The number of comments to display on the lower right corner of the widget. If not provided, no comment count will be shown',
            examples: [2],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The metadata (i.e., underlying definition) of a widget. `metadata` must exist alongside a `template`, and its schema must be specific to the value of that `template`.',
      }),
  })
  .meta({ description: 'An object containing information about the widget.' })
  .meta({ ref: 'WidgetMetadataResponse' })

export type WidgetMetadataResponse = z.infer<typeof WidgetMetadataResponseSchema>

export const ActionParamsSchema = resolver(z.string())
export const ActionTypeParamsSchema = resolver(z.string())
export const AttachmentParamsSchema = resolver(z.string())
export const ExpiresAtParamsSchema = resolver(z.string())
export const FragmentParamsSchema = resolver(z.string())
export const ProjectParamsSchema = resolver(z.string())
export const UserParamsSchema = resolver(z.string())
export const ResourceUrlParamsSchema = resolver(z.string())
export const TaskParamsSchema = resolver(z.string())
export const WorkspaceParamsSchema = resolver(z.string())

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
