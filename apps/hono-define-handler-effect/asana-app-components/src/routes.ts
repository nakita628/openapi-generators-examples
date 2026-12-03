import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const RootUIComponentRequestSchema = Schema.Struct({
  expires_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time (in ISO 8601 date format) when the request should expire.',
      jsonSchemaExamples: ['2019-04-15T01:01:46.055Z'],
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user GID this hook is coming from.',
      jsonSchemaExamples: ['54321'],
    }),
  ),
  workspace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The workspace GID this hook is coming from.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
}).annotate({ description: 'The building block of all app component requests.' })

export type RootUIComponentRequest = Schema.Schema.Type<typeof RootUIComponentRequestSchema>

export const AttachResourceRequestSchema = (() => {
  const M0 = RootUIComponentRequestSchema
  const M1 = Schema.Struct({
    task: Schema.optionalKey(
      Schema.String.annotate({ description: 'The task GID this hook is coming from.' }),
    ),
    attachment: Schema.optionalKey(
      Schema.String.annotate({ description: 'The attachment ID of the URL attachment' }),
    ),
    query: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The user’s input in the lookup text input. This is often a resource URL or resource key, such as `"CP-1"` or `"https://abcde.atlassian.net/browse/CP-1"`',
      }),
    ),
  }).annotate({ description: 'The body of an attach request.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AttachResourceRequest = Schema.Schema.Type<typeof AttachResourceRequestSchema>

export const AttachedResourceResponseSchema = Schema.Struct({
  resource_name: Schema.String.annotate({
    description: 'The name of the attached resource',
    jsonSchemaExamples: ['Build the Thing'],
  }),
  resource_url: Schema.String.annotate({
    description: 'The URL of the attached resource',
    jsonSchemaExamples: ['https://example.atlassian.net/browse/CP-1'],
  }),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error that should be displayed to the user',
      jsonSchemaExamples: ['No resource matched that input'],
    }),
  ),
}).annotate({ description: 'The response to a successful lookup request.' })

export type AttachedResourceResponse = Schema.Schema.Type<typeof AttachedResourceResponseSchema>

export const BadRequestResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error to display.',
      jsonSchemaExamples: ['Illegal or malformed request.'],
    }),
  ),
}).annotate({
  description: 'An error response object indicating a bad request (i.e., a status code of `400`).',
})

export type BadRequestResponse = Schema.Schema.Type<typeof BadRequestResponseSchema>

export const CheckboxOptionSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the option.',
    jsonSchemaExamples: ['opt-in'],
  }),
  label: Schema.String.annotate({
    description: 'The label of the option. Limit 80 characters.',
    jsonSchemaExamples: ['Opt in'],
  }),
}).annotate({
  description: "An option for a checkbox field (i.e., an object in the field's `options` array).",
})

export type CheckboxOption = Schema.Schema.Type<typeof CheckboxOptionSchema>

export const DropdownOptionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the option.', jsonSchemaExamples: ['red'] }),
  label: Schema.String.annotate({
    description: 'The label of the option. Limit 80 characters.',
    jsonSchemaExamples: ['Red'],
  }),
  icon_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The URL for the icon beside the label. If not present, no icon will be displayed.',
      jsonSchemaExamples: ['https://example.com/red.png'],
    }),
  ),
}).annotate({
  description: "An option for a dropdown field (i.e., an object in the field's `options` array).",
})

export type DropdownOption = Schema.Schema.Type<typeof DropdownOptionSchema>

export const ForbiddenResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error to display.',
      jsonSchemaExamples: ['Access forbidden.'],
    }),
  ),
}).annotate({
  description:
    'An error response object indicating a forbidden request (i.e., a status code of `403`).',
})

export type ForbiddenResponse = Schema.Schema.Type<typeof ForbiddenResponseSchema>

export const InternalServerErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error to display.',
      jsonSchemaExamples: ['Internal server error.'],
    }),
  ),
}).annotate({
  description:
    'An error response object indicating a request that could not be found (i.e., a status code of `500`).',
})

export type InternalServerErrorResponse = Schema.Schema.Type<
  typeof InternalServerErrorResponseSchema
>

