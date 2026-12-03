import { Hono } from 'hono'
import {
  getOrganisationHandler,
  getOrganisationActionsHandler,
  getOrganisationOrganisationIDCISSettingsHandler,
} from '../routes'

export const organisationHandler = new Hono()
  .get(
    '/Organisation',
    getOrganisationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Organisation/Actions',
    getOrganisationActionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Organisation/:OrganisationID/CISSettings',
    getOrganisationOrganisationIDCISSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
