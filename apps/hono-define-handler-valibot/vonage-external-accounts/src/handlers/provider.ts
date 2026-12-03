import { Hono } from 'hono'
import {
  postProviderExternalIdApplicationsHandler,
  deleteProviderExternalIdApplicationsApplicationIdHandler,
} from '../routes'

export const providerHandler = new Hono()
  .post(
    '/:provider/:external_id/applications',
    postProviderExternalIdApplicationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:provider/:external_id/applications/:application_id',
    deleteProviderExternalIdApplicationsApplicationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