export const FormFieldStaticTextSchema = Schema.Struct({
  type: Schema.Literal('static_text').annotate({
    description: 'The type of modal form field.',
    jsonSchemaExamples: ['static_text'],
  }),
  id: Schema.String.annotate({
    description:
      'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    jsonSchemaExamples: ['static_text_field_1'],
  }),
  name: Schema.String.annotate({
    description: 'The text (i.e., label) for the field. Limit 50 characters.',
    jsonSchemaExamples: ['Please enter the following details:'],
  }),
  style: Schema.optionalKey(
    Schema.Literals(['default', 'header']).annotate({
      description:
        '*Optional*. The style of the field. If not provided, the default value will be `"default"`.',
      jsonSchemaExamples: ['default'],
    }),
  ),
}).annotate({
  description:
    'A modal form "field" that displays static text. Fields of this type do not collect user input.',
})

export type FormFieldStaticText = Schema.Schema.Type<typeof FormFieldStaticTextSchema>

export const FormFieldSingleLineTextSchema = Schema.Struct({
  type: Schema.Literal('single_line_text').annotate({
    description: 'The type of modal form field.',
    jsonSchemaExamples: ['single_line_text'],
  }),
  id: Schema.String.annotate({
    description:
      'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    jsonSchemaExamples: ['single_line_text_field_1'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      jsonSchemaExamples: ['Resource name'],
    }),
  ),
  is_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_watched: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      jsonSchemaExamples: ['Please review and change your input'],
    }),
  ),
  placeholder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
      jsonSchemaExamples: ['Enter the full title of the resource here'],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Literals(['full', 'half']).annotate({
      description:
        '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
      jsonSchemaExamples: ['full'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 200 characters.',
      jsonSchemaExamples: ['Annual Kick-Off Meeting'],
    }),
  ),
}).annotate({ description: 'A modal form field that accepts single-line text input.' })

export type FormFieldSingleLineText = Schema.Schema.Type<typeof FormFieldSingleLineTextSchema>

export const FormFieldMultiLineTextSchema = Schema.Struct({
  type: Schema.Literal('multi_line_text').annotate({
    description: 'The type of modal form field.',
    jsonSchemaExamples: ['multi_line_text'],
  }),
  id: Schema.String.annotate({
    description:
      'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    jsonSchemaExamples: ['multi_line_text_field_1'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      jsonSchemaExamples: ['Resource name'],
    }),
  ),
  is_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_watched: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      jsonSchemaExamples: ['Please review and change your input'],
    }),
  ),
  placeholder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
      jsonSchemaExamples: ['Enter the full title of the resource here'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 3000 characters.',
      jsonSchemaExamples: ['Annual Kick-Off Meeting'],
    }),
  ),
}).annotate({ description: 'A modal form field that accepts multi-line text input.' })

export type FormFieldMultiLineText = Schema.Schema.Type<typeof FormFieldMultiLineTextSchema>

export const FormFieldRichTextSchema = Schema.Struct({
  type: Schema.Literal('rich_text').annotate({
    description: 'The type of modal form field.',
    jsonSchemaExamples: ['rich_text'],
  }),
  id: Schema.String.annotate({
    description:
      'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    jsonSchemaExamples: ['rich_text_field_1'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      jsonSchemaExamples: ['Resource name'],
    }),
  ),
  is_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_watched: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      jsonSchemaExamples: ['Please review and change your input'],
    }),
  ),
  placeholder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
      jsonSchemaExamples: ['Enter the full title of the resource here'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the field. If not provided, the field will be empty and the form cannot be submitted if it is required. Limit 3000 characters.',
      jsonSchemaExamples: ['Annual Kick-Off Meeting'],
    }),
  ),
}).annotate({ description: 'A modal form field that accepts rich text input.' })

export type FormFieldRichText = Schema.Schema.Type<typeof FormFieldRichTextSchema>

export const FormFieldDropdownSchema = Schema.Struct({
  type: Schema.Literal('dropdown').annotate({
    description: 'The type of modal form field.',
    jsonSchemaExamples: ['dropdown'],
  }),
  id: Schema.String.annotate({
    description:
      'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    jsonSchemaExamples: ['dropdown_field_1'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      jsonSchemaExamples: ['Resource name'],
    }),
  ),
  is_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_watched: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      jsonSchemaExamples: ['Please review and change your input'],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Literals(['full', 'half']).annotate({
      description:
        '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
      jsonSchemaExamples: ['full'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The value for the form field, which is the ID of the chosen DropdownOption object.',
      jsonSchemaExamples: ['dropdown_option_1'],
    }),
  ),
  options: Schema.Array(DropdownOptionSchema).annotate({
    description: 'An array (minimum length: 1) of DropdownOption objects.',
  }),
}).annotate({
  description: 'A modal form field that accepts input via a dropdown list. Limit 50 options.',
})

