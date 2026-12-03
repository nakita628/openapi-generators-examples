import { Hono } from 'hono'
import {
  getContactsHandler,
  putContactsHandler,
  postContactsHandler,
  getContactsContactNumberHandler,
  getContactsContactIDHandler,
  postContactsContactIDHandler,
  getContactsContactIDAttachmentsHandler,
  getContactsContactIDAttachmentsAttachmentIDHandler,
  getContactsContactIDAttachmentsFileNameHandler,
  putContactsContactIDAttachmentsFileNameHandler,
  postContactsContactIDAttachmentsFileNameHandler,
  getContactsContactIDCISSettingsHandler,
  getContactsContactIDHistoryHandler,
  putContactsContactIDHistoryHandler,
} from '../routes'

export const contactsHandler = new Hono()
  .get(
    '/Contacts',
    getContactsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Contacts',
    putContactsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Contacts',
    postContactsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Contacts/:ContactNumber',
    getContactsContactNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Contacts/:ContactID',
    getContactsContactIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Contacts/:ContactID',
    postContactsContactIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Contacts/:ContactID/Attachments',
    getContactsContactIDAttachmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Contacts/:ContactID/Attachments/:AttachmentID',
    getContactsContactIDAttachmentsAttachmentIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Contacts/:ContactID/Attachments/:FileName',
    getContactsContactIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Contacts/:ContactID/Attachments/:FileName',
    putContactsContactIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Contacts/:ContactID/Attachments/:FileName',
    postContactsContactIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Contacts/:ContactID/CISSettings',
    getContactsContactIDCISSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Contacts/:ContactID/History',
    getContactsContactIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Contacts/:ContactID/History',
    putContactsContactIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
