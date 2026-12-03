import { Hono } from 'hono'
import {
  getContactsHandler,
  postContactsHandler,
  getContactsAttributesHandler,
  putContactsAttributesAttributeCategoryAttributeNameHandler,
  postContactsAttributesAttributeCategoryAttributeNameHandler,
  deleteContactsAttributesAttributeCategoryAttributeNameHandler,
  deleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionHandler,
  postContactsBatchHandler,
  postContactsDoubleOptinConfirmationHandler,
  postContactsExportHandler,
  getContactsFoldersHandler,
  postContactsFoldersHandler,
  getContactsFoldersFolderIdHandler,
  putContactsFoldersFolderIdHandler,
  deleteContactsFoldersFolderIdHandler,
  getContactsFoldersFolderIdListsHandler,
  postContactsImportHandler,
  getContactsListsHandler,
  postContactsListsHandler,
  getContactsListsListIdHandler,
  putContactsListsListIdHandler,
  deleteContactsListsListIdHandler,
  getContactsListsListIdContactsHandler,
  postContactsListsListIdContactsAddHandler,
  postContactsListsListIdContactsRemoveHandler,
  getContactsSegmentsHandler,
  getContactsConsentGroupsHandler,
  postContactsConsentGroupsHandler,
  getContactsConsentGroupsIdHandler,
  putContactsConsentGroupsIdHandler,
  deleteContactsConsentGroupsIdHandler,
  getContactsIdentifierHandler,
  putContactsIdentifierHandler,
  deleteContactsIdentifierHandler,
  getContactsIdentifierCampaignStatsHandler,
} from '../routes'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    getContactsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts',
    postContactsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/attributes',
    getContactsAttributesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/contacts/attributes/:attributeCategory/:attributeName',
    putContactsAttributesAttributeCategoryAttributeNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/attributes/:attributeCategory/:attributeName',
    postContactsAttributesAttributeCategoryAttributeNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contacts/attributes/:attributeCategory/:attributeName',
    deleteContactsAttributesAttributeCategoryAttributeNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contacts/attributes/:attributeType/:multipleChoiceAttribute/:multipleChoiceAttributeOption',
    deleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/contacts/batch',
    postContactsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/doubleOptinConfirmation',
    postContactsDoubleOptinConfirmationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/export',
    postContactsExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/folders',
    getContactsFoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/folders',
    postContactsFoldersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/folders/:folderId',
    getContactsFoldersFolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/contacts/folders/:folderId',
    putContactsFoldersFolderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contacts/folders/:folderId',
    deleteContactsFoldersFolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/folders/:folderId/lists',
    getContactsFoldersFolderIdListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/import',
    postContactsImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/lists',
    getContactsListsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/lists',
    postContactsListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/lists/:listId',
    getContactsListsListIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/contacts/lists/:listId',
    putContactsListsListIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contacts/lists/:listId',
    deleteContactsListsListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/lists/:listId/contacts',
    getContactsListsListIdContactsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/lists/:listId/contacts/add',
    postContactsListsListIdContactsAddHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/lists/:listId/contacts/remove',
    postContactsListsListIdContactsRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/segments',
    getContactsSegmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/consent-groups',
    getContactsConsentGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/consent-groups',
    postContactsConsentGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/consent-groups/:id',
    getContactsConsentGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/contacts/consent-groups/:id',
    putContactsConsentGroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contacts/consent-groups/:id',
    deleteContactsConsentGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:identifier',
    getContactsIdentifierHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/contacts/:identifier',
    putContactsIdentifierHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contacts/:identifier',
    deleteContactsIdentifierHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:identifier/campaignStats',
    getContactsIdentifierCampaignStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
