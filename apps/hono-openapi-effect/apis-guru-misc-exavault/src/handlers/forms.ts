import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { EmptyResponseSchema, FormEntryResponseSchema, FormResponseSchema } from '../components'

export const formsHandler = new Hono()
  .get(
    '/forms',
    describeRoute({
      description:
        'Get the information for the [file upload form](/docs/account/05-file-sharing/05-form-builder) assigned to a [receive folder](/docs/account/05-file-sharing/04-receive-folders) by its shareHash. The form details will return all the input field settings and the CSS for the form.\n\nUse the `include` parameter (with the value **share**) to also get the details of the associated receive folder.\n\n**Note**\n\n- If you prefer to find a form by its ID, you can use the [GET /forms/{id}](#operation/getFormById) endpoint instead. \n',
      operationId: 'getFormByShareHash',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    cssStyles:
                      '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}',
                    elements: [
                      {
                        id: 2329,
                        name: 'Your Name',
                        order: 0,
                        settings: {
                          description: null,
                          isRequired: false,
                          senderEmail: false,
                          useAsFolderName: false,
                          width: 1,
                        },
                        type: 'name',
                      },
                      {
                        id: 2331,
                        name: 'Email Address',
                        order: 1,
                        settings: {
                          description: null,
                          isRequired: true,
                          senderEmail: false,
                          useAsFolderName: true,
                          width: 1,
                        },
                        type: 'email',
                      },
                      {
                        id: 2333,
                        name: 'Subject',
                        order: 2,
                        settings: {
                          description: null,
                          isRequired: true,
                          senderEmail: false,
                          useAsFolderName: false,
                          width: 1,
                        },
                        type: 'text',
                      },
                      {
                        id: 2335,
                        name: 'Message',
                        order: 3,
                        settings: {
                          description: null,
                          isRequired: false,
                          senderEmail: false,
                          useAsFolderName: false,
                          width: 1,
                        },
                        type: 'textarea',
                      },
                      {
                        id: 2337,
                        name: 'Upload Area',
                        order: 4,
                        settings: {
                          description: null,
                          isRequired: false,
                          senderEmail: false,
                          useAsFolderName: false,
                          width: 1,
                        },
                        type: 'upload_area',
                      },
                    ],
                    formDescription: null,
                    submitButtonText: 'Send Files',
                    successMessage: 'Your files were uploaded',
                  },
                  id: 459,
                  relationships: { share: { data: { id: 1581, type: 'share' } } },
                  type: 'form',
                },
                included: [
                  {
                    attributes: {
                      accessDescription: 'Receive folder',
                      accessMode: { delete: false, download: false, modify: false, upload: true },
                      assets: ['HomeTest'],
                      created: '2020-07-30T06:24:33-07:00',
                      embed: false,
                      expiration: null,
                      expired: false,
                      fileDropCreateFolders: false,
                      formId: 459,
                      hasNotification: true,
                      hasPassword: false,
                      hash: '1a6-eel4wett',
                      inherited: null,
                      messages: [],
                      modified: '2020-07-30T06:27:12-07:00',
                      name: 'HomeTest',
                      ownerHash: '1a6-eel4wegt-9t0xc3jb',
                      paths: ['/HomeTest'],
                      public: true,
                      recipients: [],
                      requireEmail: false,
                      resent: null,
                      status: 1,
                      trackingStatus: null,
                      type: 'receive',
                    },
                    id: 1581,
                    type: 'share',
                  },
                ],
                responseStatus: 200,
              },
              schema: resolver(Schema.toStandardSchemaV1(FormResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Get receive folder form settings',
      tags: ['Form'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shareHash: Schema.String,
          include: Schema.optionalKey(Schema.Literal('share')),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/entries/:id',
    describeRoute({
      description:
        'Returns the form data entries for a specific form for a receive. Optional parameters can be included in the call to manage larger data sets.\n',
      operationId: 'getFormEntries',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    attributes: {
                      created: '2020-09-15T05:36:41-07:00',
                      fields: [{ name: 'Email Address', order: 1, value: 'test451@example.com' }],
                      modified: '2020-09-16T05:36:44-07:00',
                      paths: [
                        '/example/test451@example.com/1.csv',
                        '/example/test451@example.com/2.csv',
                      ],
                      status: 'completed',
                    },
                    id: 320721,
                    type: 'formEntry',
                  },
                  {
                    attributes: {
                      created: '2020-09-16T05:36:41-07:00',
                      fields: [{ name: 'Email Address', order: 1, value: 'test455@example.com' }],
                      modified: '2020-09-17T05:36:44-07:00',
                      paths: [
                        '/example/test455@example.com/1.csv',
                        '/example/test455@example.com/2.csv',
                      ],
                      status: 'completed',
                    },
                    id: 32021,
                    type: 'formEntry',
                  },
                ],
                responseStatus: 200,
                returnedResults: 2,
                totalResults: 2,
              },
              schema: resolver(Schema.toStandardSchemaV1(FormEntryResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Get form data entries for a receive',
      tags: ['Form'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/forms/entries/:id',
    describeRoute({
      description:
        'Deletes a form submission entry, which represents one time that a visitor filled out the form and uploaded files. This deletes only the record of the submission (the date, the values entered in the form and the names of the files uploaded by the visitor).The share and any associated file resources will not be deleted by this. \n\n**Notes**:\n\n- Use the [GET /form/entries/{formId}](#operation/getFormMessageById) to list the submissions and obtain the ID of the entry you want to delete\n- You must have the [DeleteFormData permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) in order to use this operation\n- It is not possible to un-delete data that is removed in this way\n',
      operationId: 'deleteFormMessageById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { data: [], responseStatus: 200 },
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Delete a receive form submission',
      tags: ['Form'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/:id',
    describeRoute({
      description:
        'Returns the [file upload form](/docs/account/05-file-sharing/05-form-builder) assigned to a [receive folder](/docs/account/05-file-sharing/04-receive-folders). The form details will return all the input fields and their settings. \n\nUse the `include` parameter (with the value **share**) to also retrieve the details of the associated receive folder. \n\n**Note**\n\nIf you prefer to find a form by its shareHash, you can use the [GET /forms](#operation/getFormByShareHash) endpoint instead. \n',
      operationId: 'getFormById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    cssStyles:
                      '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}',
                    elements: [
                      {
                        id: 2329,
                        name: 'Your Name',
                        order: 0,
                        settings: {
                          description: null,
                          isRequired: false,
                          senderEmail: false,
                          useAsFolderName: false,
                          width: 1,
                        },
                        type: 'name',
                      },
                      {
                        id: 2331,
                        name: 'Email Address',
                        order: 1,
                        settings: {
                          description: null,
                          isRequired: true,
                          senderEmail: false,
                          useAsFolderName: true,
                          width: 1,
                        },
                        type: 'email',
                      },
                      {
                        id: 2333,
                        name: 'Subject',
                        order: 2,
                        settings: {
                          description: null,
                          isRequired: true,
                          senderEmail: false,
                          useAsFolderName: false,
                          width: 1,
                        },
                        type: 'text',
                      },
                      {
                        id: 2335,
                        name: 'Message',
                        order: 3,
                        settings: {
                          description: null,
                          isRequired: false,
                          senderEmail: false,
                          useAsFolderName: false,
                          width: 1,
                        },
                        type: 'textarea',
                      },
                      {
                        id: 2337,
                        name: 'Upload Area',
                        order: 4,
                        settings: {
                          description: null,
                          isRequired: false,
                          senderEmail: false,
                          useAsFolderName: false,
                          width: 1,
                        },
                        type: 'upload_area',
                      },
                    ],
                    formDescription: 'test test',
                    submitButtonText: 'Send Files',
                    successMessage: 'Your files were uploaded',
                  },
                  id: 459,
                  relationships: { share: { data: { id: 1581, type: 'share' } } },
                  type: 'form',
                },
                included: [
                  {
                    attributes: {
                      accessDescription: 'Receive folder',
                      accessMode: { delete: false, download: false, modify: false, upload: true },
                      assets: ['HomeTest'],
                      created: '2020-07-30T06:24:33-07:00',
                      embed: false,
                      expiration: null,
                      expired: false,
                      fileDropCreateFolders: false,
                      formId: 459,
                      hasNotification: true,
                      hasPassword: false,
                      hash: '1a6-eel4nxrt',
                      inherited: null,
                      messages: [],
                      modified: '2020-07-30T07:39:42-07:00',
                      name: 'HomeTest',
                      ownerHash: '1a6-eel4nxrt-9t0xc3jb',
                      paths: ['/HomeTest'],
                      public: true,
                      recipients: [],
                      requireEmail: false,
                      resent: null,
                      status: 1,
                      trackingStatus: null,
                      type: 'receive',
                    },
                    id: 1581,
                    type: 'share',
                  },
                ],
                responseStatus: 200,
              },
              schema: resolver(Schema.toStandardSchemaV1(FormResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Get receive folder form by Id',
      tags: ['Form'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['share'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/forms/:id',
    describeRoute({
      description:
        "Add, update, or delete a form's parameters. This will alter how your users/customers will see and interact with the form when sending you files. \n\n**Notes**\n\n*This call will **replace** your current form in its entirety.* If you want to keep any existing elements unchanged, be sure to submit the call with an element's current settings to preserve them.                          ",
      operationId: 'updateFormById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    cssStyles: null,
                    elements: [
                      {
                        id: 2351,
                        name: 'rename test',
                        order: 0,
                        settings: {
                          description: 'this is a description test',
                          isRequired: 'true',
                          senderEmail: false,
                          useAsFolderName: 'false',
                          width: '1',
                        },
                        type: 'name',
                      },
                      {
                        id: 2331,
                        name: 'Email Address',
                        order: 1,
                        settings: {
                          description: null,
                          isRequired: true,
                          senderEmail: false,
                          useAsFolderName: false,
                          width: 1,
                        },
                        type: 'email',
                      },
                      {
                        id: 2333,
                        name: 'Subject',
                        order: 2,
                        settings: {
                          description: null,
                          isRequired: true,
                          senderEmail: false,
                          useAsFolderName: false,
                          width: 1,
                        },
                        type: 'text',
                      },
                      {
                        id: 2335,
                        name: 'Message',
                        order: 3,
                        settings: {
                          description: null,
                          isRequired: false,
                          senderEmail: false,
                          useAsFolderName: false,
                          width: 1,
                        },
                        type: 'textarea',
                      },
                      {
                        id: 2337,
                        name: 'Upload Area',
                        order: 4,
                        settings: {
                          description: null,
                          isRequired: false,
                          senderEmail: false,
                          useAsFolderName: false,
                          width: 1,
                        },
                        type: 'upload_area',
                      },
                    ],
                    formDescription: 'hello world',
                    submitButtonText: 'goodbye world',
                    successMessage: 'thank you',
                  },
                  id: 459,
                  relationships: { share: { data: { id: 1581, type: 'share' } } },
                  type: 'form',
                },
                included: [],
                responseStatus: 200,
              },
              schema: resolver(Schema.toStandardSchemaV1(FormResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Updates a form with given parameters',
      tags: ['Form'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cssStyles: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}     ',
              ],
            }),
          ),
          elements: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      "ID of the form element. If you're adding a new element to the form, do not include this field.",
                    jsonSchemaExamples: [123],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the form element.',
                    jsonSchemaExamples: ['Your name'],
                  }),
                ),
                order: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The order the fields will be displayed to the recipient. Starts at 0. ',
                    jsonSchemaExamples: [0],
                  }),
                ),
                settings: Schema.optionalKey(
                  Schema.Struct({
                    isRequired: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True is the form element is required for submission. ',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                    senderEmail: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    useAsFolderName: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'True if the submitted response should be used as the name for the new folder. ',
                        jsonSchemaExamples: [false],
                      }),
                    ),
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['name', 'email', 'text', 'textarea', 'upload_area']).annotate({
                    description: 'Type of form field to use.',
                    jsonSchemaExamples: ['name'],
                  }),
                ),
              }),
            ),
          ),
          formDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Set a description for the form that will be visible to recipients. ',
              jsonSchemaExamples: ['Send your files'],
            }),
          ),
          submitButtonText: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Text to be displayed on the submission button.',
              jsonSchemaExamples: ['Send Files'],
            }),
          ),
          successMessage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Text to be displayed when a recipient has submitted the form. ',
              jsonSchemaExamples: ['Your files were uploaded'],
            }),
          ),
        }).annotate({ description: 'CSS Styles of the form.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
