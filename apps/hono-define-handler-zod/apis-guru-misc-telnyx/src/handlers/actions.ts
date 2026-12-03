import { Hono } from 'hono'
import {
  postActionsBulkTelephonyCredentialsHandler,
  deleteActionsBulkTelephonyCredentialsHandler,
  patchActionsBulkTelephonyCredentialsHandler,
  putActionsNetworkPreferencesSimCardsHandler,
  postActionsRegisterSimCardsHandler,
  postActionsActionTelephonyCredentialsHandler,
} from '../routes'

export const actionsHandler = new Hono()
  .post(
    '/actions/bulk/telephony_credentials',
    postActionsBulkTelephonyCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/actions/bulk/telephony_credentials',
    deleteActionsBulkTelephonyCredentialsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/actions/bulk/telephony_credentials',
    patchActionsBulkTelephonyCredentialsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/actions/network_preferences/sim_cards',
    putActionsNetworkPreferencesSimCardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/actions/register/sim_cards',
    postActionsRegisterSimCardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/actions/:action/telephony_credentials',
    postActionsActionTelephonyCredentialsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