export type FormFieldDropdown = Schema.Schema.Type<typeof FormFieldDropdownSchema>

export const RadioOptionSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the option.',
    jsonSchemaExamples: ['radio_option_1'],
  }),
  label: Schema.String.annotate({
    description: 'The label of the option. Limit 80 characters.',
    jsonSchemaExamples: ['Radio Option 1'],
  }),
  sub_label: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. The label to display as subtext for the `label`.',
      jsonSchemaExamples: ['#0000FF'],
    }),
  ),
}).annotate({
  description:
    "An option for a radio button field (i.e., an object in the field's `options` array).",
})

export type RadioOption = Schema.Schema.Type<typeof RadioOptionSchema>

export const FormFieldRadioButtonSchema = Schema.Struct({
  type: Schema.Literal('radio_button').annotate({
    description: 'The type of modal form field.',
    jsonSchemaExamples: ['radio_button'],
  }),
  id: Schema.String.annotate({
    description:
      'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    jsonSchemaExamples: ['radio_button_field_1'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      jsonSchemaExamples: ['Resource name'],
    }),
  ),
  is_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_watched: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      jsonSchemaExamples: ['Please review and change your input'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The value for the form field, which is the ID of the chosen RadioOption object.',
      jsonSchemaExamples: ['radio_option_1'],
    }),
  ),
  options: Schema.Array(RadioOptionSchema).annotate({
    description: 'An array (minimum length: 1) of RadioOption objects.',
  }),
}).annotate({ description: 'A modal form field that accepts radio button input. Limit 5 options.' })

export type FormFieldRadioButton = Schema.Schema.Type<typeof FormFieldRadioButtonSchema>

export const FormFieldCheckboxSchema = Schema.Struct({
  type: Schema.Literal('checkbox').annotate({
    description: 'The type of modal form field.',
    jsonSchemaExamples: ['checkbox'],
  }),
  id: Schema.String.annotate({
    description:
      'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    jsonSchemaExamples: ['checkbox_field_1'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      jsonSchemaExamples: ['Resource name'],
    }),
  ),
  is_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_watched: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      jsonSchemaExamples: ['Please review and change your input'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '*Optional*. The values for the form field, which are the IDs of the chosen CheckboxOption objects.',
      jsonSchemaExamples: [['opt-in']],
    }),
  ),
  options: Schema.Array(CheckboxOptionSchema).annotate({
    description: 'An array (minimum length: 1) of CheckboxOption objects.',
  }),
}).annotate({ description: 'A modal form field that accepts checkbox input. Limit 10 options.' })

export type FormFieldCheckbox = Schema.Schema.Type<typeof FormFieldCheckboxSchema>

export const FormFieldDateSchema = Schema.Struct({
  type: Schema.Literal('date').annotate({
    description: 'The type of modal form field.',
    jsonSchemaExamples: ['date'],
  }),
  id: Schema.String.annotate({
    description:
      'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    jsonSchemaExamples: ['date_field_1'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      jsonSchemaExamples: ['Date'],
    }),
  ),
  is_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_watched: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      jsonSchemaExamples: ['Please review and change your input'],
    }),
  ),
  placeholder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
      jsonSchemaExamples: ['2022-02-01'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The value of the field. This takes a date with format YYYY-MM-DD or ISO 8601 date string in UTC.',
      jsonSchemaExamples: ['2022-02-01'],
    }),
  ),
}).annotate({ description: 'A modal form field that accepts date input.' })

export type FormFieldDate = Schema.Schema.Type<typeof FormFieldDateSchema>

export const FormFieldDatetimeSchema = Schema.Struct({
  type: Schema.Literal('datetime').annotate({
    description: 'The type of modal form field.',
    jsonSchemaExamples: ['datetime'],
  }),
  id: Schema.String.annotate({
    description:
      'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    jsonSchemaExamples: ['datetime_field_1'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      jsonSchemaExamples: ['Datetime'],
    }),
  ),
  is_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_watched: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      jsonSchemaExamples: ['Please review and change your input'],
    }),
  ),
  placeholder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The placeholder for the input, which is shown if the field has no value. If not provided, there will be no placeholder.',
      jsonSchemaExamples: ['2022-02-01T14:48:00.000Z'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The value of the field. This value takes the form of an ISO 8601 date string in UTC.',
      jsonSchemaExamples: ['2022-02-01T14:48:00.000Z'],
    }),
  ),
}).annotate({ description: 'A modal form field that accepts datetime input.' })

