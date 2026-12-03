import { Elysia } from 'elysia'
import {
  EmailListSchema,
  EmailListAttributesSchema,
  EmailListCollectionResponseSchema,
  EmailListOwnerUserSchema,
  EmailListRelationshipsSchema,
  EmailListResponseSchema,
  EmptyResponseSchema,
  RelationshipDataSchema,
  UserSchema,
  UserAttributesSchema,
  UserPermissionsSchema,
} from '../../components/schemas'
import { EmailListsModel } from './model'

export const emailLists = new Elysia()
  .model({
    EmailList: EmailListSchema,
    EmailListAttributes: EmailListAttributesSchema,
    EmailListCollectionResponse: EmailListCollectionResponseSchema,
    EmailListOwnerUser: EmailListOwnerUserSchema,
    EmailListRelationships: EmailListRelationshipsSchema,
    EmailListResponse: EmailListResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    RelationshipData: RelationshipDataSchema,
    User: UserSchema,
    UserAttributes: UserAttributesSchema,
    UserPermissions: UserPermissionsSchema,
  })
  .get('/email-lists', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EmailListsModel.getEmailListsQuery,
    headers: EmailListsModel.getEmailListsHeaders,
    response: { 200: 'EmailListCollectionResponse' },
    detail: {
      tags: ['Email Lists'],
      summary: 'Get all email groups',
      description: 'List all email groups for authenticated user',
      operationId: 'getEmailLists',
    },
  })
  .post('/email-lists', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EmailListsModel.addEmailListHeaders,
    body: EmailListsModel.addEmailListBody,
    response: { 201: 'EmailListResponse' },
    detail: {
      tags: ['Email Lists'],
      summary: 'Create new email list',
      description:
        'Create a new email list. Among other things, email lists can be used to send files or share folders with a group of email addresses at once.',
      operationId: 'addEmailList',
    },
  })
  .get('/email-lists/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EmailListsModel.getEmailListByIdParams,
    query: EmailListsModel.getEmailListByIdQuery,
    headers: EmailListsModel.getEmailListByIdHeaders,
    response: { 200: 'EmailListResponse' },
    detail: {
      tags: ['Email Lists'],
      summary: 'Get individual email group',
      description:
        "Retrieve all the details of a specific email list including it's name, when it was created and all the email addresses that belong to the group.",
      operationId: 'getEmailListById',
    },
  })
  .delete('/email-lists/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmailListsModel.deleteEmailListByIdParams,
    headers: EmailListsModel.deleteEmailListByIdHeaders,
    response: { 200: 'EmptyResponse' },
    detail: {
      tags: ['Email Lists'],
      summary: 'Delete an email group with given id',
      description:
        'Permanently delete an email group. This action is not reversible. We recommend making a user confirm this action before sending the API call. ',
      operationId: 'deleteEmailListById',
    },
  })
  .patch('/email-lists/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmailListsModel.updateEmailListByIdParams,
    headers: EmailListsModel.updateEmailListByIdHeaders,
    body: EmailListsModel.updateEmailListByIdBody,
    response: { 200: 'EmailListResponse' },
    detail: {
      tags: ['Email Lists'],
      summary: 'Update an email group',
      description:
        'Add or remove emails from an email list that can be used to send and share files with groups. \n\n**Notes**\n\n*This call will **replace** your current email list in its entirety.* If you want to keep any existing emails on the list, be sure to submit the call with any current emails you want to keep on the list.  ',
      operationId: 'updateEmailListById',
    },
  })
