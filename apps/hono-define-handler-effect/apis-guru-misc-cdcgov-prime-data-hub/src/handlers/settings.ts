import { Hono } from 'hono'
import {
  getSettingsOrganizationsHandler,
  headSettingsOrganizationsHandler,
  getSettingsOrganizationsOrganizationNameHandler,
  putSettingsOrganizationsOrganizationNameHandler,
  deleteSettingsOrganizationsOrganizationNameHandler,
  getSettingsOrganizationsOrganizationNameReceiversHandler,
  getSettingsOrganizationsOrganizationNameReceiversReceiverNameHandler,
  putSettingsOrganizationsOrganizationNameReceiversReceiverNameHandler,
  deleteSettingsOrganizationsOrganizationNameReceiversReceiverNameHandler,
  getSettingsOrganizationsOrganizationNameSendersHandler,
  getSettingsOrganizationsOrganizationNameSendersSenderNameHandler,
  putSettingsOrganizationsOrganizationNameSendersSenderNameHandler,
  deleteSettingsOrganizationsOrganizationNameSendersSenderNameHandler,
} from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings/organizations',
    getSettingsOrganizationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/settings/organizations',
    headSettingsOrganizationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/organizations/:organizationName',
    getSettingsOrganizationsOrganizationNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/settings/organizations/:organizationName',
    putSettingsOrganizationsOrganizationNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/settings/organizations/:organizationName',
    deleteSettingsOrganizationsOrganizationNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/organizations/:organizationName/receivers',
    getSettingsOrganizationsOrganizationNameReceiversHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    getSettingsOrganizationsOrganizationNameReceiversReceiverNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    putSettingsOrganizationsOrganizationNameReceiversReceiverNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    deleteSettingsOrganizationsOrganizationNameReceiversReceiverNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/settings/organizations/:organizationName/senders',
    getSettingsOrganizationsOrganizationNameSendersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/organizations/:organizationName/senders/:senderName',
    getSettingsOrganizationsOrganizationNameSendersSenderNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/settings/organizations/:organizationName/senders/:senderName',
    putSettingsOrganizationsOrganizationNameSendersSenderNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/settings/organizations/:organizationName/senders/:senderName',
    deleteSettingsOrganizationsOrganizationNameSendersSenderNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
