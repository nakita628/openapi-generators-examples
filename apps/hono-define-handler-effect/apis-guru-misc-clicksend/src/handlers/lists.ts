import { Hono } from 'hono'
import {
  getListsHandler,
  postListsHandler,
  putListsFromListIdContactsContactIdToListIdHandler,
  getListsListIdHandler,
  putListsListIdHandler,
  deleteListsListIdHandler,
  getListsListIdContactsHandler,
  postListsListIdContactsHandler,
  getListsListIdContactsContactIdHandler,
  putListsListIdContactsContactIdHandler,
  deleteListsListIdContactsContactIdHandler,
  getListsListIdExportFilenameFilenameHandler,
  postListsListIdImportHandler,
  postListsListIdImportCsvPreviewHandler,
  getListsListIdImportFieldsHandler,
  putListsListIdRemoveDuplicatesHandler,
  putListsListIdRemoveOptedOutContactsOptOutListIdHandler,
} from '../routes'

export const listsHandler = new Hono()
  .get(
    '/lists',
    getListsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lists',
    postListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:from_list_id/contacts/:contact_id/:to_list_id',
    putListsFromListIdContactsContactIdToListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:list_id',
    getListsListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:list_id',
    putListsListIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/lists/:list_id',
    deleteListsListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:list_id/contacts',
    getListsListIdContactsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lists/:list_id/contacts',
    postListsListIdContactsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:list_id/contacts/:contact_id',
    getListsListIdContactsContactIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:list_id/contacts/:contact_id',
    putListsListIdContactsContactIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/lists/:list_id/contacts/:contact_id',
    deleteListsListIdContactsContactIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:list_id/export?filename=:filename',
    getListsListIdExportFilenameFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lists/:list_id/import',
    postListsListIdImportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lists/:list_id/import-csv-preview',
    postListsListIdImportCsvPreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:list_id/import-fields',
    getListsListIdImportFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:list_id/remove-duplicates',
    putListsListIdRemoveDuplicatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:list_id/remove-opted-out-contacts/:opt_out_list_id',
    putListsListIdRemoveOptedOutContactsOptOutListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
