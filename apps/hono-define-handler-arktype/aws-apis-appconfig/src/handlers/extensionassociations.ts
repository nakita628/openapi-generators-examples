import { Hono } from 'hono'
import {
  getExtensionassociationsHandler,
  postExtensionassociationsHandler,
  getExtensionassociationsExtensionAssociationIdHandler,
  deleteExtensionassociationsExtensionAssociationIdHandler,
  patchExtensionassociationsExtensionAssociationIdHandler,
} from '../routes'

export const extensionassociationsHandler = new Hono()
  .get(
    '/extensionassociations',
    getExtensionassociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extensionassociations',
    postExtensionassociationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extensionassociations/:ExtensionAssociationId',
    getExtensionassociationsExtensionAssociationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extensionassociations/:ExtensionAssociationId',
    deleteExtensionassociationsExtensionAssociationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extensionassociations/:ExtensionAssociationId',
    patchExtensionassociationsExtensionAssociationIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
