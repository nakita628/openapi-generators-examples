import { Hono } from 'hono'
import {
  getSimCardsHandler,
  postSimCardsActionsValidateRegistrationCodesHandler,
  getSimCardsIdHandler,
  deleteSimCardsIdHandler,
  patchSimCardsIdHandler,
  postSimCardsIdActionsDisableHandler,
  postSimCardsIdActionsEnableHandler,
  postSimCardsIdActionsSetStandbyHandler,
  getSimCardsSimCardIdNetworkPreferencesHandler,
  putSimCardsSimCardIdNetworkPreferencesHandler,
  deleteSimCardsSimCardIdNetworkPreferencesHandler,
  getSimCardsSimCardIdPublicIpHandler,
  postSimCardsSimCardIdPublicIpHandler,
  deleteSimCardsSimCardIdPublicIpHandler,
  getSimCardsSimCardIdWirelessConnectivityLogsHandler,
} from '../routes'

export const simCardsHandler = new Hono()
  .get(
    '/sim_cards',
    getSimCardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sim_cards/actions/validate_registration_codes',
    postSimCardsActionsValidateRegistrationCodesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sim_cards/:id',
    getSimCardsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sim_cards/:id',
    deleteSimCardsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sim_cards/:id',
    patchSimCardsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sim_cards/:id/actions/disable',
    postSimCardsIdActionsDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sim_cards/:id/actions/enable',
    postSimCardsIdActionsEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sim_cards/:id/actions/set_standby',
    postSimCardsIdActionsSetStandbyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sim_cards/:sim_card_id/network_preferences',
    getSimCardsSimCardIdNetworkPreferencesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sim_cards/:sim_card_id/network_preferences',
    putSimCardsSimCardIdNetworkPreferencesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sim_cards/:sim_card_id/network_preferences',
    deleteSimCardsSimCardIdNetworkPreferencesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sim_cards/:sim_card_id/public_ip',
    getSimCardsSimCardIdPublicIpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sim_cards/:sim_card_id/public_ip',
    postSimCardsSimCardIdPublicIpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sim_cards/:sim_card_id/public_ip',
    deleteSimCardsSimCardIdPublicIpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sim_cards/:sim_card_id/wireless_connectivity_logs',
    getSimCardsSimCardIdWirelessConnectivityLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
