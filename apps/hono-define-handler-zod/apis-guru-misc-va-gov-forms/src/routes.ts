import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FormShowSchema = z
  .object({
    attributes: z
      .object({
        benefit_categories: z
          .array(
            z.object({
              description: z
                .string()
                .meta({
                  description: 'Description of the benefit category of the form',
                  examples: ['VA health care'],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description: 'Name of the benefit category of the form',
                  examples: ['Health care'],
                })
                .exactOptional(),
            }),
          )
          .nullable()
          .meta({ description: 'Listing of benefit categories and match' })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'Internal field for VA.gov use',
            examples: ['2021-03-30T16:28:30.338Z'],
          })
          .exactOptional(),
        deleted_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'The timestamp at which the form was deleted', examples: [null] })
          .exactOptional(),
        first_issued_on: z.iso
          .date()
          .nullable()
          .meta({
            description: 'The date the form first became available',
            examples: ['2016-07-10'],
          })
          .exactOptional(),
        form_details_url: z
          .string()
          .nullable()
          .meta({
            description: 'Location on www.va.gov of the info page for this form',
            examples: ['https://www.va.gov/find-forms/about-form-10-10ez'],
          })
          .exactOptional(),
        form_name: z
          .string()
          .meta({ description: 'Name of the VA Form', examples: ['10-10EZ'] })
          .exactOptional(),
        form_tool_intro: z
          .string()
          .nullable()
          .meta({
            description: 'Introductory text describing the VA online tool for this form',
            examples: [
              'You can apply online instead of filling out and sending us the paper form.',
            ],
          })
          .exactOptional(),
        form_tool_url: z
          .string()
          .nullable()
          .meta({
            description: 'Location of the online tool for this form',
            examples: ['https://www.va.gov/health-care/apply/application/introduction'],
          })
          .exactOptional(),
        form_type: z
          .string()
          .nullable()
          .meta({ description: 'VA Type of the form', examples: ['benefit'] })
          .exactOptional(),
        form_usage: z
          .string()
          .nullable()
          .meta({
            description: 'A description of how the form is to be used',
            examples: [
              '<p>Use VA Form 10-10EZ if you’re a Veteran and want to apply for VA health care. You must be enrolled in...</p>',
            ],
          })
          .exactOptional(),
        language: z
          .string()
          .nullable()
          .meta({ description: 'Language code of the form', examples: ['en'] })
          .exactOptional(),
        last_revision_on: z.iso
          .date()
          .nullable()
          .meta({ description: 'The date the form was last updated', examples: ['2020-01-17'] })
          .exactOptional(),
        pages: z
          .int()
          .meta({ description: 'Number of pages contained in the form', examples: [5] })
          .exactOptional(),
        related_forms: z
          .array(z.string().meta({ examples: ['10-10EZR'] }))
          .nullable()
          .meta({ description: 'A listing of other forms that relate to current form' })
          .exactOptional(),
        sha256: z
          .string()
          .nullable()
          .meta({
            description: 'A sha256 hash of the form contents',
            examples: ['5fe171299ece147e8b456961a38e17f1391026f26e9e170229317bc95d9827b7'],
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description: 'Title of the form as given by VA',
            examples: ['Instructions and Enrollment Application for Health Benefits'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'Web location of the form',
            examples: ['https://www.va.gov/vaforms/medical/pdf/10-10EZ-fillable.pdf'],
          })
          .exactOptional(),
        va_form_administration: z
          .string()
          .nullable()
          .meta({
            description: 'The VA organization that administers the form',
            examples: ['Veterans Health Administration'],
          })
          .exactOptional(),
        valid_pdf: z
          .boolean()
          .meta({
            description: 'A flag indicating whether the form url was confirmed as a valid download',
            examples: ['true'],
          })
          .exactOptional(),
        versions: z
          .array(
            z.object({
              revision_on: z.iso
                .date()
                .meta({
                  description: 'The date the sha256 hash was calculated',
                  examples: ['2012-01-01'],
                })
                .exactOptional(),
              sha256: z
                .string()
                .meta({
                  description: 'A sha256 hash of the form contents for that version',
                  examples: ['5fe171299ece147e8b456961a38e17f1391026f26e9e170229317bc95d9827b7'],
                })
                .exactOptional(),
            }),
          )
          .nullable()
          .meta({ description: 'The version history of revisions to the form' })
          .exactOptional(),
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'JSON API identifier', examples: ['10-10-EZ'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'JSON API type specification', examples: ['va_form'] })
      .exactOptional(),
  })
  .meta({ description: 'Data for a particular VA form, including form version history.' })

