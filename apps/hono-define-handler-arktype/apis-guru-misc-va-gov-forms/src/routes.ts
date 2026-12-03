import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const FormShowSchema = type({
  'attributes?': type({
    'benefit_categories?': type(
      type(
        type({
          'description?': type('string').describe(
            'Description of the benefit category of the form',
          ),
          'name?': type('string').describe('Name of the benefit category of the form'),
        }),
      ).array(),
    )
      .or('null')
      .describe('Listing of benefit categories and match'),
    'created_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Internal field for VA.gov use'),
    'deleted_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('The timestamp at which the form was deleted'),
    'first_issued_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('The date the form first became available'),
    'form_details_url?': type('string | null').describe(
      'Location on www.va.gov of the info page for this form',
    ),
    'form_name?': type('string').describe('Name of the VA Form'),
    'form_tool_intro?': type('string | null').describe(
      'Introductory text describing the VA online tool for this form',
    ),
    'form_tool_url?': type('string | null').describe('Location of the online tool for this form'),
    'form_type?': type('string | null').describe('VA Type of the form'),
    'form_usage?': type('string | null').describe('A description of how the form is to be used'),
    'language?': type('string | null').describe('Language code of the form'),
    'last_revision_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('The date the form was last updated'),
    'pages?': type('number.integer').describe('Number of pages contained in the form'),
    'related_forms?': type('string[] | null').describe(
      'A listing of other forms that relate to current form',
    ),
    'sha256?': type('string | null').describe('A sha256 hash of the form contents'),
    'title?': type('string').describe('Title of the form as given by VA'),
    'url?': type('string').describe('Web location of the form'),
    'va_form_administration?': type('string | null').describe(
      'The VA organization that administers the form',
    ),
    'valid_pdf?': type('boolean').describe(
      'A flag indicating whether the form url was confirmed as a valid download',
    ),
    'versions?': type(
      type(
        type({
          'revision_on?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date the sha256 hash was calculated'),
          'sha256?': type('string').describe('A sha256 hash of the form contents for that version'),
        }),
      ).array(),
    )
      .or('null')
      .describe('The version history of revisions to the form'),
  }),
  'id?': type('string').describe('JSON API identifier'),
  'type?': type('string').describe('JSON API type specification'),
}).describe('Data for a particular VA form, including form version history.')

export type FormShow = typeof FormShowSchema.infer

export const FormsIndexSchema = type({
  'attributes?': type({
    'benefit_categories?': type(
      type(
        type({
          'description?': type('string').describe(
            'Description of the benefit category of the form',
          ),
          'name?': type('string').describe('Name of the benefit category of the form'),
        }),
      ).array(),
    )
      .or('null')
      .describe('Listing of benefit categories and match'),
    'deleted_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('The timestamp at which the form was deleted'),
    'first_issued_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('The date the form first became available'),
    'form_details_url?': type('string | null').describe(
      'Location on www.va.gov of the info page for this form',
    ),
    'form_name?': type('string').describe('Name of the VA Form'),
    'form_tool_intro?': type('string | null').describe(
      'Introductory text describing the VA online tool for this form',
    ),
    'form_tool_url?': type('string | null').describe('Location of the online tool for this form'),
    'form_type?': type('string | null').describe('VA Type of the form'),
    'form_usage?': type('string | null').describe('A description of how the form is to be used'),
    'language?': type('string').describe('Language code of the form'),
    'last_revision_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('The date the form was last updated'),
    'last_sha256_change?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('The date of the last sha256 hash change'),
    'pages?': type('number.integer').describe('Number of pages contained in the form'),
    'related_forms?': type('string[] | null').describe(
      'A listing of other forms that relate to current form',
    ),
    'sha256?': type('string | null').describe('A sha256 hash of the form contents'),
    'title?': type('string').describe('Title of the form as given by VA'),
    'url?': type('string').describe('Web location of the form'),
    'va_form_administration?': type('string | null').describe(
      'The VA organization that administers the form',
    ),
    'valid_pdf?': type('boolean').describe(
      'A flag indicating whether the form url was confirmed as a valid download',
    ),
  }),
  'id?': type('string').describe('JSON API identifier'),
  'type?': type('string').describe('JSON API type specification'),
}).describe('A listing of available VA forms and their location.')

export type FormsIndex = typeof FormsIndexSchema.infer

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getFormsHandler = defineHandler({
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
  response: { '~standard': type({ data: type(FormsIndexSchema).array() })['~standard'] },
})

export const getFormsFormNameHandler = defineHandler({
  param: { '~standard': type({ form_name: 'string' })['~standard'] },
  response: { '~standard': type({ data: FormShowSchema })['~standard'] },
})
