import * as v from 'valibot'

export const FormShowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.partial(
          v.object({
            benefit_categories: v.pipe(
              v.nullable(
                v.array(
                  v.partial(
                    v.object({
                      description: v.pipe(
                        v.string(),
                        v.description('Description of the benefit category of the form'),
                        v.metadata({ examples: ['VA health care'] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Name of the benefit category of the form'),
                        v.metadata({ examples: ['Health care'] }),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('Listing of benefit categories and match'),
            ),
            created_at: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('Internal field for VA.gov use'),
              v.metadata({ examples: ['2021-03-30T16:28:30.338Z'] }),
            ),
            deleted_at: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('The timestamp at which the form was deleted'),
              v.metadata({ examples: [null] }),
            ),
            first_issued_on: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ),
              v.description('The date the form first became available'),
              v.metadata({ examples: ['2016-07-10'] }),
            ),
            form_details_url: v.pipe(
              v.nullable(v.string()),
              v.description('Location on www.va.gov of the info page for this form'),
              v.metadata({ examples: ['https://www.va.gov/find-forms/about-form-10-10ez'] }),
            ),
            form_name: v.pipe(
              v.string(),
              v.description('Name of the VA Form'),
              v.metadata({ examples: ['10-10EZ'] }),
            ),
            form_tool_intro: v.pipe(
              v.nullable(v.string()),
              v.description('Introductory text describing the VA online tool for this form'),
              v.metadata({
                examples: [
                  'You can apply online instead of filling out and sending us the paper form.',
                ],
              }),
            ),
            form_tool_url: v.pipe(
              v.nullable(v.string()),
              v.description('Location of the online tool for this form'),
              v.metadata({
                examples: ['https://www.va.gov/health-care/apply/application/introduction'],
              }),
            ),
            form_type: v.pipe(
              v.nullable(v.string()),
              v.description('VA Type of the form'),
              v.metadata({ examples: ['benefit'] }),
            ),
            form_usage: v.pipe(
              v.nullable(v.string()),
              v.description('A description of how the form is to be used'),
              v.metadata({
                examples: [
                  '<p>Use VA Form 10-10EZ if you’re a Veteran and want to apply for VA health care. You must be enrolled in...</p>',
                ],
              }),
            ),
            language: v.pipe(
              v.nullable(v.string()),
              v.description('Language code of the form'),
              v.metadata({ examples: ['en'] }),
            ),
            last_revision_on: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ),
              v.description('The date the form was last updated'),
              v.metadata({ examples: ['2020-01-17'] }),
            ),
            pages: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of pages contained in the form'),
              v.metadata({ examples: [5] }),
            ),
            related_forms: v.pipe(
              v.nullable(v.array(v.pipe(v.string(), v.metadata({ examples: ['10-10EZR'] })))),
              v.description('A listing of other forms that relate to current form'),
            ),
            sha256: v.pipe(
              v.nullable(v.string()),
              v.description('A sha256 hash of the form contents'),
              v.metadata({
                examples: ['5fe171299ece147e8b456961a38e17f1391026f26e9e170229317bc95d9827b7'],
              }),
            ),
            title: v.pipe(
              v.string(),
              v.description('Title of the form as given by VA'),
              v.metadata({
                examples: ['Instructions and Enrollment Application for Health Benefits'],
              }),
            ),
            url: v.pipe(
              v.string(),
              v.description('Web location of the form'),
              v.metadata({
                examples: ['https://www.va.gov/vaforms/medical/pdf/10-10EZ-fillable.pdf'],
              }),
            ),
            va_form_administration: v.pipe(
              v.nullable(v.string()),
              v.description('The VA organization that administers the form'),
              v.metadata({ examples: ['Veterans Health Administration'] }),
            ),
            valid_pdf: v.pipe(
              v.boolean(),
              v.description(
                'A flag indicating whether the form url was confirmed as a valid download',
              ),
              v.metadata({ examples: ['true'] }),
            ),
            versions: v.pipe(
              v.nullable(
                v.array(
                  v.partial(
                    v.object({
                      revision_on: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description('The date the sha256 hash was calculated'),
                        v.metadata({ examples: ['2012-01-01'] }),
                      ),
                      sha256: v.pipe(
                        v.string(),
                        v.description('A sha256 hash of the form contents for that version'),
                        v.metadata({
                          examples: [
                            '5fe171299ece147e8b456961a38e17f1391026f26e9e170229317bc95d9827b7',
                          ],
                        }),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('The version history of revisions to the form'),
            ),
          }),
        ),
        id: v.pipe(
          v.string(),
          v.description('JSON API identifier'),
          v.metadata({ examples: ['10-10-EZ'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('JSON API type specification'),
          v.metadata({ examples: ['va_form'] }),
        ),
      }),
    ),
    v.description('Data for a particular VA form, including form version history.'),
  ),
  v.metadata({ ref: 'FormShow' }),
)

export type FormShow = v.InferOutput<typeof FormShowSchema>

export const FormsIndexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.partial(
          v.object({
            benefit_categories: v.pipe(
              v.nullable(
                v.array(
                  v.partial(
                    v.object({
                      description: v.pipe(
                        v.string(),
                        v.description('Description of the benefit category of the form'),
                        v.metadata({ examples: ['VA health care'] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Name of the benefit category of the form'),
                        v.metadata({ examples: ['Health care'] }),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('Listing of benefit categories and match'),
            ),
            deleted_at: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('The timestamp at which the form was deleted'),
              v.metadata({ examples: ['null'] }),
            ),
            first_issued_on: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ),
              v.description('The date the form first became available'),
              v.metadata({ examples: ['2016-07-10'] }),
            ),
            form_details_url: v.pipe(
              v.nullable(v.string()),
              v.description('Location on www.va.gov of the info page for this form'),
              v.metadata({ examples: ['https://www.va.gov/find-forms/about-form-10-10ez'] }),
            ),
            form_name: v.pipe(
              v.string(),
              v.description('Name of the VA Form'),
              v.metadata({ examples: ['10-10EZ'] }),
            ),
            form_tool_intro: v.pipe(
              v.nullable(v.string()),
              v.description('Introductory text describing the VA online tool for this form'),
              v.metadata({
                examples: [
                  'You can apply online instead of filling out and sending us the paper form.',
                ],
              }),
            ),
            form_tool_url: v.pipe(
              v.nullable(v.string()),
              v.description('Location of the online tool for this form'),
              v.metadata({
                examples: ['https://www.va.gov/health-care/apply/application/introduction'],
              }),
            ),
            form_type: v.pipe(
              v.nullable(v.string()),
              v.description('VA Type of the form'),
              v.metadata({ examples: ['benefit'] }),
            ),
            form_usage: v.pipe(
              v.nullable(v.string()),
              v.description('A description of how the form is to be used'),
              v.metadata({
                examples: [
                  '<p>Use VA Form 10-10EZ if you’re a Veteran and want to apply for VA health care. You must be enrolled in...</p>',
                ],
              }),
            ),
            language: v.pipe(
              v.string(),
              v.description('Language code of the form'),
              v.metadata({ examples: ['en'] }),
            ),
            last_revision_on: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ),
              v.description('The date the form was last updated'),
              v.metadata({ examples: ['2020-01-17'] }),
            ),
            last_sha256_change: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ),
              v.description('The date of the last sha256 hash change'),
              v.metadata({ examples: ['2019-05-30'] }),
            ),
            pages: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of pages contained in the form'),
              v.metadata({ examples: [5] }),
            ),
            related_forms: v.pipe(
              v.nullable(v.array(v.pipe(v.string(), v.metadata({ examples: ['10-10EZR'] })))),
              v.description('A listing of other forms that relate to current form'),
            ),
            sha256: v.pipe(
              v.nullable(v.string()),
              v.description('A sha256 hash of the form contents'),
              v.metadata({
                examples: ['6e6465e2e1c89225871daa9b6d86b92d1c263c7b02f98541212af7b35272372b'],
              }),
            ),
            title: v.pipe(
              v.string(),
              v.description('Title of the form as given by VA'),
              v.metadata({
                examples: ['Instructions and Enrollment Application for Health Benefits'],
              }),
            ),
            url: v.pipe(
              v.string(),
              v.description('Web location of the form'),
              v.metadata({
                examples: ['https://www.va.gov/vaforms/medical/pdf/10-10EZ-fillable.pdf'],
              }),
            ),
            va_form_administration: v.pipe(
              v.nullable(v.string()),
              v.description('The VA organization that administers the form'),
              v.metadata({ examples: ['Veterans Health Administration'] }),
            ),
            valid_pdf: v.pipe(
              v.boolean(),
              v.description(
                'A flag indicating whether the form url was confirmed as a valid download',
              ),
              v.metadata({ examples: ['true'] }),
            ),
          }),
        ),
        id: v.pipe(
          v.string(),
          v.description('JSON API identifier'),
          v.metadata({ examples: ['5403'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('JSON API type specification'),
          v.metadata({ examples: ['va_form'] }),
        ),
      }),
    ),
    v.description('A listing of available VA forms and their location.'),
  ),
  v.metadata({ ref: 'FormsIndex' }),
)

export type FormsIndex = v.InferOutput<typeof FormsIndexSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }
