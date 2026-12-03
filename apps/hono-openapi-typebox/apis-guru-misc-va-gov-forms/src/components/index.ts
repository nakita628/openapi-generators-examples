import { Type, type Static } from 'typebox'

export const FormShowSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        benefit_categories: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Object({
                description: Type.Optional(
                  Type.String({
                    description: 'Description of the benefit category of the form',
                    examples: ['VA health care'],
                  }),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'Name of the benefit category of the form',
                    examples: ['Health care'],
                  }),
                ),
              }),
              { description: 'Listing of benefit categories and match' },
            ),
            Type.Null(),
          ]),
        ),
        created_at: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'Internal field for VA.gov use',
              examples: ['2021-03-30T16:28:30.338Z'],
            }),
            Type.Null(),
          ]),
        ),
        deleted_at: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The timestamp at which the form was deleted',
              examples: [null],
            }),
            Type.Null(),
          ]),
        ),
        first_issued_on: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date',
              description: 'The date the form first became available',
              examples: ['2016-07-10'],
            }),
            Type.Null(),
          ]),
        ),
        form_details_url: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Location on www.va.gov of the info page for this form',
              examples: ['https://www.va.gov/find-forms/about-form-10-10ez'],
            }),
            Type.Null(),
          ]),
        ),
        form_name: Type.Optional(
          Type.String({ description: 'Name of the VA Form', examples: ['10-10EZ'] }),
        ),
        form_tool_intro: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Introductory text describing the VA online tool for this form',
              examples: [
                'You can apply online instead of filling out and sending us the paper form.',
              ],
            }),
            Type.Null(),
          ]),
        ),
        form_tool_url: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Location of the online tool for this form',
              examples: ['https://www.va.gov/health-care/apply/application/introduction'],
            }),
            Type.Null(),
          ]),
        ),
        form_type: Type.Optional(
          Type.Union([
            Type.String({ description: 'VA Type of the form', examples: ['benefit'] }),
            Type.Null(),
          ]),
        ),
        form_usage: Type.Optional(
          Type.Union([
            Type.String({
              description: 'A description of how the form is to be used',
              examples: [
                '<p>Use VA Form 10-10EZ if you’re a Veteran and want to apply for VA health care. You must be enrolled in...</p>',
              ],
            }),
            Type.Null(),
          ]),
        ),
        language: Type.Optional(
          Type.Union([
            Type.String({ description: 'Language code of the form', examples: ['en'] }),
            Type.Null(),
          ]),
        ),
        last_revision_on: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date',
              description: 'The date the form was last updated',
              examples: ['2020-01-17'],
            }),
            Type.Null(),
          ]),
        ),
        pages: Type.Optional(
          Type.Integer({ description: 'Number of pages contained in the form', examples: [5] }),
        ),
        related_forms: Type.Optional(
          Type.Union([
            Type.Array(Type.String({ examples: ['10-10EZR'] }), {
              description: 'A listing of other forms that relate to current form',
            }),
            Type.Null(),
          ]),
        ),
        sha256: Type.Optional(
          Type.Union([
            Type.String({
              description: 'A sha256 hash of the form contents',
              examples: ['5fe171299ece147e8b456961a38e17f1391026f26e9e170229317bc95d9827b7'],
            }),
            Type.Null(),
          ]),
        ),
        title: Type.Optional(
          Type.String({
            description: 'Title of the form as given by VA',
            examples: ['Instructions and Enrollment Application for Health Benefits'],
          }),
        ),
        url: Type.Optional(
          Type.String({
            description: 'Web location of the form',
            examples: ['https://www.va.gov/vaforms/medical/pdf/10-10EZ-fillable.pdf'],
          }),
        ),
        va_form_administration: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The VA organization that administers the form',
              examples: ['Veterans Health Administration'],
            }),
            Type.Null(),
          ]),
        ),
        valid_pdf: Type.Optional(
          Type.Boolean({
            description: 'A flag indicating whether the form url was confirmed as a valid download',
            examples: ['true'],
          }),
        ),
        versions: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Object({
                revision_on: Type.Optional(
                  Type.String({
                    format: 'date',
                    description: 'The date the sha256 hash was calculated',
                    examples: ['2012-01-01'],
                  }),
                ),
                sha256: Type.Optional(
                  Type.String({
                    description: 'A sha256 hash of the form contents for that version',
                    examples: ['5fe171299ece147e8b456961a38e17f1391026f26e9e170229317bc95d9827b7'],
                  }),
                ),
              }),
              { description: 'The version history of revisions to the form' },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    id: Type.Optional(Type.String({ description: 'JSON API identifier', examples: ['10-10-EZ'] })),
    type: Type.Optional(
      Type.String({ description: 'JSON API type specification', examples: ['va_form'] }),
    ),
  },
  {
    ref: 'FormShow',
    description: 'Data for a particular VA form, including form version history.',
  },
)

