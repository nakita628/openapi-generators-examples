import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formsHandler = new Hono()
  .get(
    '/forms',
    sValidator(
      'query',
      z.object({ shareHash: z.string(), include: z.literal('share').exactOptional() }),
    ),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/entries/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/forms/entries/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['share'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/forms/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    sValidator(
      'json',
      z
        .object({
          cssStyles: z
            .string()
            .meta({
              examples: [
                '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}     ',
              ],
            })
            .exactOptional(),
          elements: z
            .array(
              z.object({
                id: z
                  .int()
                  .meta({
                    description:
                      "ID of the form element. If you're adding a new element to the form, do not include this field.",
                    examples: [123],
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Name of the form element.', examples: ['Your name'] })
                  .exactOptional(),
                order: z
                  .int()
                  .meta({
                    description:
                      'The order the fields will be displayed to the recipient. Starts at 0. ',
                    examples: [0],
                  })
                  .exactOptional(),
                settings: z
                  .object({
                    isRequired: z
                      .boolean()
                      .meta({
                        description: 'True is the form element is required for submission. ',
                        examples: [true],
                      })
                      .exactOptional(),
                    senderEmail: z
                      .boolean()
                      .meta({ examples: [false] })
                      .exactOptional(),
                    useAsFolderName: z
                      .boolean()
                      .meta({
                        description:
                          'True if the submitted response should be used as the name for the new folder. ',
                        examples: [false],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                type: z
                  .enum(['name', 'email', 'text', 'textarea', 'upload_area'])
                  .meta({ description: 'Type of form field to use.', examples: ['name'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          formDescription: z
            .string()
            .meta({
              description: 'Set a description for the form that will be visible to recipients. ',
              examples: ['Send your files'],
            })
            .exactOptional(),
          submitButtonText: z
            .string()
            .meta({
              description: 'Text to be displayed on the submission button.',
              examples: ['Send Files'],
            })
            .exactOptional(),
          successMessage: z
            .string()
            .meta({
              description: 'Text to be displayed when a recipient has submitted the form. ',
              examples: ['Your files were uploaded'],
            })
            .exactOptional(),
        })
        .meta({ description: 'CSS Styles of the form.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