export type FormShow = z.infer<typeof FormShowSchema>

export const FormsIndexSchema = z
  .object({
    attributes: z
      .object({
        benefit_categories: z
          .array(
            z.object({
              description: z
                .string()
                .meta({
                  description: 'Description of the benefit category of the form',
                  examples: ['VA health care'],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description: 'Name of the benefit category of the form',
                  examples: ['Health care'],
                })
                .exactOptional(),
            }),
          )
          .nullable()
          .meta({ description: 'Listing of benefit categories and match' })
          .exactOptional(),
        deleted_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'The timestamp at which the form was deleted', examples: ['null'] })
          .exactOptional(),
        first_issued_on: z.iso
          .date()
          .nullable()
          .meta({
            description: 'The date the form first became available',
            examples: ['2016-07-10'],
          })
          .exactOptional(),
        form_details_url: z
          .string()
          .nullable()
          .meta({
            description: 'Location on www.va.gov of the info page for this form',
            examples: ['https://www.va.gov/find-forms/about-form-10-10ez'],
          })
          .exactOptional(),
        form_name: z
          .string()
          .meta({ description: 'Name of the VA Form', examples: ['10-10EZ'] })
          .exactOptional(),
        form_tool_intro: z
          .string()
          .nullable()
          .meta({
            description: 'Introductory text describing the VA online tool for this form',
            examples: [
              'You can apply online instead of filling out and sending us the paper form.',
            ],
          })
          .exactOptional(),
        form_tool_url: z
          .string()
          .nullable()
          .meta({
            description: 'Location of the online tool for this form',
            examples: ['https://www.va.gov/health-care/apply/application/introduction'],
          })
          .exactOptional(),
        form_type: z
          .string()
          .nullable()
          .meta({ description: 'VA Type of the form', examples: ['benefit'] })
          .exactOptional(),
        form_usage: z
          .string()
          .nullable()
          .meta({
            description: 'A description of how the form is to be used',
            examples: [
              '<p>Use VA Form 10-10EZ if you’re a Veteran and want to apply for VA health care. You must be enrolled in...</p>',
            ],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({ description: 'Language code of the form', examples: ['en'] })
          .exactOptional(),
        last_revision_on: z.iso
          .date()
          .nullable()
          .meta({ description: 'The date the form was last updated', examples: ['2020-01-17'] })
          .exactOptional(),
        last_sha256_change: z.iso
          .date()
          .nullable()
          .meta({
            description: 'The date of the last sha256 hash change',
            examples: ['2019-05-30'],
          })
          .exactOptional(),
        pages: z
          .int()
          .meta({ description: 'Number of pages contained in the form', examples: [5] })
          .exactOptional(),
        related_forms: z
          .array(z.string().meta({ examples: ['10-10EZR'] }))
          .nullable()
          .meta({ description: 'A listing of other forms that relate to current form' })
          .exactOptional(),
        sha256: z
          .string()
          .nullable()
          .meta({
            description: 'A sha256 hash of the form contents',
            examples: ['6e6465e2e1c89225871daa9b6d86b92d1c263c7b02f98541212af7b35272372b'],
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description: 'Title of the form as given by VA',
            examples: ['Instructions and Enrollment Application for Health Benefits'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'Web location of the form',
            examples: ['https://www.va.gov/vaforms/medical/pdf/10-10EZ-fillable.pdf'],
          })
          .exactOptional(),
        va_form_administration: z
          .string()
          .nullable()
          .meta({
            description: 'The VA organization that administers the form',
            examples: ['Veterans Health Administration'],
          })
          .exactOptional(),
        valid_pdf: z
          .boolean()
          .meta({
            description: 'A flag indicating whether the form url was confirmed as a valid download',
            examples: ['true'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'JSON API identifier', examples: ['5403'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'JSON API type specification', examples: ['va_form'] })
      .exactOptional(),
  })
  .meta({ description: 'A listing of available VA forms and their location.' })

export type FormsIndex = z.infer<typeof FormsIndexSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getFormsHandler = defineHandler({
  query: z.object({ query: z.string().exactOptional() }),
  response: z.object({ data: z.array(FormsIndexSchema) }),
})

export const getFormsFormNameHandler = defineHandler({
  param: z.object({ form_name: z.string() }),
  response: z.object({ data: FormShowSchema }),
})