export type FormShow = Static<typeof FormShowSchema>

export const FormsIndexSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        benefit_categories: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Object({
                description: Type.Optional(
                  Type.String({
                    description: 'Description of the benefit category of the form',
                    examples: ['VA health care'],
                  }),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'Name of the benefit category of the form',
                    examples: ['Health care'],
                  }),
                ),
              }),
              { description: 'Listing of benefit categories and match' },
            ),
            Type.Null(),
          ]),
        ),
        deleted_at: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The timestamp at which the form was deleted',
              examples: ['null'],
            }),
            Type.Null(),
          ]),
        ),
        first_issued_on: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date',
              description: 'The date the form first became available',
              examples: ['2016-07-10'],
            }),
            Type.Null(),
          ]),
        ),
        form_details_url: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Location on www.va.gov of the info page for this form',
              examples: ['https://www.va.gov/find-forms/about-form-10-10ez'],
            }),
            Type.Null(),
          ]),
        ),
        form_name: Type.Optional(
          Type.String({ description: 'Name of the VA Form', examples: ['10-10EZ'] }),
        ),
        form_tool_intro: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Introductory text describing the VA online tool for this form',
              examples: [
                'You can apply online instead of filling out and sending us the paper form.',
              ],
            }),
            Type.Null(),
          ]),
        ),
        form_tool_url: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Location of the online tool for this form',
              examples: ['https://www.va.gov/health-care/apply/application/introduction'],
            }),
            Type.Null(),
          ]),
        ),
        form_type: Type.Optional(
          Type.Union([
            Type.String({ description: 'VA Type of the form', examples: ['benefit'] }),
            Type.Null(),
          ]),
        ),
        form_usage: Type.Optional(
          Type.Union([
            Type.String({
              description: 'A description of how the form is to be used',
              examples: [
                '<p>Use VA Form 10-10EZ if you’re a Veteran and want to apply for VA health care. You must be enrolled in...</p>',
              ],
            }),
            Type.Null(),
          ]),
        ),
        language: Type.Optional(
          Type.String({ description: 'Language code of the form', examples: ['en'] }),
        ),
        last_revision_on: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date',
              description: 'The date the form was last updated',
              examples: ['2020-01-17'],
            }),
            Type.Null(),
          ]),
        ),
        last_sha256_change: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date',
              description: 'The date of the last sha256 hash change',
              examples: ['2019-05-30'],
            }),
            Type.Null(),
          ]),
        ),
        pages: Type.Optional(
          Type.Integer({ description: 'Number of pages contained in the form', examples: [5] }),
        ),
        related_forms: Type.Optional(
          Type.Union([
            Type.Array(Type.String({ examples: ['10-10EZR'] }), {
              description: 'A listing of other forms that relate to current form',
            }),
            Type.Null(),
          ]),
        ),
        sha256: Type.Optional(
          Type.Union([
            Type.String({
              description: 'A sha256 hash of the form contents',
              examples: ['6e6465e2e1c89225871daa9b6d86b92d1c263c7b02f98541212af7b35272372b'],
            }),
            Type.Null(),
          ]),
        ),
        title: Type.Optional(
          Type.String({
            description: 'Title of the form as given by VA',
            examples: ['Instructions and Enrollment Application for Health Benefits'],
          }),
        ),
        url: Type.Optional(
          Type.String({
            description: 'Web location of the form',
            examples: ['https://www.va.gov/vaforms/medical/pdf/10-10EZ-fillable.pdf'],
          }),
        ),
        va_form_administration: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The VA organization that administers the form',
              examples: ['Veterans Health Administration'],
            }),
            Type.Null(),
          ]),
        ),
        valid_pdf: Type.Optional(
          Type.Boolean({
            description: 'A flag indicating whether the form url was confirmed as a valid download',
            examples: ['true'],
          }),
        ),
      }),
    ),
    id: Type.Optional(Type.String({ description: 'JSON API identifier', examples: ['5403'] })),
    type: Type.Optional(
      Type.String({ description: 'JSON API type specification', examples: ['va_form'] }),
    ),
  },
  { ref: 'FormsIndex', description: 'A listing of available VA forms and their location.' },
)

export type FormsIndex = Static<typeof FormsIndexSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }
