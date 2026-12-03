import { Hono } from 'hono'
import { postDirectoriesDirectoryIdMailinglistsMailingListIdContactsHandler } from '../routes'

export const directoriesHandler = new Hono().post(
  '/directories/:DirectoryId/mailinglists/:MailingListId/contacts',
  postDirectoriesDirectoryIdMailinglistsMailingListIdContactsHandler(
    async (c, { param, json }) => { throw new Error('Not implemented') },
  ),
)
