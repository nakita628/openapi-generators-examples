import { Hono } from 'hono'
import {
  getDataSourcesAristaSwitchesHandler,
  postDataSourcesAristaSwitchesHandler,
  getDataSourcesAristaSwitchesIdHandler,
  putDataSourcesAristaSwitchesIdHandler,
  deleteDataSourcesAristaSwitchesIdHandler,
  postDataSourcesAristaSwitchesIdDisableHandler,
  postDataSourcesAristaSwitchesIdEnableHandler,
  getDataSourcesAristaSwitchesIdSnmpConfigHandler,
  putDataSourcesAristaSwitchesIdSnmpConfigHandler,
  getDataSourcesBrocadeSwitchesHandler,
  postDataSourcesBrocadeSwitchesHandler,
  getDataSourcesBrocadeSwitchesIdHandler,
  putDataSourcesBrocadeSwitchesIdHandler,
  deleteDataSourcesBrocadeSwitchesIdHandler,
  postDataSourcesBrocadeSwitchesIdDisableHandler,
  postDataSourcesBrocadeSwitchesIdEnableHandler,
  getDataSourcesBrocadeSwitchesIdSnmpConfigHandler,
  putDataSourcesBrocadeSwitchesIdSnmpConfigHandler,
  getDataSourcesCheckpointFirewallsHandler,
  postDataSourcesCheckpointFirewallsHandler,
  getDataSourcesCheckpointFirewallsIdHandler,
  putDataSourcesCheckpointFirewallsIdHandler,
  deleteDataSourcesCheckpointFirewallsIdHandler,
  postDataSourcesCheckpointFirewallsIdDisableHandler,
  postDataSourcesCheckpointFirewallsIdEnableHandler,
  getDataSourcesCiscoSwitchesHandler,
  postDataSourcesCiscoSwitchesHandler,
  getDataSourcesCiscoSwitchesIdHandler,
  putDataSourcesCiscoSwitchesIdHandler,
  deleteDataSourcesCiscoSwitchesIdHandler,
  postDataSourcesCiscoSwitchesIdDisableHandler,
  postDataSourcesCiscoSwitchesIdEnableHandler,
  getDataSourcesCiscoSwitchesIdSnmpConfigHandler,
  putDataSourcesCiscoSwitchesIdSnmpConfigHandler,
  getDataSourcesDellSwitchesHandler,
  postDataSourcesDellSwitchesHandler,
  getDataSourcesDellSwitchesIdHandler,
  putDataSourcesDellSwitchesIdHandler,
  deleteDataSourcesDellSwitchesIdHandler,
  postDataSourcesDellSwitchesIdDisableHandler,
  postDataSourcesDellSwitchesIdEnableHandler,
  getDataSourcesDellSwitchesIdSnmpConfigHandler,
  putDataSourcesDellSwitchesIdSnmpConfigHandler,
  getDataSourcesHpovManagersHandler,
  postDataSourcesHpovManagersHandler,
  getDataSourcesHpovManagersIdHandler,
  putDataSourcesHpovManagersIdHandler,
  deleteDataSourcesHpovManagersIdHandler,
  postDataSourcesHpovManagersIdDisableHandler,
  postDataSourcesHpovManagersIdEnableHandler,
  getDataSourcesHpvcManagersHandler,
  postDataSourcesHpvcManagersHandler,
  getDataSourcesHpvcManagersIdHandler,
  putDataSourcesHpvcManagersIdHandler,
  deleteDataSourcesHpvcManagersIdHandler,
  postDataSourcesHpvcManagersIdDisableHandler,
  postDataSourcesHpvcManagersIdEnableHandler,
  getDataSourcesJuniperSwitchesHandler,
  postDataSourcesJuniperSwitchesHandler,
  getDataSourcesJuniperSwitchesIdHandler,
  putDataSourcesJuniperSwitchesIdHandler,
  deleteDataSourcesJuniperSwitchesIdHandler,
  postDataSourcesJuniperSwitchesIdDisableHandler,
  postDataSourcesJuniperSwitchesIdEnableHandler,
  getDataSourcesJuniperSwitchesIdSnmpConfigHandler,
  putDataSourcesJuniperSwitchesIdSnmpConfigHandler,
  getDataSourcesNsxvManagersHandler,
  postDataSourcesNsxvManagersHandler,
  getDataSourcesNsxvManagersIdHandler,
  putDataSourcesNsxvManagersIdHandler,
  deleteDataSourcesNsxvManagersIdHandler,
  getDataSourcesNsxvManagersIdControllerClusterHandler,
  putDataSourcesNsxvManagersIdControllerClusterHandler,
  postDataSourcesNsxvManagersIdDisableHandler,
  postDataSourcesNsxvManagersIdEnableHandler,
  getDataSourcesPanoramaFirewallsHandler,
  postDataSourcesPanoramaFirewallsHandler,
  getDataSourcesPanoramaFirewallsIdHandler,
  putDataSourcesPanoramaFirewallsIdHandler,
  deleteDataSourcesPanoramaFirewallsIdHandler,
  postDataSourcesPanoramaFirewallsIdDisableHandler,
  postDataSourcesPanoramaFirewallsIdEnableHandler,
  getDataSourcesUcsManagersHandler,
  postDataSourcesUcsManagersHandler,
  getDataSourcesUcsManagersIdHandler,
  putDataSourcesUcsManagersIdHandler,
  deleteDataSourcesUcsManagersIdHandler,
  postDataSourcesUcsManagersIdDisableHandler,
  postDataSourcesUcsManagersIdEnableHandler,
  getDataSourcesUcsManagersIdSnmpConfigHandler,
  putDataSourcesUcsManagersIdSnmpConfigHandler,
  getDataSourcesVcentersHandler,
  postDataSourcesVcentersHandler,
  getDataSourcesVcentersIdHandler,
  putDataSourcesVcentersIdHandler,
  deleteDataSourcesVcentersIdHandler,
  postDataSourcesVcentersIdDisableHandler,
  postDataSourcesVcentersIdEnableHandler,
} from '../routes'

