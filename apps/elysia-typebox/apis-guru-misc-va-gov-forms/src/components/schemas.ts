import { t } from 'elysia'

export const FormShowSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        benefit_categories: t.Optional(
          t.Union([
            t.Array(
              t.Object({
                description: t.Optional(
                  t.String({
                    example: 'VA health care',
                    description: 'Description of the benefit category of the form',
                  }),
                ),
                name: t.Optional(
                  t.String({
                    example: 'Health care',
                    description: 'Name of the benefit category of the form',
                  }),
                ),
              }),
              { description: 'Listing of benefit categories and match' },
            ),
            t.Null(),
          ]),
        ),
        created_at: t.Optional(
          t.Union([
            t.Date({
              example: '2021-03-30T16:28:30.338Z',
              description: 'Internal field for VA.gov use',
            }),
            t.Null(),
          ]),
        ),
        deleted_at: t.Optional(
          t.Union([
            t.Date({ example: null, description: 'The timestamp at which the form was deleted' }),
            t.Null(),
          ]),
        ),
        first_issued_on: t.Optional(
          t.Union([
            t.Date({
              example: '2016-07-10',
              description: 'The date the form first became available',
            }),
            t.Null(),
          ]),
        ),
        form_details_url: t.Optional(
          t.Union([
            t.String({
              example: 'https://www.va.gov/find-forms/about-form-10-10ez',
              description: 'Location on www.va.gov of the info page for this form',
            }),
            t.Null(),
          ]),
        ),
        form_name: t.Optional(t.String({ example: '10-10EZ', description: 'Name of the VA Form' })),
        form_tool_intro: t.Optional(
          t.Union([
            t.String({
              example: 'You can apply online instead of filling out and sending us the paper form.',
              description: 'Introductory text describing the VA online tool for this form',
            }),
            t.Null(),
          ]),
        ),
        form_tool_url: t.Optional(
          t.Union([
            t.String({
              example: 'https://www.va.gov/health-care/apply/application/introduction',
              description: 'Location of the online tool for this form',
            }),
            t.Null(),
          ]),
        ),
        form_type: t.Optional(
          t.Union([t.String({ example: 'benefit', description: 'VA Type of the form' }), t.Null()]),
        ),
        form_usage: t.Optional(
          t.Union([
            t.String({
              example:
                '<p>Use VA Form 10-10EZ if you’re a Veteran and want to apply for VA health care. You must be enrolled in...</p>',
              description: 'A description of how the form is to be used',
            }),
            t.Null(),
          ]),
        ),
        language: t.Optional(
          t.Union([
            t.String({ example: 'en', description: 'Language code of the form' }),
            t.Null(),
          ]),
        ),
        last_revision_on: t.Optional(
          t.Union([
            t.Date({ example: '2020-01-17', description: 'The date the form was last updated' }),
            t.Null(),
          ]),
        ),
        pages: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 5,
            description: 'Number of pages contained in the form',
          }),
        ),
        related_forms: t.Optional(
          t.Union([
            t.Array(t.String({ example: '10-10EZR' }), {
              description: 'A listing of other forms that relate to current form',
            }),
            t.Null(),
          ]),
        ),
        sha256: t.Optional(
          t.Union([
            t.String({
              example: '5fe171299ece147e8b456961a38e17f1391026f26e9e170229317bc95d9827b7',
              description: 'A sha256 hash of the form contents',
            }),
            t.Null(),
          ]),
        ),
        title: t.Optional(
          t.String({
            example: 'Instructions and Enrollment Application for Health Benefits',
            description: 'Title of the form as given by VA',
          }),
        ),
        url: t.Optional(
          t.String({
            example: 'https://www.va.gov/vaforms/medical/pdf/10-10EZ-fillable.pdf',
            description: 'Web location of the form',
          }),
        ),
        va_form_administration: t.Optional(
          t.Union([
            t.String({
              example: 'Veterans Health Administration',
              description: 'The VA organization that administers the form',
            }),
            t.Null(),
          ]),
        ),
        valid_pdf: t.Optional(
          t.Boolean({
            example: 'true',
            description: 'A flag indicating whether the form url was confirmed as a valid download',
          }),
        ),
        versions: t.Optional(
          t.Union([
            t.Array(
              t.Object({
                revision_on: t.Optional(
                  t.Date({
                    example: '2012-01-01',
                    description: 'The date the sha256 hash was calculated',
                  }),
                ),
                sha256: t.Optional(
                  t.String({
                    example: '5fe171299ece147e8b456961a38e17f1391026f26e9e170229317bc95d9827b7',
                    description: 'A sha256 hash of the form contents for that version',
                  }),
                ),
              }),
              { description: 'The version history of revisions to the form' },
            ),
            t.Null(),
          ]),
        ),
      }),
    ),
    id: t.Optional(t.String({ example: '10-10-EZ', description: 'JSON API identifier' })),
    type: t.Optional(t.String({ example: 'va_form', description: 'JSON API type specification' })),
  },
  { description: 'Data for a particular VA form, including form version history.' },
)

