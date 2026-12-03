import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const formsHandler = new Hono()
  .get(
    '/forms',
    tbValidator(
      'query',
      Type.Object({ shareHash: Type.String(), include: Type.Optional(Type.Literal('share')) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/entries/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/forms/entries/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['share'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/forms/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          cssStyles: Type.Optional(
            Type.String({
              examples: [
                '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}     ',
              ],
            }),
          ),
          elements: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Integer({
                    description:
                      "ID of the form element. If you're adding a new element to the form, do not include this field.",
                    examples: [123],
                  }),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'Name of the form element.',
                    examples: ['Your name'],
                  }),
                ),
                order: Type.Optional(
                  Type.Integer({
                    description:
                      'The order the fields will be displayed to the recipient. Starts at 0. ',
                    examples: [0],
                  }),
                ),
                settings: Type.Optional(
                  Type.Object({
                    isRequired: Type.Optional(
                      Type.Boolean({
                        description: 'True is the form element is required for submission. ',
                        examples: [true],
                      }),
                    ),
                    senderEmail: Type.Optional(Type.Boolean({ examples: [false] })),
                    useAsFolderName: Type.Optional(
                      Type.Boolean({
                        description:
                          'True if the submitted response should be used as the name for the new folder. ',
                        examples: [false],
                      }),
                    ),
                  }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('name'),
                      Type.Literal('email'),
                      Type.Literal('text'),
                      Type.Literal('textarea'),
                      Type.Literal('upload_area'),
                    ],
                    { description: 'Type of form field to use.', examples: ['name'] },
                  ),
                ),
              }),
            ),
          ),
          formDescription: Type.Optional(
            Type.String({
              description: 'Set a description for the form that will be visible to recipients. ',
              examples: ['Send your files'],
            }),
          ),
          submitButtonText: Type.Optional(
            Type.String({
              description: 'Text to be displayed on the submission button.',
              examples: ['Send Files'],
            }),
          ),
          successMessage: Type.Optional(
            Type.String({
              description: 'Text to be displayed when a recipient has submitted the form. ',
              examples: ['Your files were uploaded'],
            }),
          ),
        },
        { description: 'CSS Styles of the form.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
