import { t, type UnwrapSchema } from 'elysia'

export const FormsModel = {
  getFormByShareHashQuery: t.Object({
    shareHash: t.String(),
    include: t.Optional(t.Literal('share')),
  }),
  getFormByShareHashHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  getFormEntriesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getFormEntriesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getFormEntriesHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  deleteFormMessageByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteFormMessageByIdHeaders: t.Object({
    'ev-api-key': t.String(),
    'ev-access-token': t.String(),
  }),
  getFormByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getFormByIdQuery: t.Object({ include: t.Optional(t.String({ example: 'share' })) }),
  getFormByIdHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  updateFormByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  updateFormByIdHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  updateFormByIdBody: t.Object(
    {
      cssStyles: t.Optional(
        t.String({
          example:
            '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}     ',
        }),
      ),
      elements: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 123,
                description:
                  "ID of the form element. If you're adding a new element to the form, do not include this field.",
              }),
            ),
            name: t.Optional(
              t.String({ example: 'Your name', description: 'Name of the form element.' }),
            ),
            order: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 0,
                description:
                  'The order the fields will be displayed to the recipient. Starts at 0. ',
              }),
            ),
            settings: t.Optional(
              t.Object({
                isRequired: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'True is the form element is required for submission. ',
                  }),
                ),
                senderEmail: t.Optional(t.Boolean({ example: false })),
                useAsFolderName: t.Optional(
                  t.Boolean({
                    example: false,
                    description:
                      'True if the submitted response should be used as the name for the new folder. ',
                  }),
                ),
              }),
            ),
            type: t.Optional(
              t.UnionEnum(['name', 'email', 'text', 'textarea', 'upload_area'], {
                example: 'name',
                description: 'Type of form field to use.',
                default: undefined,
              }),
            ),
          }),
        ),
      ),
      formDescription: t.Optional(
        t.String({
          example: 'Send your files',
          description: 'Set a description for the form that will be visible to recipients. ',
        }),
      ),
      submitButtonText: t.Optional(
        t.String({
          example: 'Send Files',
          description: 'Text to be displayed on the submission button.',
        }),
      ),
      successMessage: t.Optional(
        t.String({
          example: 'Your files were uploaded',
          description: 'Text to be displayed when a recipient has submitted the form. ',
        }),
      ),
    },
    { title: 'UpdateFormByIdRequestBody', description: 'CSS Styles of the form.' },
  ),
} as const

export type FormsModel = { [k in keyof typeof FormsModel]: UnwrapSchema<(typeof FormsModel)[k]> }
