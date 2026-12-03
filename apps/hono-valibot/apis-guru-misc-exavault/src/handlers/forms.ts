import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const formsHandler = new Hono()
  .get(
    '/forms',
    sValidator(
      'query',
      v.object({ shareHash: v.string(), include: v.optional(v.literal('share')) }),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/entries/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/forms/entries/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['share'] })) })),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/forms/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            cssStyles: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}     ',
                ],
              }),
            ),
            elements: v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "ID of the form element. If you're adding a new element to the form, do not include this field.",
                    ),
                    v.metadata({ examples: [123] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Name of the form element.'),
                    v.metadata({ examples: ['Your name'] }),
                  ),
                  order: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The order the fields will be displayed to the recipient. Starts at 0. ',
                    ),
                    v.metadata({ examples: [0] }),
                  ),
                  settings: v.partial(
                    v.object({
                      isRequired: v.pipe(
                        v.boolean(),
                        v.description('True is the form element is required for submission. '),
                        v.metadata({ examples: [true] }),
                      ),
                      senderEmail: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      useAsFolderName: v.pipe(
                        v.boolean(),
                        v.description(
                          'True if the submitted response should be used as the name for the new folder. ',
                        ),
                        v.metadata({ examples: [false] }),
                      ),
                    }),
                  ),
                  type: v.pipe(
                    v.picklist(['name', 'email', 'text', 'textarea', 'upload_area']),
                    v.description('Type of form field to use.'),
                    v.metadata({ examples: ['name'] }),
                  ),
                }),
              ),
            ),
            formDescription: v.pipe(
              v.string(),
              v.description('Set a description for the form that will be visible to recipients. '),
              v.metadata({ examples: ['Send your files'] }),
            ),
            submitButtonText: v.pipe(
              v.string(),
              v.description('Text to be displayed on the submission button.'),
              v.metadata({ examples: ['Send Files'] }),
            ),
            successMessage: v.pipe(
              v.string(),
              v.description('Text to be displayed when a recipient has submitted the form. '),
              v.metadata({ examples: ['Your files were uploaded'] }),
            ),
          }),
        ),
        v.description('CSS Styles of the form.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
