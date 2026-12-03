import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const FormShowSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      benefit_categories: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Description of the benefit category of the form',
                  jsonSchemaExamples: ['VA health care'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the benefit category of the form',
                  jsonSchemaExamples: ['Health care'],
                }),
              ),
            }),
          ),
        ).annotate({ description: 'Listing of benefit categories and match' }),
      ),
      created_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description: 'Internal field for VA.gov use',
          jsonSchemaExamples: ['2021-03-30T16:28:30.338Z'],
        }),
      ),
      deleted_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description: 'The timestamp at which the form was deleted',
          jsonSchemaExamples: [null],
        }),
      ),
      first_issued_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({
          description: 'The date the form first became available',
          jsonSchemaExamples: ['2016-07-10'],
        }),
      ),
      form_details_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Location on www.va.gov of the info page for this form',
          jsonSchemaExamples: ['https://www.va.gov/find-forms/about-form-10-10ez'],
        }),
      ),
      form_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the VA Form',
          jsonSchemaExamples: ['10-10EZ'],
        }),
      ),
      form_tool_intro: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Introductory text describing the VA online tool for this form',
          jsonSchemaExamples: [
            'You can apply online instead of filling out and sending us the paper form.',
          ],
        }),
      ),
      form_tool_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Location of the online tool for this form',
          jsonSchemaExamples: ['https://www.va.gov/health-care/apply/application/introduction'],
        }),
      ),
      form_type: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'VA Type of the form',
          jsonSchemaExamples: ['benefit'],
        }),
      ),
      form_usage: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'A description of how the form is to be used',
          jsonSchemaExamples: [
            '<p>Use VA Form 10-10EZ if you’re a Veteran and want to apply for VA health care. You must be enrolled in...</p>',
          ],
        }),
      ),
      language: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Language code of the form',
          jsonSchemaExamples: ['en'],
        }),
      ),
      last_revision_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({
          description: 'The date the form was last updated',
          jsonSchemaExamples: ['2020-01-17'],
        }),
      ),
      pages: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of pages contained in the form',
          jsonSchemaExamples: [5],
        }),
      ),
      related_forms: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['10-10EZR'] })),
        ).annotate({ description: 'A listing of other forms that relate to current form' }),
      ),
      sha256: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'A sha256 hash of the form contents',
          jsonSchemaExamples: ['5fe171299ece147e8b456961a38e17f1391026f26e9e170229317bc95d9827b7'],
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Title of the form as given by VA',
          jsonSchemaExamples: ['Instructions and Enrollment Application for Health Benefits'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Web location of the form',
          jsonSchemaExamples: ['https://www.va.gov/vaforms/medical/pdf/10-10EZ-fillable.pdf'],
        }),
      ),
      va_form_administration: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The VA organization that administers the form',
          jsonSchemaExamples: ['Veterans Health Administration'],
        }),
      ),
      valid_pdf: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'A flag indicating whether the form url was confirmed as a valid download',
          jsonSchemaExamples: ['true'],
        }),
      ),
      versions: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(
            Schema.Struct({
              revision_on: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'The date the sha256 hash was calculated',
                  jsonSchemaExamples: ['2012-01-01'],
                }),
              ),
              sha256: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A sha256 hash of the form contents for that version',
                  jsonSchemaExamples: [
                    '5fe171299ece147e8b456961a38e17f1391026f26e9e170229317bc95d9827b7',
                  ],
                }),
              ),
            }),
          ),
        ).annotate({ description: 'The version history of revisions to the form' }),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JSON API identifier',
      jsonSchemaExamples: ['10-10-EZ'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JSON API type specification',
      jsonSchemaExamples: ['va_form'],
    }),
  ),
}).annotate({ description: 'Data for a particular VA form, including form version history.' })

export type FormShow = Schema.Schema.Type<typeof FormShowSchema>

export const FormsIndexSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      benefit_categories: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Description of the benefit category of the form',
                  jsonSchemaExamples: ['VA health care'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the benefit category of the form',
                  jsonSchemaExamples: ['Health care'],
                }),
              ),
            }),
          ),
        ).annotate({ description: 'Listing of benefit categories and match' }),
      ),
      deleted_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description: 'The timestamp at which the form was deleted',
          jsonSchemaExamples: ['null'],
        }),
      ),
      first_issued_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({
          description: 'The date the form first became available',
          jsonSchemaExamples: ['2016-07-10'],
        }),
      ),
      form_details_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Location on www.va.gov of the info page for this form',
          jsonSchemaExamples: ['https://www.va.gov/find-forms/about-form-10-10ez'],
        }),
      ),
      form_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the VA Form',
          jsonSchemaExamples: ['10-10EZ'],
        }),
      ),
      form_tool_intro: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Introductory text describing the VA online tool for this form',
          jsonSchemaExamples: [
            'You can apply online instead of filling out and sending us the paper form.',
          ],
        }),
      ),
      form_tool_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Location of the online tool for this form',
          jsonSchemaExamples: ['https://www.va.gov/health-care/apply/application/introduction'],
        }),
      ),
      form_type: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'VA Type of the form',
          jsonSchemaExamples: ['benefit'],
        }),
      ),
      form_usage: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'A description of how the form is to be used',
          jsonSchemaExamples: [
            '<p>Use VA Form 10-10EZ if you’re a Veteran and want to apply for VA health care. You must be enrolled in...</p>',
          ],
        }),
      ),
      language: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Language code of the form',
          jsonSchemaExamples: ['en'],
        }),
      ),
      last_revision_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({
          description: 'The date the form was last updated',
          jsonSchemaExamples: ['2020-01-17'],
        }),
      ),
      last_sha256_change: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({
          description: 'The date of the last sha256 hash change',
          jsonSchemaExamples: ['2019-05-30'],
        }),
      ),
      pages: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of pages contained in the form',
          jsonSchemaExamples: [5],
        }),
      ),
      related_forms: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['10-10EZR'] })),
        ).annotate({ description: 'A listing of other forms that relate to current form' }),
      ),
      sha256: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'A sha256 hash of the form contents',
          jsonSchemaExamples: ['6e6465e2e1c89225871daa9b6d86b92d1c263c7b02f98541212af7b35272372b'],
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Title of the form as given by VA',
          jsonSchemaExamples: ['Instructions and Enrollment Application for Health Benefits'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Web location of the form',
          jsonSchemaExamples: ['https://www.va.gov/vaforms/medical/pdf/10-10EZ-fillable.pdf'],
        }),
      ),
      va_form_administration: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The VA organization that administers the form',
          jsonSchemaExamples: ['Veterans Health Administration'],
        }),
      ),
      valid_pdf: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'A flag indicating whether the form url was confirmed as a valid download',
          jsonSchemaExamples: ['true'],
        }),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'JSON API identifier', jsonSchemaExamples: ['5403'] }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JSON API type specification',
      jsonSchemaExamples: ['va_form'],
    }),
  ),
}).annotate({ description: 'A listing of available VA forms and their location.' })

export type FormsIndex = Schema.Schema.Type<typeof FormsIndexSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getFormsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(FormsIndexSchema) })),
})

export const getFormsFormNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ form_name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: FormShowSchema })),
})
