import { Hono } from 'hono'
import {
  getDcimCableTerminationsIndexHandler,
  putDcimCableTerminationsIndexHandler,
  postDcimCableTerminationsIndexHandler,
  deleteDcimCableTerminationsIndexHandler,
  patchDcimCableTerminationsIndexHandler,
  getDcimCableTerminationsIdIndexHandler,
  putDcimCableTerminationsIdIndexHandler,
  deleteDcimCableTerminationsIdIndexHandler,
  patchDcimCableTerminationsIdIndexHandler,
  getDcimCablesIndexHandler,
  putDcimCablesIndexHandler,
  postDcimCablesIndexHandler,
  deleteDcimCablesIndexHandler,
  patchDcimCablesIndexHandler,
  getDcimCablesIdIndexHandler,
  putDcimCablesIdIndexHandler,
  deleteDcimCablesIdIndexHandler,
  patchDcimCablesIdIndexHandler,
  getDcimConnectedDeviceIndexHandler,
  getDcimConsolePortTemplatesIndexHandler,
  putDcimConsolePortTemplatesIndexHandler,
  postDcimConsolePortTemplatesIndexHandler,
  deleteDcimConsolePortTemplatesIndexHandler,
  patchDcimConsolePortTemplatesIndexHandler,
  getDcimConsolePortTemplatesIdIndexHandler,
  putDcimConsolePortTemplatesIdIndexHandler,
  deleteDcimConsolePortTemplatesIdIndexHandler,
  patchDcimConsolePortTemplatesIdIndexHandler,
  getDcimConsolePortsIndexHandler,
  putDcimConsolePortsIndexHandler,
  postDcimConsolePortsIndexHandler,
  deleteDcimConsolePortsIndexHandler,
  patchDcimConsolePortsIndexHandler,
  getDcimConsolePortsIdIndexHandler,
  putDcimConsolePortsIdIndexHandler,
  deleteDcimConsolePortsIdIndexHandler,
  patchDcimConsolePortsIdIndexHandler,
  getDcimConsolePortsIdTraceIndexHandler,
  getDcimConsoleServerPortTemplatesIndexHandler,
  putDcimConsoleServerPortTemplatesIndexHandler,
  postDcimConsoleServerPortTemplatesIndexHandler,
  deleteDcimConsoleServerPortTemplatesIndexHandler,
  patchDcimConsoleServerPortTemplatesIndexHandler,
  getDcimConsoleServerPortTemplatesIdIndexHandler,
  putDcimConsoleServerPortTemplatesIdIndexHandler,
  deleteDcimConsoleServerPortTemplatesIdIndexHandler,
  patchDcimConsoleServerPortTemplatesIdIndexHandler,
  getDcimConsoleServerPortsIndexHandler,
  putDcimConsoleServerPortsIndexHandler,
  postDcimConsoleServerPortsIndexHandler,
  deleteDcimConsoleServerPortsIndexHandler,
  patchDcimConsoleServerPortsIndexHandler,
  getDcimConsoleServerPortsIdIndexHandler,
  putDcimConsoleServerPortsIdIndexHandler,
  deleteDcimConsoleServerPortsIdIndexHandler,
  patchDcimConsoleServerPortsIdIndexHandler,
  getDcimConsoleServerPortsIdTraceIndexHandler,
  getDcimDeviceBayTemplatesIndexHandler,
  putDcimDeviceBayTemplatesIndexHandler,
  postDcimDeviceBayTemplatesIndexHandler,
  deleteDcimDeviceBayTemplatesIndexHandler,
  patchDcimDeviceBayTemplatesIndexHandler,
  getDcimDeviceBayTemplatesIdIndexHandler,
  putDcimDeviceBayTemplatesIdIndexHandler,
  deleteDcimDeviceBayTemplatesIdIndexHandler,
  patchDcimDeviceBayTemplatesIdIndexHandler,
  getDcimDeviceBaysIndexHandler,
  putDcimDeviceBaysIndexHandler,
  postDcimDeviceBaysIndexHandler,
  deleteDcimDeviceBaysIndexHandler,
  patchDcimDeviceBaysIndexHandler,
  getDcimDeviceBaysIdIndexHandler,
  putDcimDeviceBaysIdIndexHandler,
  deleteDcimDeviceBaysIdIndexHandler,
  patchDcimDeviceBaysIdIndexHandler,
  getDcimDeviceRolesIndexHandler,
  putDcimDeviceRolesIndexHandler,
  postDcimDeviceRolesIndexHandler,
  deleteDcimDeviceRolesIndexHandler,
  patchDcimDeviceRolesIndexHandler,
  getDcimDeviceRolesIdIndexHandler,
  putDcimDeviceRolesIdIndexHandler,
  deleteDcimDeviceRolesIdIndexHandler,
  patchDcimDeviceRolesIdIndexHandler,
  getDcimDeviceTypesIndexHandler,
  putDcimDeviceTypesIndexHandler,
  postDcimDeviceTypesIndexHandler,
  deleteDcimDeviceTypesIndexHandler,
  patchDcimDeviceTypesIndexHandler,
  getDcimDeviceTypesIdIndexHandler,
  putDcimDeviceTypesIdIndexHandler,
  deleteDcimDeviceTypesIdIndexHandler,
  patchDcimDeviceTypesIdIndexHandler,
  getDcimDevicesIndexHandler,
  putDcimDevicesIndexHandler,
  postDcimDevicesIndexHandler,
  deleteDcimDevicesIndexHandler,
  patchDcimDevicesIndexHandler,
  getDcimDevicesIdIndexHandler,
  putDcimDevicesIdIndexHandler,
  deleteDcimDevicesIdIndexHandler,
  patchDcimDevicesIdIndexHandler,
  getDcimDevicesIdNapalmIndexHandler,
  getDcimFrontPortTemplatesIndexHandler,
  putDcimFrontPortTemplatesIndexHandler,
  postDcimFrontPortTemplatesIndexHandler,
  deleteDcimFrontPortTemplatesIndexHandler,
  patchDcimFrontPortTemplatesIndexHandler,
  getDcimFrontPortTemplatesIdIndexHandler,
  putDcimFrontPortTemplatesIdIndexHandler,
  deleteDcimFrontPortTemplatesIdIndexHandler,
  patchDcimFrontPortTemplatesIdIndexHandler,
  getDcimFrontPortsIndexHandler,
  putDcimFrontPortsIndexHandler,
  postDcimFrontPortsIndexHandler,
  deleteDcimFrontPortsIndexHandler,
  patchDcimFrontPortsIndexHandler,
  getDcimFrontPortsIdIndexHandler,
  putDcimFrontPortsIdIndexHandler,
  deleteDcimFrontPortsIdIndexHandler,
  patchDcimFrontPortsIdIndexHandler,
  getDcimFrontPortsIdPathsIndexHandler,
  getDcimInterfaceTemplatesIndexHandler,
  putDcimInterfaceTemplatesIndexHandler,
  postDcimInterfaceTemplatesIndexHandler,
  deleteDcimInterfaceTemplatesIndexHandler,
  patchDcimInterfaceTemplatesIndexHandler,
  getDcimInterfaceTemplatesIdIndexHandler,
  putDcimInterfaceTemplatesIdIndexHandler,
  deleteDcimInterfaceTemplatesIdIndexHandler,
  patchDcimInterfaceTemplatesIdIndexHandler,
  getDcimInterfacesIndexHandler,
  putDcimInterfacesIndexHandler,
  postDcimInterfacesIndexHandler,
  deleteDcimInterfacesIndexHandler,
  patchDcimInterfacesIndexHandler,
  getDcimInterfacesIdIndexHandler,
  putDcimInterfacesIdIndexHandler,
  deleteDcimInterfacesIdIndexHandler,
  patchDcimInterfacesIdIndexHandler,
  getDcimInterfacesIdTraceIndexHandler,
  getDcimInventoryItemRolesIndexHandler,
  putDcimInventoryItemRolesIndexHandler,
  postDcimInventoryItemRolesIndexHandler,
  deleteDcimInventoryItemRolesIndexHandler,
  patchDcimInventoryItemRolesIndexHandler,
  getDcimInventoryItemRolesIdIndexHandler,
  putDcimInventoryItemRolesIdIndexHandler,
  deleteDcimInventoryItemRolesIdIndexHandler,
  patchDcimInventoryItemRolesIdIndexHandler,
  getDcimInventoryItemTemplatesIndexHandler,
  putDcimInventoryItemTemplatesIndexHandler,
  postDcimInventoryItemTemplatesIndexHandler,
  deleteDcimInventoryItemTemplatesIndexHandler,
  patchDcimInventoryItemTemplatesIndexHandler,
  getDcimInventoryItemTemplatesIdIndexHandler,
  putDcimInventoryItemTemplatesIdIndexHandler,
  deleteDcimInventoryItemTemplatesIdIndexHandler,
  patchDcimInventoryItemTemplatesIdIndexHandler,
  getDcimInventoryItemsIndexHandler,
  putDcimInventoryItemsIndexHandler,
  postDcimInventoryItemsIndexHandler,
  deleteDcimInventoryItemsIndexHandler,
  patchDcimInventoryItemsIndexHandler,
  getDcimInventoryItemsIdIndexHandler,
  putDcimInventoryItemsIdIndexHandler,
  deleteDcimInventoryItemsIdIndexHandler,
  patchDcimInventoryItemsIdIndexHandler,
  getDcimLocationsIndexHandler,
  putDcimLocationsIndexHandler,
  postDcimLocationsIndexHandler,
  deleteDcimLocationsIndexHandler,
  patchDcimLocationsIndexHandler,
  getDcimLocationsIdIndexHandler,
  putDcimLocationsIdIndexHandler,
  deleteDcimLocationsIdIndexHandler,
  patchDcimLocationsIdIndexHandler,
  getDcimManufacturersIndexHandler,
  putDcimManufacturersIndexHandler,
  postDcimManufacturersIndexHandler,
  deleteDcimManufacturersIndexHandler,
  patchDcimManufacturersIndexHandler,
  getDcimManufacturersIdIndexHandler,
  putDcimManufacturersIdIndexHandler,
  deleteDcimManufacturersIdIndexHandler,
  patchDcimManufacturersIdIndexHandler,
  getDcimModuleBayTemplatesIndexHandler,
  putDcimModuleBayTemplatesIndexHandler,
  postDcimModuleBayTemplatesIndexHandler,
  deleteDcimModuleBayTemplatesIndexHandler,
  patchDcimModuleBayTemplatesIndexHandler,
  getDcimModuleBayTemplatesIdIndexHandler,
  putDcimModuleBayTemplatesIdIndexHandler,
  deleteDcimModuleBayTemplatesIdIndexHandler,
  patchDcimModuleBayTemplatesIdIndexHandler,
  getDcimModuleBaysIndexHandler,
  putDcimModuleBaysIndexHandler,
  postDcimModuleBaysIndexHandler,
  deleteDcimModuleBaysIndexHandler,
  patchDcimModuleBaysIndexHandler,
  getDcimModuleBaysIdIndexHandler,
  putDcimModuleBaysIdIndexHandler,
  deleteDcimModuleBaysIdIndexHandler,
  patchDcimModuleBaysIdIndexHandler,
  getDcimModuleTypesIndexHandler,
  putDcimModuleTypesIndexHandler,
  postDcimModuleTypesIndexHandler,
  deleteDcimModuleTypesIndexHandler,
  patchDcimModuleTypesIndexHandler,
  getDcimModuleTypesIdIndexHandler,
  putDcimModuleTypesIdIndexHandler,
  deleteDcimModuleTypesIdIndexHandler,
  patchDcimModuleTypesIdIndexHandler,
  getDcimModulesIndexHandler,
  putDcimModulesIndexHandler,
  postDcimModulesIndexHandler,
  deleteDcimModulesIndexHandler,
  patchDcimModulesIndexHandler,
  getDcimModulesIdIndexHandler,
  putDcimModulesIdIndexHandler,
  deleteDcimModulesIdIndexHandler,
  patchDcimModulesIdIndexHandler,
  getDcimPlatformsIndexHandler,
  putDcimPlatformsIndexHandler,
  postDcimPlatformsIndexHandler,
  deleteDcimPlatformsIndexHandler,
  patchDcimPlatformsIndexHandler,
  getDcimPlatformsIdIndexHandler,
  putDcimPlatformsIdIndexHandler,
  deleteDcimPlatformsIdIndexHandler,
  patchDcimPlatformsIdIndexHandler,
  getDcimPowerFeedsIndexHandler,
  putDcimPowerFeedsIndexHandler,
  postDcimPowerFeedsIndexHandler,
  deleteDcimPowerFeedsIndexHandler,
  patchDcimPowerFeedsIndexHandler,
  getDcimPowerFeedsIdIndexHandler,
  putDcimPowerFeedsIdIndexHandler,
  deleteDcimPowerFeedsIdIndexHandler,
  patchDcimPowerFeedsIdIndexHandler,
  getDcimPowerFeedsIdTraceIndexHandler,
  getDcimPowerOutletTemplatesIndexHandler,
  putDcimPowerOutletTemplatesIndexHandler,
  postDcimPowerOutletTemplatesIndexHandler,
  deleteDcimPowerOutletTemplatesIndexHandler,
  patchDcimPowerOutletTemplatesIndexHandler,
  getDcimPowerOutletTemplatesIdIndexHandler,
  putDcimPowerOutletTemplatesIdIndexHandler,
  deleteDcimPowerOutletTemplatesIdIndexHandler,
  patchDcimPowerOutletTemplatesIdIndexHandler,
  getDcimPowerOutletsIndexHandler,
  putDcimPowerOutletsIndexHandler,
  postDcimPowerOutletsIndexHandler,
  deleteDcimPowerOutletsIndexHandler,
  patchDcimPowerOutletsIndexHandler,
  getDcimPowerOutletsIdIndexHandler,
  putDcimPowerOutletsIdIndexHandler,
  deleteDcimPowerOutletsIdIndexHandler,
  patchDcimPowerOutletsIdIndexHandler,
  getDcimPowerOutletsIdTraceIndexHandler,
  getDcimPowerPanelsIndexHandler,
  putDcimPowerPanelsIndexHandler,
  postDcimPowerPanelsIndexHandler,
  deleteDcimPowerPanelsIndexHandler,
  patchDcimPowerPanelsIndexHandler,
  getDcimPowerPanelsIdIndexHandler,
  putDcimPowerPanelsIdIndexHandler,
  deleteDcimPowerPanelsIdIndexHandler,
  patchDcimPowerPanelsIdIndexHandler,
  getDcimPowerPortTemplatesIndexHandler,
  putDcimPowerPortTemplatesIndexHandler,
  postDcimPowerPortTemplatesIndexHandler,
  deleteDcimPowerPortTemplatesIndexHandler,
  patchDcimPowerPortTemplatesIndexHandler,
  getDcimPowerPortTemplatesIdIndexHandler,
  putDcimPowerPortTemplatesIdIndexHandler,
  deleteDcimPowerPortTemplatesIdIndexHandler,
  patchDcimPowerPortTemplatesIdIndexHandler,
  getDcimPowerPortsIndexHandler,
  putDcimPowerPortsIndexHandler,
  postDcimPowerPortsIndexHandler,
  deleteDcimPowerPortsIndexHandler,
  patchDcimPowerPortsIndexHandler,
  getDcimPowerPortsIdIndexHandler,
  putDcimPowerPortsIdIndexHandler,
  deleteDcimPowerPortsIdIndexHandler,
  patchDcimPowerPortsIdIndexHandler,
  getDcimPowerPortsIdTraceIndexHandler,
  getDcimRackReservationsIndexHandler,
  putDcimRackReservationsIndexHandler,
  postDcimRackReservationsIndexHandler,
  deleteDcimRackReservationsIndexHandler,
  patchDcimRackReservationsIndexHandler,
  getDcimRackReservationsIdIndexHandler,
  putDcimRackReservationsIdIndexHandler,
  deleteDcimRackReservationsIdIndexHandler,
  patchDcimRackReservationsIdIndexHandler,
  getDcimRackRolesIndexHandler,
  putDcimRackRolesIndexHandler,
  postDcimRackRolesIndexHandler,
  deleteDcimRackRolesIndexHandler,
  patchDcimRackRolesIndexHandler,
  getDcimRackRolesIdIndexHandler,
  putDcimRackRolesIdIndexHandler,
  deleteDcimRackRolesIdIndexHandler,
  patchDcimRackRolesIdIndexHandler,
  getDcimRacksIndexHandler,
  putDcimRacksIndexHandler,
  postDcimRacksIndexHandler,
  deleteDcimRacksIndexHandler,
  patchDcimRacksIndexHandler,
  getDcimRacksIdIndexHandler,
  putDcimRacksIdIndexHandler,
  deleteDcimRacksIdIndexHandler,
  patchDcimRacksIdIndexHandler,
  getDcimRacksIdElevationIndexHandler,
  getDcimRearPortTemplatesIndexHandler,
  putDcimRearPortTemplatesIndexHandler,
  postDcimRearPortTemplatesIndexHandler,
  deleteDcimRearPortTemplatesIndexHandler,
  patchDcimRearPortTemplatesIndexHandler,
  getDcimRearPortTemplatesIdIndexHandler,
  putDcimRearPortTemplatesIdIndexHandler,
  deleteDcimRearPortTemplatesIdIndexHandler,
  patchDcimRearPortTemplatesIdIndexHandler,
  getDcimRearPortsIndexHandler,
  putDcimRearPortsIndexHandler,
  postDcimRearPortsIndexHandler,
  deleteDcimRearPortsIndexHandler,
  patchDcimRearPortsIndexHandler,
  getDcimRearPortsIdIndexHandler,
  putDcimRearPortsIdIndexHandler,
  deleteDcimRearPortsIdIndexHandler,
  patchDcimRearPortsIdIndexHandler,
  getDcimRearPortsIdPathsIndexHandler,
  getDcimRegionsIndexHandler,
  putDcimRegionsIndexHandler,
  postDcimRegionsIndexHandler,
  deleteDcimRegionsIndexHandler,
  patchDcimRegionsIndexHandler,
  getDcimRegionsIdIndexHandler,
  putDcimRegionsIdIndexHandler,
  deleteDcimRegionsIdIndexHandler,
  patchDcimRegionsIdIndexHandler,
  getDcimSiteGroupsIndexHandler,
  putDcimSiteGroupsIndexHandler,
  postDcimSiteGroupsIndexHandler,
  deleteDcimSiteGroupsIndexHandler,
  patchDcimSiteGroupsIndexHandler,
  getDcimSiteGroupsIdIndexHandler,
  putDcimSiteGroupsIdIndexHandler,
  deleteDcimSiteGroupsIdIndexHandler,
  patchDcimSiteGroupsIdIndexHandler,
  getDcimSitesIndexHandler,
  putDcimSitesIndexHandler,
  postDcimSitesIndexHandler,
  deleteDcimSitesIndexHandler,
  patchDcimSitesIndexHandler,
  getDcimSitesIdIndexHandler,
  putDcimSitesIdIndexHandler,
  deleteDcimSitesIdIndexHandler,
  patchDcimSitesIdIndexHandler,
  getDcimVirtualChassisIndexHandler,
  putDcimVirtualChassisIndexHandler,
  postDcimVirtualChassisIndexHandler,
  deleteDcimVirtualChassisIndexHandler,
  patchDcimVirtualChassisIndexHandler,
  getDcimVirtualChassisIdIndexHandler,
  putDcimVirtualChassisIdIndexHandler,
  deleteDcimVirtualChassisIdIndexHandler,
  patchDcimVirtualChassisIdIndexHandler,
  getDcimVirtualDeviceContextsIndexHandler,
  putDcimVirtualDeviceContextsIndexHandler,
  postDcimVirtualDeviceContextsIndexHandler,
  deleteDcimVirtualDeviceContextsIndexHandler,
  patchDcimVirtualDeviceContextsIndexHandler,
  getDcimVirtualDeviceContextsIdIndexHandler,
  putDcimVirtualDeviceContextsIdIndexHandler,
  deleteDcimVirtualDeviceContextsIdIndexHandler,
  patchDcimVirtualDeviceContextsIdIndexHandler,
} from '../routes'

