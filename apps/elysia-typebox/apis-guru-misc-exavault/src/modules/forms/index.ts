import { Elysia } from 'elysia'
import {
  AccessModeSchema,
  EmptyResponseSchema,
  FormSchema,
  FormAttributesSchema,
  FormEntrySchema,
  FormEntryFieldSchema,
  FormEntryResponseSchema,
  FormFieldSchema,
  FormResponseSchema,
  ShareSchema,
  ShareAttributesSchema,
  ShareMessageSchema,
  ShareRecipientSchema,
} from '../../components/schemas'
import { FormsModel } from './model'

export const forms = new Elysia()
  .model({
    AccessMode: AccessModeSchema,
    EmptyResponse: EmptyResponseSchema,
    Form: FormSchema,
    FormAttributes: FormAttributesSchema,
    FormEntry: FormEntrySchema,
    FormEntryField: FormEntryFieldSchema,
    FormEntryResponse: FormEntryResponseSchema,
    FormField: FormFieldSchema,
    FormResponse: FormResponseSchema,
    Share: ShareSchema,
    ShareAttributes: ShareAttributesSchema,
    ShareMessage: ShareMessageSchema,
    ShareRecipient: ShareRecipientSchema,
  })
  .get('/forms', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FormsModel.getFormByShareHashQuery,
    headers: FormsModel.getFormByShareHashHeaders,
    response: { 200: 'FormResponse' },
    detail: {
      tags: ['Form'],
      summary: 'Get receive folder form settings',
      description:
        'Get the information for the [file upload form](/docs/account/05-file-sharing/05-form-builder) assigned to a [receive folder](/docs/account/05-file-sharing/04-receive-folders) by its shareHash. The form details will return all the input field settings and the CSS for the form.\n\nUse the `include` parameter (with the value **share**) to also get the details of the associated receive folder.\n\n**Note**\n\n- If you prefer to find a form by its ID, you can use the [GET /forms/{id}](#operation/getFormById) endpoint instead. \n',
      operationId: 'getFormByShareHash',
    },
  })
  .get('/forms/entries/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: FormsModel.getFormEntriesParams,
    query: FormsModel.getFormEntriesQuery,
    headers: FormsModel.getFormEntriesHeaders,
    response: { 200: 'FormEntryResponse' },
    detail: {
      tags: ['Form'],
      summary: 'Get form data entries for a receive',
      description:
        'Returns the form data entries for a specific form for a receive. Optional parameters can be included in the call to manage larger data sets.\n',
      operationId: 'getFormEntries',
    },
  })
  .delete('/forms/entries/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FormsModel.deleteFormMessageByIdParams,
    headers: FormsModel.deleteFormMessageByIdHeaders,
    response: { 200: 'EmptyResponse' },
    detail: {
      tags: ['Form'],
      summary: 'Delete a receive form submission',
      description:
        'Deletes a form submission entry, which represents one time that a visitor filled out the form and uploaded files. This deletes only the record of the submission (the date, the values entered in the form and the names of the files uploaded by the visitor).The share and any associated file resources will not be deleted by this. \n\n**Notes**:\n\n- Use the [GET /form/entries/{formId}](#operation/getFormMessageById) to list the submissions and obtain the ID of the entry you want to delete\n- You must have the [DeleteFormData permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) in order to use this operation\n- It is not possible to un-delete data that is removed in this way\n',
      operationId: 'deleteFormMessageById',
    },
  })
  .get('/forms/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: FormsModel.getFormByIdParams,
    query: FormsModel.getFormByIdQuery,
    headers: FormsModel.getFormByIdHeaders,
    response: { 200: 'FormResponse' },
    detail: {
      tags: ['Form'],
      summary: 'Get receive folder form by Id',
      description:
        'Returns the [file upload form](/docs/account/05-file-sharing/05-form-builder) assigned to a [receive folder](/docs/account/05-file-sharing/04-receive-folders). The form details will return all the input fields and their settings. \n\nUse the `include` parameter (with the value **share**) to also retrieve the details of the associated receive folder. \n\n**Note**\n\nIf you prefer to find a form by its shareHash, you can use the [GET /forms](#operation/getFormByShareHash) endpoint instead. \n',
      operationId: 'getFormById',
    },
  })
  .patch('/forms/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FormsModel.updateFormByIdParams,
    headers: FormsModel.updateFormByIdHeaders,
    body: FormsModel.updateFormByIdBody,
    response: { 200: 'FormResponse' },
    detail: {
      tags: ['Form'],
      summary: 'Updates a form with given parameters',
      description:
        "Add, update, or delete a form's parameters. This will alter how your users/customers will see and interact with the form when sending you files. \n\n**Notes**\n\n*This call will **replace** your current form in its entirety.* If you want to keep any existing elements unchanged, be sure to submit the call with an element's current settings to preserve them.                          ",
      operationId: 'updateFormById',
    },
  })
