import { Hono } from 'hono'
import {
  getInstitutionsIndexHandler,
  getInstitutionsInstitutionIdIndexHandler,
  getInstitutionsInstitutionIdNodesIndexHandler,
  getInstitutionsInstitutionIdRegistrationsIndexHandler,
  getInstitutionsInstitutionIdUsersIndexHandler,
} from '../routes'

export const institutionsHandler = new Hono()
  .get(
    '/institutions/',
    getInstitutionsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/institutions/:institution_id/',
    getInstitutionsInstitutionIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/institutions/:institution_id/nodes/',
    getInstitutionsInstitutionIdNodesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/institutions/:institution_id/registrations/',
    getInstitutionsInstitutionIdRegistrationsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/institutions/:institution_id/users/',
    getInstitutionsInstitutionIdUsersIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