export const dcimHandler = new Hono()
  .get(
    '/dcim/cable-terminations/',
    getDcimCableTerminationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/cable-terminations/',
    putDcimCableTerminationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/cable-terminations/',
    postDcimCableTerminationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/cable-terminations/',
    deleteDcimCableTerminationsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/cable-terminations/',
    patchDcimCableTerminationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/cable-terminations/:id/',
    getDcimCableTerminationsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/cable-terminations/:id/',
    putDcimCableTerminationsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/cable-terminations/:id/',
    deleteDcimCableTerminationsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/cable-terminations/:id/',
    patchDcimCableTerminationsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/cables/',
    getDcimCablesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/cables/',
    putDcimCablesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/cables/',
    postDcimCablesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/cables/',
    deleteDcimCablesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/cables/',
    patchDcimCablesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/dcim/console-port-templates/',
    getDcimConsolePortTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/console-port-templates/',
    putDcimConsolePortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/console-port-templates/',
    postDcimConsolePortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/console-port-templates/',
    deleteDcimConsolePortTemplatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/console-port-templates/',
    patchDcimConsolePortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/console-ports/',
    putDcimConsolePortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/console-ports/',
    postDcimConsolePortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/console-ports/',
    deleteDcimConsolePortsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/console-ports/',
    patchDcimConsolePortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/console-server-port-templates/',
    putDcimConsoleServerPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/console-server-port-templates/',
    postDcimConsoleServerPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/console-server-port-templates/',
    deleteDcimConsoleServerPortTemplatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/console-server-port-templates/',
    patchDcimConsoleServerPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/console-server-ports/',
    putDcimConsoleServerPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/console-server-ports/',
    postDcimConsoleServerPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/console-server-ports/',
    deleteDcimConsoleServerPortsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/console-server-ports/',
    patchDcimConsoleServerPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/device-bay-templates/',
    putDcimDeviceBayTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/device-bay-templates/',
    postDcimDeviceBayTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/device-bay-templates/',
    deleteDcimDeviceBayTemplatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/device-bay-templates/',
    patchDcimDeviceBayTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/device-bays/',
    putDcimDeviceBaysIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/device-bays/',
    postDcimDeviceBaysIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/device-bays/',
    deleteDcimDeviceBaysIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/device-bays/',
    patchDcimDeviceBaysIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/device-roles/',
    putDcimDeviceRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/device-roles/',
    postDcimDeviceRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/device-roles/',
    deleteDcimDeviceRolesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/device-roles/',
    patchDcimDeviceRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/device-types/',
    putDcimDeviceTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/device-types/',
    postDcimDeviceTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/device-types/',
    deleteDcimDeviceTypesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/device-types/',
    patchDcimDeviceTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/devices/',
    putDcimDevicesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/devices/',
    postDcimDevicesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/devices/',
    deleteDcimDevicesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/devices/',
    patchDcimDevicesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/dcim/devices/:id/napalm/',
    getDcimDevicesIdNapalmIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/front-port-templates/',
    getDcimFrontPortTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/front-port-templates/',
    putDcimFrontPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/front-port-templates/',
    postDcimFrontPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/front-port-templates/',
    deleteDcimFrontPortTemplatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/front-port-templates/',
    patchDcimFrontPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/front-ports/',
    putDcimFrontPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/front-ports/',
    postDcimFrontPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/front-ports/',
    deleteDcimFrontPortsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/front-ports/',
    patchDcimFrontPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/dcim/front-ports/:id/paths/',
    getDcimFrontPortsIdPathsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/interface-templates/',
    getDcimInterfaceTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/interface-templates/',
    putDcimInterfaceTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/interface-templates/',
    postDcimInterfaceTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/interface-templates/',
    deleteDcimInterfaceTemplatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/interface-templates/',
    patchDcimInterfaceTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/interfaces/',
    putDcimInterfacesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/interfaces/',
    postDcimInterfacesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/interfaces/',
    deleteDcimInterfacesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/interfaces/',
    patchDcimInterfacesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/dcim/interfaces/:id/trace/',
    getDcimInterfacesIdTraceIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/inventory-item-roles/',
    getDcimInventoryItemRolesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/inventory-item-roles/',
    putDcimInventoryItemRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/inventory-item-roles/',
    postDcimInventoryItemRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/inventory-item-roles/',
    deleteDcimInventoryItemRolesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/inventory-item-roles/',
    patchDcimInventoryItemRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/inventory-item-roles/:id/',
    getDcimInventoryItemRolesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/inventory-item-roles/:id/',
    putDcimInventoryItemRolesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/inventory-item-roles/:id/',
    deleteDcimInventoryItemRolesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/inventory-item-roles/:id/',
    patchDcimInventoryItemRolesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/inventory-item-templates/',
    getDcimInventoryItemTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/inventory-item-templates/',
    putDcimInventoryItemTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/inventory-item-templates/',
    postDcimInventoryItemTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/inventory-item-templates/',
    deleteDcimInventoryItemTemplatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/inventory-item-templates/',
    patchDcimInventoryItemTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/inventory-item-templates/:id/',
    getDcimInventoryItemTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/inventory-item-templates/:id/',
    putDcimInventoryItemTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/inventory-item-templates/:id/',
    deleteDcimInventoryItemTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/inventory-item-templates/:id/',
    patchDcimInventoryItemTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/inventory-items/',
    getDcimInventoryItemsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/inventory-items/',
    putDcimInventoryItemsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/inventory-items/',
    postDcimInventoryItemsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/inventory-items/',
    deleteDcimInventoryItemsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/inventory-items/',
    patchDcimInventoryItemsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/dcim/locations/',
    getDcimLocationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/locations/',
    putDcimLocationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/locations/',
    postDcimLocationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/locations/',
    deleteDcimLocationsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/locations/',
    patchDcimLocationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/locations/:id/',
    getDcimLocationsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/locations/:id/',
    putDcimLocationsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/locations/:id/',
    deleteDcimLocationsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/locations/:id/',
    patchDcimLocationsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/manufacturers/',
    getDcimManufacturersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/manufacturers/',
    putDcimManufacturersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/manufacturers/',
    postDcimManufacturersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/manufacturers/',
    deleteDcimManufacturersIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/manufacturers/',
    patchDcimManufacturersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/dcim/module-bay-templates/',
    getDcimModuleBayTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/module-bay-templates/',
    putDcimModuleBayTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/module-bay-templates/',
    postDcimModuleBayTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/module-bay-templates/',
    deleteDcimModuleBayTemplatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/module-bay-templates/',
    patchDcimModuleBayTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/module-bay-templates/:id/',
    getDcimModuleBayTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/module-bay-templates/:id/',
    putDcimModuleBayTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/module-bay-templates/:id/',
    deleteDcimModuleBayTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/module-bay-templates/:id/',
    patchDcimModuleBayTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/module-bays/',
    getDcimModuleBaysIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/module-bays/',
    putDcimModuleBaysIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/module-bays/',
    postDcimModuleBaysIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/module-bays/',
    deleteDcimModuleBaysIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/module-bays/',
    patchDcimModuleBaysIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/module-bays/:id/',
    getDcimModuleBaysIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/module-bays/:id/',
    putDcimModuleBaysIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/module-bays/:id/',
    deleteDcimModuleBaysIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/module-bays/:id/',
    patchDcimModuleBaysIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/module-types/',
    getDcimModuleTypesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/module-types/',
    putDcimModuleTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/module-types/',
    postDcimModuleTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/module-types/',
    deleteDcimModuleTypesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/module-types/',
    patchDcimModuleTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/module-types/:id/',
    getDcimModuleTypesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/module-types/:id/',
    putDcimModuleTypesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/module-types/:id/',
    deleteDcimModuleTypesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/module-types/:id/',
    patchDcimModuleTypesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/modules/',
    getDcimModulesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/modules/',
    putDcimModulesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/modules/',
    postDcimModulesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/modules/',
    deleteDcimModulesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/modules/',
    patchDcimModulesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/modules/:id/',
    getDcimModulesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/modules/:id/',
    putDcimModulesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/modules/:id/',
    deleteDcimModulesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/modules/:id/',
    patchDcimModulesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/platforms/',
    getDcimPlatformsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/platforms/',
    putDcimPlatformsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/platforms/',
    postDcimPlatformsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/platforms/',
    deleteDcimPlatformsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/platforms/',
    patchDcimPlatformsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/dcim/power-feeds/',
    getDcimPowerFeedsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/power-feeds/',
    putDcimPowerFeedsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/power-feeds/',
    postDcimPowerFeedsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/power-feeds/',
    deleteDcimPowerFeedsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/power-feeds/',
    patchDcimPowerFeedsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/dcim/power-feeds/:id/trace/',
    getDcimPowerFeedsIdTraceIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/power-outlet-templates/',
    getDcimPowerOutletTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/power-outlet-templates/',
    putDcimPowerOutletTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/power-outlet-templates/',
    postDcimPowerOutletTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/power-outlet-templates/',
    deleteDcimPowerOutletTemplatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/power-outlet-templates/',
    patchDcimPowerOutletTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/power-outlets/',
    putDcimPowerOutletsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/power-outlets/',
    postDcimPowerOutletsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/power-outlets/',
    deleteDcimPowerOutletsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/power-outlets/',
    patchDcimPowerOutletsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/power-panels/',
    putDcimPowerPanelsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/power-panels/',
    postDcimPowerPanelsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/power-panels/',
    deleteDcimPowerPanelsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/power-panels/',
    patchDcimPowerPanelsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/power-port-templates/',
    putDcimPowerPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/power-port-templates/',
    postDcimPowerPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/power-port-templates/',
    deleteDcimPowerPortTemplatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/power-port-templates/',
    patchDcimPowerPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/power-ports/',
    putDcimPowerPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/power-ports/',
    postDcimPowerPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/power-ports/',
    deleteDcimPowerPortsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/power-ports/',
    patchDcimPowerPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/dcim/rack-reservations/',
    getDcimRackReservationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/rack-reservations/',
    putDcimRackReservationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/rack-reservations/',
    postDcimRackReservationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/rack-reservations/',
    deleteDcimRackReservationsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/rack-reservations/',
    patchDcimRackReservationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/rack-roles/',
    putDcimRackRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/rack-roles/',
    postDcimRackRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/rack-roles/',
    deleteDcimRackRolesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/rack-roles/',
    patchDcimRackRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/racks/',
    putDcimRacksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/racks/',
    postDcimRacksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/racks/',
    deleteDcimRacksIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/racks/',
    patchDcimRacksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/rear-port-templates/',
    putDcimRearPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/rear-port-templates/',
    postDcimRearPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/rear-port-templates/',
    deleteDcimRearPortTemplatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/rear-port-templates/',
    patchDcimRearPortTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/dcim/rear-ports/',
    putDcimRearPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/rear-ports/',
    postDcimRearPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/rear-ports/',
    deleteDcimRearPortsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/rear-ports/',
    patchDcimRearPortsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/dcim/rear-ports/:id/paths/',
    getDcimRearPortsIdPathsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/regions/',
    getDcimRegionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/regions/',
    putDcimRegionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/regions/',
    postDcimRegionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/regions/',
    deleteDcimRegionsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/regions/',
    patchDcimRegionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/dcim/site-groups/',
    getDcimSiteGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/site-groups/',
    putDcimSiteGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/site-groups/',
    postDcimSiteGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/site-groups/',
    deleteDcimSiteGroupsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/site-groups/',
    patchDcimSiteGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/site-groups/:id/',
    getDcimSiteGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/site-groups/:id/',
    putDcimSiteGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/site-groups/:id/',
    deleteDcimSiteGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/site-groups/:id/',
    patchDcimSiteGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/sites/',
    getDcimSitesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/sites/',
    putDcimSitesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/sites/',
    postDcimSitesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/sites/',
    deleteDcimSitesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/sites/',
    patchDcimSitesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/dcim/virtual-chassis/',
    getDcimVirtualChassisIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/virtual-chassis/',
    putDcimVirtualChassisIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/virtual-chassis/',
    postDcimVirtualChassisIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/virtual-chassis/',
    deleteDcimVirtualChassisIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/virtual-chassis/',
    patchDcimVirtualChassisIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .get(
    '/dcim/virtual-device-contexts/',
    getDcimVirtualDeviceContextsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/virtual-device-contexts/',
    putDcimVirtualDeviceContextsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dcim/virtual-device-contexts/',
    postDcimVirtualDeviceContextsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/virtual-device-contexts/',
    deleteDcimVirtualDeviceContextsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/virtual-device-contexts/',
    patchDcimVirtualDeviceContextsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dcim/virtual-device-contexts/:id/',
    getDcimVirtualDeviceContextsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dcim/virtual-device-contexts/:id/',
    putDcimVirtualDeviceContextsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dcim/virtual-device-contexts/:id/',
    deleteDcimVirtualDeviceContextsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dcim/virtual-device-contexts/:id/',
    patchDcimVirtualDeviceContextsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
