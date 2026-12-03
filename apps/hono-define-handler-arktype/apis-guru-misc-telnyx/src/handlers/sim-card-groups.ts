import { Hono } from 'hono'
import {
  getSimCardGroupsHandler,
  postSimCardGroupsHandler,
  getSimCardGroupsIdHandler,
  deleteSimCardGroupsIdHandler,
  patchSimCardGroupsIdHandler,
  postSimCardGroupsIdActionsRemovePrivateWirelessGatewayHandler,
  postSimCardGroupsIdActionsSetPrivateWirelessGatewayHandler,
} from '../routes'

export const simCardGroupsHandler = new Hono()
  .get(
    '/sim_card_groups',
    getSimCardGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sim_card_groups',
    postSimCardGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sim_card_groups/:id',
    getSimCardGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sim_card_groups/:id',
    deleteSimCardGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sim_card_groups/:id',
    patchSimCardGroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sim_card_groups/:id/actions/remove_private_wireless_gateway',
    postSimCardGroupsIdActionsRemovePrivateWirelessGatewayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sim_card_groups/:id/actions/set_private_wireless_gateway',
    postSimCardGroupsIdActionsSetPrivateWirelessGatewayHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
