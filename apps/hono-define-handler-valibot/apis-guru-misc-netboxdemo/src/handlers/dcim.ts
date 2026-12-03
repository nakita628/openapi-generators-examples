import { Hono } from 'hono'
import {
  getDcimCablesIndexHandler,
  postDcimCablesIndexHandler,
  getDcimCablesIdIndexHandler,
  putDcimCablesIdIndexHandler,
  deleteDcimCablesIdIndexHandler,
  patchDcimCablesIdIndexHandler,
  getDcimConnectedDeviceIndexHandler,
  getDcimConsoleConnectionsIndexHandler,
  getDcimConsolePortTemplatesIndexHandler,
  postDcimConsolePortTemplatesIndexHandler,
  getDcimConsolePortTemplatesIdIndexHandler,
  putDcimConsolePortTemplatesIdIndexHandler,
  deleteDcimConsolePortTemplatesIdIndexHandler,
  patchDcimConsolePortTemplatesIdIndexHandler,
  getDcimConsolePortsIndexHandler,
  postDcimConsolePortsIndexHandler,
  getDcimConsolePortsIdIndexHandler,
  putDcimConsolePortsIdIndexHandler,
  deleteDcimConsolePortsIdIndexHandler,
  patchDcimConsolePortsIdIndexHandler,
  getDcimConsolePortsIdTraceIndexHandler,
  getDcimConsoleServerPortTemplatesIndexHandler,
  postDcimConsoleServerPortTemplatesIndexHandler,
  getDcimConsoleServerPortTemplatesIdIndexHandler,
  putDcimConsoleServerPortTemplatesIdIndexHandler,
  deleteDcimConsoleServerPortTemplatesIdIndexHandler,
  patchDcimConsoleServerPortTemplatesIdIndexHandler,
  getDcimConsoleServerPortsIndexHandler,
  postDcimConsoleServerPortsIndexHandler,
  getDcimConsoleServerPortsIdIndexHandler,
  putDcimConsoleServerPortsIdIndexHandler,
  deleteDcimConsoleServerPortsIdIndexHandler,
  patchDcimConsoleServerPortsIdIndexHandler,
  getDcimConsoleServerPortsIdTraceIndexHandler,
  getDcimDeviceBayTemplatesIndexHandler,
  postDcimDeviceBayTemplatesIndexHandler,
  getDcimDeviceBayTemplatesIdIndexHandler,
  putDcimDeviceBayTemplatesIdIndexHandler,
  deleteDcimDeviceBayTemplatesIdIndexHandler,
  patchDcimDeviceBayTemplatesIdIndexHandler,
  getDcimDeviceBaysIndexHandler,
  postDcimDeviceBaysIndexHandler,
  getDcimDeviceBaysIdIndexHandler,
  putDcimDeviceBaysIdIndexHandler,
  deleteDcimDeviceBaysIdIndexHandler,
  patchDcimDeviceBaysIdIndexHandler,
  getDcimDeviceRolesIndexHandler,
  postDcimDeviceRolesIndexHandler,
  getDcimDeviceRolesIdIndexHandler,
  putDcimDeviceRolesIdIndexHandler,
  deleteDcimDeviceRolesIdIndexHandler,
  patchDcimDeviceRolesIdIndexHandler,
  getDcimDeviceTypesIndexHandler,
  postDcimDeviceTypesIndexHandler,
  getDcimDeviceTypesIdIndexHandler,
  putDcimDeviceTypesIdIndexHandler,
  deleteDcimDeviceTypesIdIndexHandler,
  patchDcimDeviceTypesIdIndexHandler,
  getDcimDevicesIndexHandler,
  postDcimDevicesIndexHandler,
  getDcimDevicesIdIndexHandler,
  putDcimDevicesIdIndexHandler,
  deleteDcimDevicesIdIndexHandler,
  patchDcimDevicesIdIndexHandler,
  getDcimDevicesIdGraphsIndexHandler,
  getDcimDevicesIdNapalmIndexHandler,
  getDcimFrontPortTemplatesIndexHandler,
  postDcimFrontPortTemplatesIndexHandler,
  getDcimFrontPortTemplatesIdIndexHandler,
  putDcimFrontPortTemplatesIdIndexHandler,
  deleteDcimFrontPortTemplatesIdIndexHandler,
  patchDcimFrontPortTemplatesIdIndexHandler,
  getDcimFrontPortsIndexHandler,
  postDcimFrontPortsIndexHandler,
  getDcimFrontPortsIdIndexHandler,
  putDcimFrontPortsIdIndexHandler,
  deleteDcimFrontPortsIdIndexHandler,
  patchDcimFrontPortsIdIndexHandler,
  getDcimFrontPortsIdTraceIndexHandler,
  getDcimInterfaceConnectionsIndexHandler,
  getDcimInterfaceTemplatesIndexHandler,
  postDcimInterfaceTemplatesIndexHandler,
  getDcimInterfaceTemplatesIdIndexHandler,
  putDcimInterfaceTemplatesIdIndexHandler,
  deleteDcimInterfaceTemplatesIdIndexHandler,
  patchDcimInterfaceTemplatesIdIndexHandler,
  getDcimInterfacesIndexHandler,
  postDcimInterfacesIndexHandler,
  getDcimInterfacesIdIndexHandler,
  putDcimInterfacesIdIndexHandler,
  deleteDcimInterfacesIdIndexHandler,
  patchDcimInterfacesIdIndexHandler,
  getDcimInterfacesIdGraphsIndexHandler,
  getDcimInterfacesIdTraceIndexHandler,
  getDcimInventoryItemsIndexHandler,
  postDcimInventoryItemsIndexHandler,
  getDcimInventoryItemsIdIndexHandler,
  putDcimInventoryItemsIdIndexHandler,
  deleteDcimInventoryItemsIdIndexHandler,
  patchDcimInventoryItemsIdIndexHandler,
  getDcimManufacturersIndexHandler,
  postDcimManufacturersIndexHandler,
  getDcimManufacturersIdIndexHandler,
  putDcimManufacturersIdIndexHandler,
  deleteDcimManufacturersIdIndexHandler,
  patchDcimManufacturersIdIndexHandler,
  getDcimPlatformsIndexHandler,
  postDcimPlatformsIndexHandler,
  getDcimPlatformsIdIndexHandler,
  putDcimPlatformsIdIndexHandler,
  deleteDcimPlatformsIdIndexHandler,
  patchDcimPlatformsIdIndexHandler,
  getDcimPowerConnectionsIndexHandler,
  getDcimPowerFeedsIndexHandler,
  postDcimPowerFeedsIndexHandler,
  getDcimPowerFeedsIdIndexHandler,
  putDcimPowerFeedsIdIndexHandler,
  deleteDcimPowerFeedsIdIndexHandler,
  patchDcimPowerFeedsIdIndexHandler,
  getDcimPowerOutletTemplatesIndexHandler,
  postDcimPowerOutletTemplatesIndexHandler,
  getDcimPowerOutletTemplatesIdIndexHandler,
  putDcimPowerOutletTemplatesIdIndexHandler,
  deleteDcimPowerOutletTemplatesIdIndexHandler,
  patchDcimPowerOutletTemplatesIdIndexHandler,
  getDcimPowerOutletsIndexHandler,
  postDcimPowerOutletsIndexHandler,
  getDcimPowerOutletsIdIndexHandler,
  putDcimPowerOutletsIdIndexHandler,
  deleteDcimPowerOutletsIdIndexHandler,
  patchDcimPowerOutletsIdIndexHandler,
  getDcimPowerOutletsIdTraceIndexHandler,
  getDcimPowerPanelsIndexHandler,
  postDcimPowerPanelsIndexHandler,
  getDcimPowerPanelsIdIndexHandler,
  putDcimPowerPanelsIdIndexHandler,
  deleteDcimPowerPanelsIdIndexHandler,
  patchDcimPowerPanelsIdIndexHandler,
  getDcimPowerPortTemplatesIndexHandler,
  postDcimPowerPortTemplatesIndexHandler,
  getDcimPowerPortTemplatesIdIndexHandler,
  putDcimPowerPortTemplatesIdIndexHandler,
  deleteDcimPowerPortTemplatesIdIndexHandler,
  patchDcimPowerPortTemplatesIdIndexHandler,
  getDcimPowerPortsIndexHandler,
  postDcimPowerPortsIndexHandler,
  getDcimPowerPortsIdIndexHandler,
  putDcimPowerPortsIdIndexHandler,
  deleteDcimPowerPortsIdIndexHandler,
  patchDcimPowerPortsIdIndexHandler,
  getDcimPowerPortsIdTraceIndexHandler,
  getDcimRackGroupsIndexHandler,
  postDcimRackGroupsIndexHandler,
  getDcimRackGroupsIdIndexHandler,
  putDcimRackGroupsIdIndexHandler,
  deleteDcimRackGroupsIdIndexHandler,
  patchDcimRackGroupsIdIndexHandler,
  getDcimRackReservationsIndexHandler,
  postDcimRackReservationsIndexHandler,
  getDcimRackReservationsIdIndexHandler,
  putDcimRackReservationsIdIndexHandler,
  deleteDcimRackReservationsIdIndexHandler,
  patchDcimRackReservationsIdIndexHandler,
  getDcimRackRolesIndexHandler,
  postDcimRackRolesIndexHandler,
  getDcimRackRolesIdIndexHandler,
  putDcimRackRolesIdIndexHandler,
  deleteDcimRackRolesIdIndexHandler,
  patchDcimRackRolesIdIndexHandler,
  getDcimRacksIndexHandler,
  postDcimRacksIndexHandler,
  getDcimRacksIdIndexHandler,
  putDcimRacksIdIndexHandler,
  deleteDcimRacksIdIndexHandler,
  patchDcimRacksIdIndexHandler,
  getDcimRacksIdElevationIndexHandler,
  getDcimRearPortTemplatesIndexHandler,
  postDcimRearPortTemplatesIndexHandler,
  getDcimRearPortTemplatesIdIndexHandler,
  putDcimRearPortTemplatesIdIndexHandler,
  deleteDcimRearPortTemplatesIdIndexHandler,
  patchDcimRearPortTemplatesIdIndexHandler,
  getDcimRearPortsIndexHandler,
  postDcimRearPortsIndexHandler,
  getDcimRearPortsIdIndexHandler,
  putDcimRearPortsIdIndexHandler,
  deleteDcimRearPortsIdIndexHandler,
  patchDcimRearPortsIdIndexHandler,
  getDcimRearPortsIdTraceIndexHandler,
  getDcimRegionsIndexHandler,
  postDcimRegionsIndexHandler,
  getDcimRegionsIdIndexHandler,
  putDcimRegionsIdIndexHandler,
  deleteDcimRegionsIdIndexHandler,
  patchDcimRegionsIdIndexHandler,
  getDcimSitesIndexHandler,
  postDcimSitesIndexHandler,
  getDcimSitesIdIndexHandler,
  putDcimSitesIdIndexHandler,
  deleteDcimSitesIdIndexHandler,
  patchDcimSitesIdIndexHandler,
  getDcimSitesIdGraphsIndexHandler,
  getDcimVirtualChassisIndexHandler,
  postDcimVirtualChassisIndexHandler,
  getDcimVirtualChassisIdIndexHandler,
  putDcimVirtualChassisIdIndexHandler,
  deleteDcimVirtualChassisIdIndexHandler,
  patchDcimVirtualChassisIdIndexHandler,
} from '../routes'