export type FormFieldDatetime = Schema.Schema.Type<typeof FormFieldDatetimeSchema>

export const TypeaheadItemSchema = Schema.Struct({
  title: Schema.String.annotate({
    description: 'The title of the typeahead item.',
    jsonSchemaExamples: ['OTP Team PF'],
  }),
  subtitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subtitle of the typeahead item.',
      jsonSchemaExamples: ['OTP'],
    }),
  ),
  value: Schema.String.annotate({
    description: 'The value of the typeahead item.',
    jsonSchemaExamples: ['OTP'],
  }),
  icon_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the icon to display next to the title.',
      jsonSchemaExamples: ['https://example-icon.png'],
    }),
  ),
}).annotate({ description: 'An object describing a typeahead result.' })

export type TypeaheadItem = Schema.Schema.Type<typeof TypeaheadItemSchema>

export const FormFieldTypeaheadSchema = Schema.Struct({
  type: Schema.Literal('typeahead').annotate({
    description: 'The type of modal form field.',
    jsonSchemaExamples: ['typeahead'],
  }),
  id: Schema.String.annotate({
    description:
      'The ID of the field, which is used to reference the field. These should be unique across the entire form.',
    jsonSchemaExamples: ['typeahead_field_1'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text (i.e., label) to show in the title of the field. Limit 50 characters.',
      jsonSchemaExamples: ['Statuses'],
    }),
  ),
  is_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field is required to submit the form. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_watched: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Indicates whether the field should be watched. Fields that are watched send requests to the `on_change` URL specified in the form metadata to get updated form information. If this property is not specified, the value is assumed `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The developer-specified error message displayed to the user if there is an error with the chosen value.',
      jsonSchemaExamples: ['Please review and change your input'],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Literals(['full', 'half']).annotate({
      description:
        '*Optional*. The width of the form field. If not provided, the default value will be `"full"`.',
      jsonSchemaExamples: ['full'],
    }),
  ),
  typeahead_url: Schema.String.annotate({
    description: 'The URL that Asana uses to request typehead results from the application server.',
    jsonSchemaExamples: ['https://www.app-server.com/app/typeahead'],
  }),
  value: Schema.optionalKey(
    (() => {
      const M0 = TypeaheadItemSchema
      const M1 = Schema.Struct({}).annotate({
        description:
          '*Optional*. The value for the form field, which is the chosen [TypeaheadItem](/reference/lookups#typeaheaditem) object.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'A modal form field that accepts typeahead input.' })

export type FormFieldTypeahead = Schema.Schema.Type<typeof FormFieldTypeaheadSchema>

export const FormMetadataResponseSchema = Schema.Struct({
  template: Schema.Literal('form_metadata_v0').annotate({
    description:
      'The interface name and version of a distinct form UI layout. A `template` is directly associated with a particular `metadata` schema.',
    jsonSchemaExamples: ['form_metadata_v0'],
  }),
  metadata: Schema.Struct({
    title: Schema.String.annotate({
      description: 'The title of the form, which is displayed at the top of the creation form',
      jsonSchemaExamples: ['Create New Issue'],
    }),
    fields: Schema.Array(Schema.Unknown).annotate({
      description:
        'An array of form field objects that are rendered in the order they are in the array. Limit of 30 fields.\n\nValid object schemas: [FormField-Checkbox](/reference/modal-forms#formfield-checkbox), [FormField-Date](/reference/modal-forms#formfield-date), [FormField-Datetime](/reference/modal-forms#formfield-datetime), [FormField-Dropdown](/reference/modal-forms#formfield-dropdown), [FormField-MultiLineText](/reference/modal-forms#formfield-multilinetext), [FormField-RadioButton](/reference/modal-forms#formfield-radiobutton), [FormField-RichText](/reference/modal-forms#formfield-richtext), [FormField-SingleLineText](/reference/modal-forms#formfield-singlelinetext), [FormField-StaticText](/reference/modal-forms#formfield-statictext), [FormField-Typeahead](/reference/modal-forms#formfield-typeahead)',
    }),
    on_submit_callback: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL to `POST` the form to when the user clicks the submit button. If this is field is omitted then the submission button will be disabled. This is useful if the user must enter information in a watched field first, such as to show additional fields.',
        jsonSchemaExamples: ['https://www.example.com/on_submit'],
      }),
    ),
    on_change_callback: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL to `POST` the form to whenever watched field values are changed.',
        jsonSchemaExamples: ['https://www.example.com/on_change'],
      }),
    ),
  }).annotate({
    description:
      'The metadata (i.e., underlying definition) of a form. `metadata` must exist alongside a `template`, and its schema must be specific to the value of that `template`.',
  }),
}).annotate({
  description: 'Contains the metadata that describes how to display and manage a form.',
})

export type FormMetadataResponse = Schema.Schema.Type<typeof FormMetadataResponseSchema>

export const FormOnChangeFormSubmissionRequestSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'An object that maps each FormField’s GID to its value.\nRefer to the `value` property on the FormField schema: [FormField-Checkbox](/reference/modal-forms#formfield-checkbox), [FormField-Date](/reference/modal-forms#formfield-date), [FormField-Datetime](/reference/modal-forms#formfield-datetime), [FormField-Dropdown](/reference/modal-forms#formfield-dropdown), [FormField-MultiLineText](/reference/modal-forms#formfield-multilinetext), [FormField-RadioButton](/reference/modal-forms#formfield-radiobutton), [FormField-RichText](/reference/modal-forms#formfield-richtext), [FormField-SingleLineText](/reference/modal-forms#formfield-singlelinetext), [FormField-StaticText](/reference/modal-forms#formfield-statictext), [FormField-Typeahead](/reference/modal-forms#formfield-typeahead)',
      jsonSchemaExamples: [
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
}).annotate({
  description: 'Common properties between app component on change and on submit requests.',
})

export type FormOnChangeFormSubmissionRequest = Schema.Schema.Type<
  typeof FormOnChangeFormSubmissionRequestSchema
>

export const FormSubmissionRequestSchema = (() => {
  const M0 = RootUIComponentRequestSchema
  const M1 = FormOnChangeFormSubmissionRequestSchema
  const M2 = Schema.Struct({
    task: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The task GID this hook is coming from.',
        jsonSchemaExamples: ['67890'],
      }),
    ),
  }).annotate({ description: 'The body of a form submission.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type FormSubmissionRequest = Schema.Schema.Type<typeof FormSubmissionRequestSchema>

export const OnSubmitCallbackRequestSchema = (() => {
  const M0 = FormSubmissionRequestSchema
  const M1 = Schema.Struct({
    attachment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The GID of the attachment created from the form submission.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OnSubmitCallbackRequest = Schema.Schema.Type<typeof OnSubmitCallbackRequestSchema>

export const ActionFormSubmissionRequestSchema = (() => {
  const M0 = FormSubmissionRequestSchema
  const M1 = Schema.Struct({
    rule_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the rule being created',
        jsonSchemaExamples: ['rule name'],
      }),
    ),
    action: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of an existing rule action that is being edited',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    action_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the configuration used to create the rule action.',
        jsonSchemaExamples: ['45678'],
      }),
    ),
    project: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The project GID this hook is coming from.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
  }).annotate({ description: 'The body of a form submission.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ActionFormSubmissionRequest = Schema.Schema.Type<
  typeof ActionFormSubmissionRequestSchema
>

export const WidgetFooterCreatedSchema = Schema.Struct({
  footer_type: Schema.Literal('created').annotate({
    description: 'The type of widget footer.',
    jsonSchemaExamples: ['created'],
  }),
  created_at: Schema.String.annotate({
    description: 'The time (in ISO 8601 date format) to show in the footer.',
    jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
  }),
}).annotate({
  description: "A widget footer that displays the timestamp of the resource's creation time.",
})

export type WidgetFooterCreated = Schema.Schema.Type<typeof WidgetFooterCreatedSchema>

export const WidgetFooterCustomTextSchema = Schema.Struct({
  footer_type: Schema.Literal('custom_text').annotate({
    description: 'The text to show in the footer.',
    jsonSchemaExamples: ['custom_text'],
  }),
  text: Schema.String.annotate({
    description: 'The text to show in the footer.',
    jsonSchemaExamples: ['This is a custom footer message'],
  }),
  icon_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The icon to show in the footer next to the text. If not provided, no icon will be shown.',
      jsonSchemaExamples: ['https://example-icon.png'],
    }),
  ),
}).annotate({ description: 'A widget footer that displays custom text and an optional icon.' })

export type WidgetFooterCustomText = Schema.Schema.Type<typeof WidgetFooterCustomTextSchema>

export const FormOnChangeBaseRequestSchema = (() => {
  const M0 = RootUIComponentRequestSchema
  const M1 = FormOnChangeFormSubmissionRequestSchema
  const M2 = Schema.Struct({
    changed_field: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the changed FormField.',
        jsonSchemaExamples: ['checkbox_field_1'],
      }),
    ),
  }).annotate({ description: 'The body of an onchange event.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type FormOnChangeBaseRequest = Schema.Schema.Type<typeof FormOnChangeBaseRequestSchema>

export const FormOnChangeRequestSchema = (() => {
  const M0 = FormOnChangeBaseRequestSchema
  const M1 = Schema.Struct({
    task: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The task GID this hook is coming from.',
        jsonSchemaExamples: ['67890'],
      }),
    ),
  }).annotate({ description: 'The body of an onchange event.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type FormOnChangeRequest = Schema.Schema.Type<typeof FormOnChangeRequestSchema>

export const ActionFormOnChangeRequestSchema = (() => {
  const M0 = FormOnChangeBaseRequestSchema
  const M1 = Schema.Struct({
    action: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of an existing rule action that is being edited.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    action_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the configuration used to create the rule action.',
        jsonSchemaExamples: ['45678'],
      }),
    ),
    project: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The project GID this hook is coming from.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
  }).annotate({ description: 'The body of an action onchange event.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ActionFormOnChangeRequest = Schema.Schema.Type<typeof ActionFormOnChangeRequestSchema>

export const NotFoundResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error to display.',
      jsonSchemaExamples: ['Not found.'],
    }),
  ),
}).annotate({
  description:
    'An error response object indicating a request that could not be found (i.e., a status code of `404`).',
})

export type NotFoundResponse = Schema.Schema.Type<typeof NotFoundResponseSchema>

export const RunActionRequestSchema = (() => {
  const M0 = RootUIComponentRequestSchema
  const M1 = Schema.Struct({
    project: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The project GID this hook is coming from.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    target_object: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ID of the target object that the rule action is acting on. Currently, this value is always a task GID.',
      }),
    ),
    action: Schema.optionalKey(
      Schema.String.annotate({ description: 'The action ID generated from rule creation.' }),
    ),
    action_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID from the configuration used to create the rule action.',
      }),
    ),
    idempotency_key: Schema.String.annotate({
      description:
        'A unique key associated with the "run action" request. App servers should use this key to implement idempotency.',
    }),
  }).annotate({ description: 'The body of an action request.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type RunActionRequest = Schema.Schema.Type<typeof RunActionRequestSchema>

export const RanActionResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error that should be displayed to the user.',
      jsonSchemaExamples: ['That resource no longer exists'],
    }),
  ),
  action_result: Schema.Literals(['resources_created', 'ok']).annotate({
    description:
      'Specifies any additional information that the app wants to send to Asana on completion of the action. Can only be `resources_created` or `ok`.',
    jsonSchemaExamples: ['ok'],
  }),
  resources_created: Schema.optionalKey(
    Schema.Array(AttachedResourceResponseSchema).annotate({
      description:
        'A field with the data corresponding to the action_result value. Each `action_result` has its own data field shape that Asana expects. `resources_created` expects the name and URL of the resources that the action created.',
    }),
  ),
}).annotate({ description: 'The response to an action request.' })

export type RanActionResponse = Schema.Schema.Type<typeof RanActionResponseSchema>

export const TypeaheadListRequestSchema = (() => {
  const M0 = RootUIComponentRequestSchema
  const M1 = Schema.Struct({
    workspace: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The workspace GID this hook is coming from.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    query: Schema.optionalKey(
      Schema.String.annotate({
        description: "The user's input in the typeahead text input.",
        jsonSchemaExamples: ['Messages'],
      }),
    ),
    task: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '*Conditional*. The task GID this hook is coming from. `task` is only present in the [modal form](/docs/modal-form) (as there is a "context task"), but not in the [rule action](/docs/rule-action) (as rules are associated with a _project_).',
        jsonSchemaExamples: ['67890'],
      }),
    ),
    user: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The user GID this hook is coming from.',
        jsonSchemaExamples: ['54321'],
      }),
    ),
    expires_at: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The time (in ISO 8601 format) when the request should expire.',
        jsonSchemaExamples: ['2019-04-15T01:01:46.055Z'],
      }),
    ),
  }).annotate({ description: 'The body of a typeahead request.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TypeaheadListRequest = Schema.Schema.Type<typeof TypeaheadListRequestSchema>

export const TypeaheadListResponseSchema = Schema.Struct({
  header: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Header text to display above the list of typeahead results. If no `header` is passed in or the value is an empty string, only the typeahead results with be rendered.',
      jsonSchemaExamples: ['List of messages'],
    }),
  ),
  items: Schema.Array(TypeaheadItemSchema).annotate({
    description:
      'Array of [TypeaheadItem](/reference/lookups#typeaheaditem) objects that indicate typeahead results.',
  }),
}).annotate({ description: 'The response to a successful typeahead request.' })

export type TypeaheadListResponse = Schema.Schema.Type<typeof TypeaheadListResponseSchema>

export const UnauthorizedResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error to display.',
      jsonSchemaExamples: ['Authorization required.'],
    }),
  ),
}).annotate({
  description:
    'An error response object indicating a unauthorized request (i.e., a status code of `401`).',
})

export type UnauthorizedResponse = Schema.Schema.Type<typeof UnauthorizedResponseSchema>

export const WidgetFooterUpdatedSchema = Schema.Struct({
  footer_type: Schema.Literal('updated').annotate({
    description: 'The type of widget footer.',
    jsonSchemaExamples: ['updated'],
  }),
  last_updated_at: Schema.String.annotate({
    description: 'The time (in ISO 8601 date format) to show in the footer.',
    jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
  }),
}).annotate({
  description: "A widget footer that displays the timestamp of the resource's last updated time.",
})

export type WidgetFooterUpdated = Schema.Schema.Type<typeof WidgetFooterUpdatedSchema>

export const WidgetFieldDatetimeWithIconSchema = Schema.Struct({
  type: Schema.Literal('datetime_with_icon').annotate({
    description: 'The type of widget field.',
    jsonSchemaExamples: ['datetime_with_icon'],
  }),
  name: Schema.String.annotate({
    description: 'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
    jsonSchemaExamples: ['Status'],
  }),
  datetime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time (in ISO 8601 date format) to display next to the icon.',
      jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
    }),
  ),
  icon_url: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. The URL of the icon to display next to the time.',
      jsonSchemaExamples: ['https://example-icon.png'],
    }),
  ),
}).annotate({ description: 'A widget field that displays a timestamp and an optional icon.' })

export type WidgetFieldDatetimeWithIcon = Schema.Schema.Type<
  typeof WidgetFieldDatetimeWithIconSchema
>

export const WidgetFieldPillSchema = Schema.Struct({
  type: Schema.Literal('pill').annotate({
    description: 'The type of widget field.',
    jsonSchemaExamples: ['pill'],
  }),
  name: Schema.String.annotate({
    description: 'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
    jsonSchemaExamples: ['Status'],
  }),
  text: Schema.String.annotate({
    description: 'The text to show in the field. Limit 40 characters.',
    jsonSchemaExamples: ['In Progress'],
  }),
  color: Schema.Literals([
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
  ]).annotate({ description: 'The color of the pill.', jsonSchemaExamples: ['cool-gray'] }),
}).annotate({ description: 'A widget field that displays custom text in a colored "pill" format.' })

export type WidgetFieldPill = Schema.Schema.Type<typeof WidgetFieldPillSchema>

export const WidgetFieldTextWithIconSchema = Schema.Struct({
  type: Schema.Literal('text_with_icon').annotate({
    description: 'The type of widget field.',
    jsonSchemaExamples: ['text_with_icon'],
  }),
  name: Schema.String.annotate({
    description: 'The text (i.e., label) to show in the title of the field. Limit 40 characters.',
    jsonSchemaExamples: ['Status'],
  }),
  text: Schema.String.annotate({
    description: 'The text to show in the field. Limit 40 characters.',
    jsonSchemaExamples: ['In Progress'],
  }),
  icon_url: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. The URL of the icon to display next to the text.',
      jsonSchemaExamples: ['https://example-icon.png'],
    }),
  ),
}).annotate({ description: 'A widget field that displays custom text with an optional icon.' })

export type WidgetFieldTextWithIcon = Schema.Schema.Type<typeof WidgetFieldTextWithIconSchema>

export const WidgetMetadataResponseSchema = Schema.Struct({
  template: Schema.Literal('summary_with_details_v0').annotate({
    description:
      'The interface name and version of a distinct widget UI layout. A `template` is directly associated with a particular `metadata` schema.',
    jsonSchemaExamples: ['summary_with_details_v0'],
  }),
  metadata: Schema.Struct({
    title: Schema.String.annotate({
      description: 'The text to show in the title of the widget. Max length of 200 characters.',
      jsonSchemaExamples: ['Status'],
    }),
    fields: Schema.Array(Schema.Unknown).annotate({
      description:
        'A list of fields showing data from external resources (i.e., an array of WidgetField objects). A widget must contain at least 1 field and no more than 5 fields.\n\nValid object schemas: [WidgetField-DatetimeWithIcon](/reference/widgets#widgetfield-datetimewithicon), [WidgetField-Pill](/reference/widgets#widgetfield-pill), [WidgetField-TextWithIcon](/reference/widgets#widgetfield-textwithicon).',
    }),
    subtitle: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The text to show under the title of the widget, next to "Open in {App Name}". If not provided, the `resource_name` from the app definition will be used as default.',
        jsonSchemaExamples: ['Custom App Story · Open in Custom App'],
      }),
    ),
    subicon_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL of the subicon next to the subtitle . If not provided, no icon will be shown.',
        jsonSchemaExamples: ['https://example-icon.png'],
      }),
    ),
    footer: Schema.Struct({}).annotate({
      description:
        'Contains the information to display a footer on the widget.\n\nValid schemas: [WidgetFooter-Created](/reference/widgets#widgetfooter-created), [WidgetFooter-CustomText](/reference/widgets#widgetfooter-customtext), [WidgetFooter-Updated](/reference/widgets#widgetfooter-updated).',
    }),
    num_comments: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of comments to display on the lower right corner of the widget. If not provided, no comment count will be shown',
        jsonSchemaExamples: [2],
      }),
    ),
  }).annotate({
    description:
      'The metadata (i.e., underlying definition) of a widget. `metadata` must exist alongside a `template`, and its schema must be specific to the value of that `template`.',
  }),
}).annotate({ description: 'An object containing information about the widget.' })

export type WidgetMetadataResponse = Schema.Schema.Type<typeof WidgetMetadataResponseSchema>

export const ActionParamsSchema = Schema.String
export const ActionTypeParamsSchema = Schema.String
export const AttachmentParamsSchema = Schema.String
export const ExpiresAtParamsSchema = Schema.String
export const FragmentParamsSchema = Schema.String
export const ProjectParamsSchema = Schema.String
export const UserParamsSchema = Schema.String
export const ResourceUrlParamsSchema = Schema.String
export const TaskParamsSchema = Schema.String
export const WorkspaceParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource_url: Schema.String,
      workspace: Schema.String,
      task: Schema.String,
      user: Schema.String,
      attachment: Schema.String,
      expires_at: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(WidgetMetadataResponseSchema),
})

export const postResourceAttachUrlPathPlaceholderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AttachResourceRequestSchema),
  response: Schema.toStandardSchemaV1(AttachedResourceResponseSchema),
})

export const getResourceTypeaheadUrlPathPlaceholderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TypeaheadListRequestSchema),
  response: Schema.toStandardSchemaV1(TypeaheadListResponseSchema),
})

export const getFormMetadataUrlPathPlaceholderHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace: Schema.String,
      task: Schema.String,
      user: Schema.String,
      expires_at: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(FormMetadataResponseSchema),
})

export const getModalFormTypeaheadUrlPathPlaceholderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TypeaheadListRequestSchema),
  response: Schema.toStandardSchemaV1(TypeaheadListResponseSchema),
})

export const getRuleActionTypeaheadUrlPathPlaceholderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TypeaheadListRequestSchema),
  response: Schema.toStandardSchemaV1(TypeaheadListResponseSchema),
})

export const postOnChangeCallbackPathPlaceholderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FormOnChangeRequestSchema),
  response: Schema.toStandardSchemaV1(FormMetadataResponseSchema),
})

export const postOnSubmitCallbackPathPlaceholderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OnSubmitCallbackRequestSchema),
  response: Schema.toStandardSchemaV1(AttachedResourceResponseSchema),
})

export const postRunActionUrlPathPlaceholderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RunActionRequestSchema),
  response: Schema.toStandardSchemaV1(RanActionResponseSchema),
})

export const getActionMetadataUrlPathPlaceholderHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(Schema.String),
      action_type: Schema.String,
      project: Schema.String,
      workspace: Schema.String,
      user: Schema.String,
      expires_at: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(FormMetadataResponseSchema),
})

export const postActionOnChangeCallbackPathPlaceholderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ActionFormOnChangeRequestSchema),
  response: Schema.toStandardSchemaV1(FormMetadataResponseSchema),
})

export const postActionOnSubmitCallbackPathPlaceholderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ActionFormSubmissionRequestSchema),
})
