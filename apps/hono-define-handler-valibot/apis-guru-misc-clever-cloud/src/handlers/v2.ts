import { Hono } from 'hono'
import {
  postV2ProvidersAddonMatomoResourcesHandler,
  deleteV2ProvidersAddonMatomoResourcesMatomoIdHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/providers/addon-matomo/resources',
    postV2ProvidersAddonMatomoResourcesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/providers/addon-matomo/resources/:matomoId',
    deleteV2ProvidersAddonMatomoResourcesMatomoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