export const dcimHandler = new Hono()
  .get(
    '/dcim/cables/',
    getDcimCablesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/cables/',
    postDcimCablesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/cables/:id/',
    getDcimCablesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/cables/:id/',
    putDcimCablesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/cables/:id/',
    deleteDcimCablesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/cables/:id/',
    patchDcimCablesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/connected-device/',
    getDcimConnectedDeviceIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/console-connections/',
    getDcimConsoleConnectionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/console-port-templates/',
    getDcimConsolePortTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/console-port-templates/',
    postDcimConsolePortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/console-port-templates/:id/',
    getDcimConsolePortTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/console-port-templates/:id/',
    putDcimConsolePortTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/console-port-templates/:id/',
    deleteDcimConsolePortTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/console-port-templates/:id/',
    patchDcimConsolePortTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/console-ports/',
    getDcimConsolePortsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/console-ports/',
    postDcimConsolePortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/console-ports/:id/',
    getDcimConsolePortsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/console-ports/:id/',
    putDcimConsolePortsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/console-ports/:id/',
    deleteDcimConsolePortsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/console-ports/:id/',
    patchDcimConsolePortsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/console-ports/:id/trace/',
    getDcimConsolePortsIdTraceIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/console-server-port-templates/',
    getDcimConsoleServerPortTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/console-server-port-templates/',
    postDcimConsoleServerPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/console-server-port-templates/:id/',
    getDcimConsoleServerPortTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/console-server-port-templates/:id/',
    putDcimConsoleServerPortTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/console-server-port-templates/:id/',
    deleteDcimConsoleServerPortTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/console-server-port-templates/:id/',
    patchDcimConsoleServerPortTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/console-server-ports/',
    getDcimConsoleServerPortsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/console-server-ports/',
    postDcimConsoleServerPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/console-server-ports/:id/',
    getDcimConsoleServerPortsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/console-server-ports/:id/',
    putDcimConsoleServerPortsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/console-server-ports/:id/',
    deleteDcimConsoleServerPortsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/console-server-ports/:id/',
    patchDcimConsoleServerPortsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/console-server-ports/:id/trace/',
    getDcimConsoleServerPortsIdTraceIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/device-bay-templates/',
    getDcimDeviceBayTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/device-bay-templates/',
    postDcimDeviceBayTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/device-bay-templates/:id/',
    getDcimDeviceBayTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/device-bay-templates/:id/',
    putDcimDeviceBayTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/device-bay-templates/:id/',
    deleteDcimDeviceBayTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/device-bay-templates/:id/',
    patchDcimDeviceBayTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/device-bays/',
    getDcimDeviceBaysIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/device-bays/',
    postDcimDeviceBaysIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/device-bays/:id/',
    getDcimDeviceBaysIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/device-bays/:id/',
    putDcimDeviceBaysIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/device-bays/:id/',
    deleteDcimDeviceBaysIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/device-bays/:id/',
    patchDcimDeviceBaysIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/device-roles/',
    getDcimDeviceRolesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/device-roles/',
    postDcimDeviceRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/device-roles/:id/',
    getDcimDeviceRolesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/device-roles/:id/',
    putDcimDeviceRolesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/device-roles/:id/',
    deleteDcimDeviceRolesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/device-roles/:id/',
    patchDcimDeviceRolesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/device-types/',
    getDcimDeviceTypesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/device-types/',
    postDcimDeviceTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/device-types/:id/',
    getDcimDeviceTypesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/device-types/:id/',
    putDcimDeviceTypesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/device-types/:id/',
    deleteDcimDeviceTypesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/device-types/:id/',
    patchDcimDeviceTypesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/devices/',
    getDcimDevicesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/devices/',
    postDcimDevicesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/devices/:id/',
    getDcimDevicesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/devices/:id/',
    putDcimDevicesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/devices/:id/',
    deleteDcimDevicesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/devices/:id/',
    patchDcimDevicesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/devices/:id/graphs/',
    getDcimDevicesIdGraphsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/devices/:id/napalm/',
    getDcimDevicesIdNapalmIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/front-port-templates/',
    getDcimFrontPortTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/front-port-templates/',
    postDcimFrontPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/front-port-templates/:id/',
    getDcimFrontPortTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/front-port-templates/:id/',
    putDcimFrontPortTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/front-port-templates/:id/',
    deleteDcimFrontPortTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/front-port-templates/:id/',
    patchDcimFrontPortTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/front-ports/',
    getDcimFrontPortsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/front-ports/',
    postDcimFrontPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/front-ports/:id/',
    getDcimFrontPortsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/front-ports/:id/',
    putDcimFrontPortsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/front-ports/:id/',
    deleteDcimFrontPortsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/front-ports/:id/',
    patchDcimFrontPortsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/front-ports/:id/trace/',
    getDcimFrontPortsIdTraceIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/interface-connections/',
    getDcimInterfaceConnectionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/interface-templates/',
    getDcimInterfaceTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/interface-templates/',
    postDcimInterfaceTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/interface-templates/:id/',
    getDcimInterfaceTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/interface-templates/:id/',
    putDcimInterfaceTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/interface-templates/:id/',
    deleteDcimInterfaceTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/interface-templates/:id/',
    patchDcimInterfaceTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/interfaces/',
    getDcimInterfacesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/interfaces/',
    postDcimInterfacesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/interfaces/:id/',
    getDcimInterfacesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/interfaces/:id/',
    putDcimInterfacesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/interfaces/:id/',
    deleteDcimInterfacesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/interfaces/:id/',
    patchDcimInterfacesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/interfaces/:id/graphs/',
    getDcimInterfacesIdGraphsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/interfaces/:id/trace/',
    getDcimInterfacesIdTraceIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/inventory-items/',
    getDcimInventoryItemsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/inventory-items/',
    postDcimInventoryItemsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/inventory-items/:id/',
    getDcimInventoryItemsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/inventory-items/:id/',
    putDcimInventoryItemsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/inventory-items/:id/',
    deleteDcimInventoryItemsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/inventory-items/:id/',
    patchDcimInventoryItemsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/manufacturers/',
    getDcimManufacturersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/manufacturers/',
    postDcimManufacturersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/manufacturers/:id/',
    getDcimManufacturersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/manufacturers/:id/',
    putDcimManufacturersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/manufacturers/:id/',
    deleteDcimManufacturersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/manufacturers/:id/',
    patchDcimManufacturersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/platforms/',
    getDcimPlatformsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/platforms/',
    postDcimPlatformsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/platforms/:id/',
    getDcimPlatformsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/platforms/:id/',
    putDcimPlatformsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/platforms/:id/',
    deleteDcimPlatformsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/platforms/:id/',
    patchDcimPlatformsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-connections/',
    getDcimPowerConnectionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-feeds/',
    getDcimPowerFeedsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/power-feeds/',
    postDcimPowerFeedsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-feeds/:id/',
    getDcimPowerFeedsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/power-feeds/:id/',
    putDcimPowerFeedsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/power-feeds/:id/',
    deleteDcimPowerFeedsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/power-feeds/:id/',
    patchDcimPowerFeedsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-outlet-templates/',
    getDcimPowerOutletTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/power-outlet-templates/',
    postDcimPowerOutletTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-outlet-templates/:id/',
    getDcimPowerOutletTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/power-outlet-templates/:id/',
    putDcimPowerOutletTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/power-outlet-templates/:id/',
    deleteDcimPowerOutletTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/power-outlet-templates/:id/',
    patchDcimPowerOutletTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-outlets/',
    getDcimPowerOutletsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/power-outlets/',
    postDcimPowerOutletsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-outlets/:id/',
    getDcimPowerOutletsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/power-outlets/:id/',
    putDcimPowerOutletsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/power-outlets/:id/',
    deleteDcimPowerOutletsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/power-outlets/:id/',
    patchDcimPowerOutletsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-outlets/:id/trace/',
    getDcimPowerOutletsIdTraceIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-panels/',
    getDcimPowerPanelsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/power-panels/',
    postDcimPowerPanelsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-panels/:id/',
    getDcimPowerPanelsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/power-panels/:id/',
    putDcimPowerPanelsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/power-panels/:id/',
    deleteDcimPowerPanelsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/power-panels/:id/',
    patchDcimPowerPanelsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-port-templates/',
    getDcimPowerPortTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/power-port-templates/',
    postDcimPowerPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-port-templates/:id/',
    getDcimPowerPortTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/power-port-templates/:id/',
    putDcimPowerPortTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/power-port-templates/:id/',
    deleteDcimPowerPortTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/power-port-templates/:id/',
    patchDcimPowerPortTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-ports/',
    getDcimPowerPortsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/power-ports/',
    postDcimPowerPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-ports/:id/',
    getDcimPowerPortsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/power-ports/:id/',
    putDcimPowerPortsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/power-ports/:id/',
    deleteDcimPowerPortsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/power-ports/:id/',
    patchDcimPowerPortsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-ports/:id/trace/',
    getDcimPowerPortsIdTraceIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/rack-groups/',
    getDcimRackGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/rack-groups/',
    postDcimRackGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/rack-groups/:id/',
    getDcimRackGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/rack-groups/:id/',
    putDcimRackGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/rack-groups/:id/',
    deleteDcimRackGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/rack-groups/:id/',
    patchDcimRackGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/rack-reservations/',
    getDcimRackReservationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/rack-reservations/',
    postDcimRackReservationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/rack-reservations/:id/',
    getDcimRackReservationsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/rack-reservations/:id/',
    putDcimRackReservationsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/rack-reservations/:id/',
    deleteDcimRackReservationsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/rack-reservations/:id/',
    patchDcimRackReservationsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/rack-roles/',
    getDcimRackRolesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/rack-roles/',
    postDcimRackRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/rack-roles/:id/',
    getDcimRackRolesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/rack-roles/:id/',
    putDcimRackRolesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/rack-roles/:id/',
    deleteDcimRackRolesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/rack-roles/:id/',
    patchDcimRackRolesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/racks/',
    getDcimRacksIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/racks/',
    postDcimRacksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/racks/:id/',
    getDcimRacksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/racks/:id/',
    putDcimRacksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/racks/:id/',
    deleteDcimRacksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/racks/:id/',
    patchDcimRacksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/racks/:id/elevation/',
    getDcimRacksIdElevationIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/rear-port-templates/',
    getDcimRearPortTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/rear-port-templates/',
    postDcimRearPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/rear-port-templates/:id/',
    getDcimRearPortTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/rear-port-templates/:id/',
    putDcimRearPortTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/rear-port-templates/:id/',
    deleteDcimRearPortTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/rear-port-templates/:id/',
    patchDcimRearPortTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/rear-ports/',
    getDcimRearPortsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/rear-ports/',
    postDcimRearPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/rear-ports/:id/',
    getDcimRearPortsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/rear-ports/:id/',
    putDcimRearPortsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/rear-ports/:id/',
    deleteDcimRearPortsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/rear-ports/:id/',
    patchDcimRearPortsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/rear-ports/:id/trace/',
    getDcimRearPortsIdTraceIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/regions/',
    getDcimRegionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/regions/',
    postDcimRegionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/regions/:id/',
    getDcimRegionsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/regions/:id/',
    putDcimRegionsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/regions/:id/',
    deleteDcimRegionsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/regions/:id/',
    patchDcimRegionsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/sites/',
    getDcimSitesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/sites/',
    postDcimSitesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/sites/:id/',
    getDcimSitesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/sites/:id/',
    putDcimSitesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/sites/:id/',
    deleteDcimSitesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/sites/:id/',
    patchDcimSitesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/sites/:id/graphs/',
    getDcimSitesIdGraphsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/virtual-chassis/',
    getDcimVirtualChassisIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/virtual-chassis/',
    postDcimVirtualChassisIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/virtual-chassis/:id/',
    getDcimVirtualChassisIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/virtual-chassis/:id/',
    putDcimVirtualChassisIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/virtual-chassis/:id/',
    deleteDcimVirtualChassisIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/virtual-chassis/:id/',
    patchDcimVirtualChassisIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