export const FormsIndexSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        benefit_categories: t.Optional(
          t.Union([
            t.Array(
              t.Object({
                description: t.Optional(
                  t.String({
                    example: 'VA health care',
                    description: 'Description of the benefit category of the form',
                  }),
                ),
                name: t.Optional(
                  t.String({
                    example: 'Health care',
                    description: 'Name of the benefit category of the form',
                  }),
                ),
              }),
              { description: 'Listing of benefit categories and match' },
            ),
            t.Null(),
          ]),
        ),
        deleted_at: t.Optional(
          t.Union([
            t.Date({ example: 'null', description: 'The timestamp at which the form was deleted' }),
            t.Null(),
          ]),
        ),
        first_issued_on: t.Optional(
          t.Union([
            t.Date({
              example: '2016-07-10',
              description: 'The date the form first became available',
            }),
            t.Null(),
          ]),
        ),
        form_details_url: t.Optional(
          t.Union([
            t.String({
              example: 'https://www.va.gov/find-forms/about-form-10-10ez',
              description: 'Location on www.va.gov of the info page for this form',
            }),
            t.Null(),
          ]),
        ),
        form_name: t.Optional(t.String({ example: '10-10EZ', description: 'Name of the VA Form' })),
        form_tool_intro: t.Optional(
          t.Union([
            t.String({
              example: 'You can apply online instead of filling out and sending us the paper form.',
              description: 'Introductory text describing the VA online tool for this form',
            }),
            t.Null(),
          ]),
        ),
        form_tool_url: t.Optional(
          t.Union([
            t.String({
              example: 'https://www.va.gov/health-care/apply/application/introduction',
              description: 'Location of the online tool for this form',
            }),
            t.Null(),
          ]),
        ),
        form_type: t.Optional(
          t.Union([t.String({ example: 'benefit', description: 'VA Type of the form' }), t.Null()]),
        ),
        form_usage: t.Optional(
          t.Union([
            t.String({
              example:
                '<p>Use VA Form 10-10EZ if you’re a Veteran and want to apply for VA health care. You must be enrolled in...</p>',
              description: 'A description of how the form is to be used',
            }),
            t.Null(),
          ]),
        ),
        language: t.Optional(t.String({ example: 'en', description: 'Language code of the form' })),
        last_revision_on: t.Optional(
          t.Union([
            t.Date({ example: '2020-01-17', description: 'The date the form was last updated' }),
            t.Null(),
          ]),
        ),
        last_sha256_change: t.Optional(
          t.Union([
            t.Date({
              example: '2019-05-30',
              description: 'The date of the last sha256 hash change',
            }),
            t.Null(),
          ]),
        ),
        pages: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 5,
            description: 'Number of pages contained in the form',
          }),
        ),
        related_forms: t.Optional(
          t.Union([
            t.Array(t.String({ example: '10-10EZR' }), {
              description: 'A listing of other forms that relate to current form',
            }),
            t.Null(),
          ]),
        ),
        sha256: t.Optional(
          t.Union([
            t.String({
              example: '6e6465e2e1c89225871daa9b6d86b92d1c263c7b02f98541212af7b35272372b',
              description: 'A sha256 hash of the form contents',
            }),
            t.Null(),
          ]),
        ),
        title: t.Optional(
          t.String({
            example: 'Instructions and Enrollment Application for Health Benefits',
            description: 'Title of the form as given by VA',
          }),
        ),
        url: t.Optional(
          t.String({
            example: 'https://www.va.gov/vaforms/medical/pdf/10-10EZ-fillable.pdf',
            description: 'Web location of the form',
          }),
        ),
        va_form_administration: t.Optional(
          t.Union([
            t.String({
              example: 'Veterans Health Administration',
              description: 'The VA organization that administers the form',
            }),
            t.Null(),
          ]),
        ),
        valid_pdf: t.Optional(
          t.Boolean({
            example: 'true',
            description: 'A flag indicating whether the form url was confirmed as a valid download',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ example: '5403', description: 'JSON API identifier' })),
    type: t.Optional(t.String({ example: 'va_form', description: 'JSON API type specification' })),
  },
  { description: 'A listing of available VA forms and their location.' },
)