export const dataSourcesHandler = new Hono()
  .get(
    '/data-sources/arista-switches',
    getDataSourcesAristaSwitchesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/arista-switches',
    postDataSourcesAristaSwitchesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/arista-switches/:id',
    getDataSourcesAristaSwitchesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/arista-switches/:id',
    putDataSourcesAristaSwitchesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data-sources/arista-switches/:id',
    deleteDataSourcesAristaSwitchesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/arista-switches/:id/disable',
    postDataSourcesAristaSwitchesIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/arista-switches/:id/enable',
    postDataSourcesAristaSwitchesIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/arista-switches/:id/snmp-config',
    getDataSourcesAristaSwitchesIdSnmpConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/arista-switches/:id/snmp-config',
    putDataSourcesAristaSwitchesIdSnmpConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/brocade-switches',
    getDataSourcesBrocadeSwitchesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/brocade-switches',
    postDataSourcesBrocadeSwitchesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/brocade-switches/:id',
    getDataSourcesBrocadeSwitchesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/brocade-switches/:id',
    putDataSourcesBrocadeSwitchesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data-sources/brocade-switches/:id',
    deleteDataSourcesBrocadeSwitchesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/brocade-switches/:id/disable',
    postDataSourcesBrocadeSwitchesIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/brocade-switches/:id/enable',
    postDataSourcesBrocadeSwitchesIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/brocade-switches/:id/snmp-config',
    getDataSourcesBrocadeSwitchesIdSnmpConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/brocade-switches/:id/snmp-config',
    putDataSourcesBrocadeSwitchesIdSnmpConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/checkpoint-firewalls',
    getDataSourcesCheckpointFirewallsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/checkpoint-firewalls',
    postDataSourcesCheckpointFirewallsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/checkpoint-firewalls/:id',
    getDataSourcesCheckpointFirewallsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/checkpoint-firewalls/:id',
    putDataSourcesCheckpointFirewallsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data-sources/checkpoint-firewalls/:id',
    deleteDataSourcesCheckpointFirewallsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/checkpoint-firewalls/:id/disable',
    postDataSourcesCheckpointFirewallsIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/checkpoint-firewalls/:id/enable',
    postDataSourcesCheckpointFirewallsIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/cisco-switches',
    getDataSourcesCiscoSwitchesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/cisco-switches',
    postDataSourcesCiscoSwitchesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/cisco-switches/:id',
    getDataSourcesCiscoSwitchesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/cisco-switches/:id',
    putDataSourcesCiscoSwitchesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data-sources/cisco-switches/:id',
    deleteDataSourcesCiscoSwitchesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/cisco-switches/:id/disable',
    postDataSourcesCiscoSwitchesIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/cisco-switches/:id/enable',
    postDataSourcesCiscoSwitchesIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/cisco-switches/:id/snmp-config',
    getDataSourcesCiscoSwitchesIdSnmpConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/cisco-switches/:id/snmp-config',
    putDataSourcesCiscoSwitchesIdSnmpConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/dell-switches',
    getDataSourcesDellSwitchesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/dell-switches',
    postDataSourcesDellSwitchesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/dell-switches/:id',
    getDataSourcesDellSwitchesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/dell-switches/:id',
    putDataSourcesDellSwitchesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data-sources/dell-switches/:id',
    deleteDataSourcesDellSwitchesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/dell-switches/:id/disable',
    postDataSourcesDellSwitchesIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/dell-switches/:id/enable',
    postDataSourcesDellSwitchesIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/dell-switches/:id/snmp-config',
    getDataSourcesDellSwitchesIdSnmpConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/dell-switches/:id/snmp-config',
    putDataSourcesDellSwitchesIdSnmpConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/hpov-managers',
    getDataSourcesHpovManagersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/hpov-managers',
    postDataSourcesHpovManagersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/hpov-managers/:id',
    getDataSourcesHpovManagersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/hpov-managers/:id',
    putDataSourcesHpovManagersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data-sources/hpov-managers/:id',
    deleteDataSourcesHpovManagersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/hpov-managers/:id/disable',
    postDataSourcesHpovManagersIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/hpov-managers/:id/enable',
    postDataSourcesHpovManagersIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/hpvc-managers',
    getDataSourcesHpvcManagersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/hpvc-managers',
    postDataSourcesHpvcManagersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/hpvc-managers/:id',
    getDataSourcesHpvcManagersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/hpvc-managers/:id',
    putDataSourcesHpvcManagersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data-sources/hpvc-managers/:id',
    deleteDataSourcesHpvcManagersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/hpvc-managers/:id/disable',
    postDataSourcesHpvcManagersIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/hpvc-managers/:id/enable',
    postDataSourcesHpvcManagersIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/juniper-switches',
    getDataSourcesJuniperSwitchesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/juniper-switches',
    postDataSourcesJuniperSwitchesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/juniper-switches/:id',
    getDataSourcesJuniperSwitchesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/juniper-switches/:id',
    putDataSourcesJuniperSwitchesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data-sources/juniper-switches/:id',
    deleteDataSourcesJuniperSwitchesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/juniper-switches/:id/disable',
    postDataSourcesJuniperSwitchesIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/juniper-switches/:id/enable',
    postDataSourcesJuniperSwitchesIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/juniper-switches/:id/snmp-config',
    getDataSourcesJuniperSwitchesIdSnmpConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/juniper-switches/:id/snmp-config',
    putDataSourcesJuniperSwitchesIdSnmpConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/nsxv-managers',
    getDataSourcesNsxvManagersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/nsxv-managers',
    postDataSourcesNsxvManagersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/nsxv-managers/:id',
    getDataSourcesNsxvManagersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/nsxv-managers/:id',
    putDataSourcesNsxvManagersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data-sources/nsxv-managers/:id',
    deleteDataSourcesNsxvManagersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/nsxv-managers/:id/controller-cluster',
    getDataSourcesNsxvManagersIdControllerClusterHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/nsxv-managers/:id/controller-cluster',
    putDataSourcesNsxvManagersIdControllerClusterHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/nsxv-managers/:id/disable',
    postDataSourcesNsxvManagersIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/nsxv-managers/:id/enable',
    postDataSourcesNsxvManagersIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/panorama-firewalls',
    getDataSourcesPanoramaFirewallsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/panorama-firewalls',
    postDataSourcesPanoramaFirewallsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/panorama-firewalls/:id',
    getDataSourcesPanoramaFirewallsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/panorama-firewalls/:id',
    putDataSourcesPanoramaFirewallsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data-sources/panorama-firewalls/:id',
    deleteDataSourcesPanoramaFirewallsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/panorama-firewalls/:id/disable',
    postDataSourcesPanoramaFirewallsIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/panorama-firewalls/:id/enable',
    postDataSourcesPanoramaFirewallsIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/ucs-managers',
    getDataSourcesUcsManagersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/ucs-managers',
    postDataSourcesUcsManagersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/ucs-managers/:id',
    getDataSourcesUcsManagersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/ucs-managers/:id',
    putDataSourcesUcsManagersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data-sources/ucs-managers/:id',
    deleteDataSourcesUcsManagersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/ucs-managers/:id/disable',
    postDataSourcesUcsManagersIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/ucs-managers/:id/enable',
    postDataSourcesUcsManagersIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/ucs-managers/:id/snmp-config',
    getDataSourcesUcsManagersIdSnmpConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/ucs-managers/:id/snmp-config',
    putDataSourcesUcsManagersIdSnmpConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/vcenters',
    getDataSourcesVcentersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/vcenters',
    postDataSourcesVcentersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-sources/vcenters/:id',
    getDataSourcesVcentersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-sources/vcenters/:id',
    putDataSourcesVcentersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data-sources/vcenters/:id',
    deleteDataSourcesVcentersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/vcenters/:id/disable',
    postDataSourcesVcentersIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data-sources/vcenters/:id/enable',
    postDataSourcesVcentersIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
