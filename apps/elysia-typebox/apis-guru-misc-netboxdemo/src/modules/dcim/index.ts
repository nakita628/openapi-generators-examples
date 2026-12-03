import { Elysia, t } from 'elysia'
import {
  CableSchema,
  ConsolePortSchema,
  ConsolePortTemplateSchema,
  ConsoleServerPortSchema,
  ConsoleServerPortTemplateSchema,
  DeviceSchema,
  DeviceBaySchema,
  DeviceBayTemplateSchema,
  DeviceInterfaceSchema,
  DeviceNAPALMSchema,
  DeviceRoleSchema,
  DeviceTypeSchema,
  DeviceWithConfigContextSchema,
  FrontPortSchema,
  FrontPortRearPortSchema,
  FrontPortTemplateSchema,
  InterfaceConnectionSchema,
  InterfaceTemplateSchema,
  InventoryItemSchema,
  ManufacturerSchema,
  NestedCableSchema,
  NestedClusterSchema,
  NestedDeviceSchema,
  NestedDeviceRoleSchema,
  NestedDeviceTypeSchema,
  NestedIPAddressSchema,
  NestedInterfaceSchema,
  NestedManufacturerSchema,
  NestedPlatformSchema,
  NestedPowerPanelSchema,
  NestedPowerPortSchema,
  NestedPowerPortTemplateSchema,
  NestedRackSchema,
  NestedRackGroupSchema,
  NestedRackRoleSchema,
  NestedRearPortTemplateSchema,
  NestedRegionSchema,
  NestedSiteSchema,
  NestedTenantSchema,
  NestedUserSchema,
  NestedVLANSchema,
  NestedVirtualChassisSchema,
  PlatformSchema,
  PowerFeedSchema,
  PowerOutletSchema,
  PowerOutletTemplateSchema,
  PowerPanelSchema,
  PowerPortSchema,
  PowerPortTemplateSchema,
  RackSchema,
  RackGroupSchema,
  RackReservationSchema,
  RackRoleSchema,
  RackUnitSchema,
  RearPortSchema,
  RearPortTemplateSchema,
  RegionSchema,
  SiteSchema,
  VirtualChassisSchema,
  WritableCableSchema,
  WritableConsolePortSchema,
  WritableConsolePortTemplateSchema,
  WritableConsoleServerPortSchema,
  WritableConsoleServerPortTemplateSchema,
  WritableDeviceBaySchema,
  WritableDeviceBayTemplateSchema,
  WritableDeviceInterfaceSchema,
  WritableDeviceTypeSchema,
  WritableDeviceWithConfigContextSchema,
  WritableFrontPortSchema,
  WritableFrontPortTemplateSchema,
  WritableInterfaceTemplateSchema,
  WritableInventoryItemSchema,
  WritablePlatformSchema,
  WritablePowerFeedSchema,
  WritablePowerOutletSchema,
  WritablePowerOutletTemplateSchema,
  WritablePowerPanelSchema,
  WritablePowerPortSchema,
  WritablePowerPortTemplateSchema,
  WritableRackSchema,
  WritableRackGroupSchema,
  WritableRackReservationSchema,
  WritableRearPortSchema,
  WritableRearPortTemplateSchema,
  WritableRegionSchema,
  WritableSiteSchema,
  WritableVirtualChassisSchema,
} from '../../components/schemas'
import { DcimModel } from './model'

export const dcim = new Elysia()
  .model({
    Cable: CableSchema,
    ConsolePort: ConsolePortSchema,
    ConsolePortTemplate: ConsolePortTemplateSchema,
    ConsoleServerPort: ConsoleServerPortSchema,
    ConsoleServerPortTemplate: ConsoleServerPortTemplateSchema,
    Device: DeviceSchema,
    DeviceBay: DeviceBaySchema,
    DeviceBayTemplate: DeviceBayTemplateSchema,
    DeviceInterface: DeviceInterfaceSchema,
    DeviceNAPALM: DeviceNAPALMSchema,
    DeviceRole: DeviceRoleSchema,
    DeviceType: DeviceTypeSchema,
    DeviceWithConfigContext: DeviceWithConfigContextSchema,
    FrontPort: FrontPortSchema,
    FrontPortRearPort: FrontPortRearPortSchema,
    FrontPortTemplate: FrontPortTemplateSchema,
    InterfaceConnection: InterfaceConnectionSchema,
    InterfaceTemplate: InterfaceTemplateSchema,
    InventoryItem: InventoryItemSchema,
    Manufacturer: ManufacturerSchema,
    NestedCable: NestedCableSchema,
    NestedCluster: NestedClusterSchema,
    NestedDevice: NestedDeviceSchema,
    NestedDeviceRole: NestedDeviceRoleSchema,
    NestedDeviceType: NestedDeviceTypeSchema,
    NestedIPAddress: NestedIPAddressSchema,
    NestedInterface: NestedInterfaceSchema,
    NestedManufacturer: NestedManufacturerSchema,
    NestedPlatform: NestedPlatformSchema,
    NestedPowerPanel: NestedPowerPanelSchema,
    NestedPowerPort: NestedPowerPortSchema,
    NestedPowerPortTemplate: NestedPowerPortTemplateSchema,
    NestedRack: NestedRackSchema,
    NestedRackGroup: NestedRackGroupSchema,
    NestedRackRole: NestedRackRoleSchema,
    NestedRearPortTemplate: NestedRearPortTemplateSchema,
    NestedRegion: NestedRegionSchema,
    NestedSite: NestedSiteSchema,
    NestedTenant: NestedTenantSchema,
    NestedUser: NestedUserSchema,
    NestedVLAN: NestedVLANSchema,
    NestedVirtualChassis: NestedVirtualChassisSchema,
    Platform: PlatformSchema,
    PowerFeed: PowerFeedSchema,
    PowerOutlet: PowerOutletSchema,
    PowerOutletTemplate: PowerOutletTemplateSchema,
    PowerPanel: PowerPanelSchema,
    PowerPort: PowerPortSchema,
    PowerPortTemplate: PowerPortTemplateSchema,
    Rack: RackSchema,
    RackGroup: RackGroupSchema,
    RackReservation: RackReservationSchema,
    RackRole: RackRoleSchema,
    RackUnit: RackUnitSchema,
    RearPort: RearPortSchema,
    RearPortTemplate: RearPortTemplateSchema,
    Region: RegionSchema,
    Site: SiteSchema,
    VirtualChassis: VirtualChassisSchema,
    WritableCable: WritableCableSchema,
    WritableConsolePort: WritableConsolePortSchema,
    WritableConsolePortTemplate: WritableConsolePortTemplateSchema,
    WritableConsoleServerPort: WritableConsoleServerPortSchema,
    WritableConsoleServerPortTemplate: WritableConsoleServerPortTemplateSchema,
    WritableDeviceBay: WritableDeviceBaySchema,
    WritableDeviceBayTemplate: WritableDeviceBayTemplateSchema,
    WritableDeviceInterface: WritableDeviceInterfaceSchema,
    WritableDeviceType: WritableDeviceTypeSchema,
    WritableDeviceWithConfigContext: WritableDeviceWithConfigContextSchema,
    WritableFrontPort: WritableFrontPortSchema,
    WritableFrontPortTemplate: WritableFrontPortTemplateSchema,
    WritableInterfaceTemplate: WritableInterfaceTemplateSchema,
    WritableInventoryItem: WritableInventoryItemSchema,
    WritablePlatform: WritablePlatformSchema,
    WritablePowerFeed: WritablePowerFeedSchema,
    WritablePowerOutlet: WritablePowerOutletSchema,
    WritablePowerOutletTemplate: WritablePowerOutletTemplateSchema,
    WritablePowerPanel: WritablePowerPanelSchema,
    WritablePowerPort: WritablePowerPortSchema,
    WritablePowerPortTemplate: WritablePowerPortTemplateSchema,
    WritableRack: WritableRackSchema,
    WritableRackGroup: WritableRackGroupSchema,
    WritableRackReservation: WritableRackReservationSchema,
    WritableRearPort: WritableRearPortSchema,
    WritableRearPortTemplate: WritableRearPortTemplateSchema,
    WritableRegion: WritableRegionSchema,
    WritableSite: WritableSiteSchema,
    WritableVirtualChassis: WritableVirtualChassisSchema,
  })
  .get('/dcim/cables', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_cables_listQuery,
    response: { 200: DcimModel.dcim_cables_listResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_cables_list',
    },
  })
  .post('/dcim/cables', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCable',
    response: { 201: 'Cable' },
    detail: { tags: ['dcim'], operationId: 'dcim_cables_create' },
  })
  .get('/dcim/cables/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_cables_readParams,
    response: { 200: 'Cable' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_cables_read',
    },
  })
  .put('/dcim/cables/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_cables_updateParams,
    body: 'WritableCable',
    response: { 200: 'Cable' },
    detail: { tags: ['dcim'], operationId: 'dcim_cables_update' },
  })
  .delete('/dcim/cables/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_cables_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_cables_delete' },
  })
  .patch('/dcim/cables/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_cables_partial_updateParams,
    body: 'WritableCable',
    response: { 200: 'Cable' },
    detail: { tags: ['dcim'], operationId: 'dcim_cables_partial_update' },
  })
  .get('/dcim/connected-device', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimConnectedDeviceListQuery,
    response: { 200: 'Device' },
    detail: {
      tags: ['dcim'],
      description:
        'This endpoint allows a user to determine what device (if any) is connected to a given peer device and peer\ninterface. This is useful in a situation where a device boots with no configuration, but can detect its neighbors\nvia a protocol such as LLDP. Two query parameters must be included in the request:\n\n* `peer_device`: The name of the peer device\n* `peer_interface`: The name of the peer interface',
      operationId: 'dcim_connected-device_list',
    },
  })
  .get('/dcim/console-connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimConsoleConnectionsListQuery,
    response: { 200: DcimModel.dcimConsoleConnectionsListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_console-connections_list' },
  })
  .get('/dcim/console-port-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimConsolePortTemplatesListQuery,
    response: { 200: DcimModel.dcimConsolePortTemplatesListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_console-port-templates_list',
    },
  })
  .post('/dcim/console-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsolePortTemplate',
    response: { 201: 'ConsolePortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-port-templates_create' },
  })
  .get('/dcim/console-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsolePortTemplatesReadParams,
    response: { 200: 'ConsolePortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_console-port-templates_read',
    },
  })
  .put('/dcim/console-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsolePortTemplatesUpdateParams,
    body: 'WritableConsolePortTemplate',
    response: { 200: 'ConsolePortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-port-templates_update' },
  })
  .delete('/dcim/console-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsolePortTemplatesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_console-port-templates_delete' },
  })
  .patch('/dcim/console-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsolePortTemplatesPartialUpdateParams,
    body: 'WritableConsolePortTemplate',
    response: { 200: 'ConsolePortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-port-templates_partial_update' },
  })
  .get('/dcim/console-ports', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimConsolePortsListQuery,
    response: { 200: DcimModel.dcimConsolePortsListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_console-ports_list',
    },
  })
  .post('/dcim/console-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsolePort',
    response: { 201: 'ConsolePort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-ports_create' },
  })
  .get('/dcim/console-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsolePortsReadParams,
    response: { 200: 'ConsolePort' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_console-ports_read',
    },
  })
  .put('/dcim/console-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsolePortsUpdateParams,
    body: 'WritableConsolePort',
    response: { 200: 'ConsolePort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-ports_update' },
  })
  .delete('/dcim/console-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsolePortsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_console-ports_delete' },
  })
  .patch('/dcim/console-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsolePortsPartialUpdateParams,
    body: 'WritableConsolePort',
    response: { 200: 'ConsolePort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-ports_partial_update' },
  })
  .get('/dcim/console-ports/:id/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsolePortsTraceParams,
    response: { 200: 'ConsolePort' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_console-ports_trace',
    },
  })
  .get('/dcim/console-server-port-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimConsoleServerPortTemplatesListQuery,
    response: { 200: DcimModel.dcimConsoleServerPortTemplatesListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_console-server-port-templates_list',
    },
  })
  .post('/dcim/console-server-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsoleServerPortTemplate',
    response: { 201: 'ConsoleServerPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-port-templates_create' },
  })
  .get('/dcim/console-server-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsoleServerPortTemplatesReadParams,
    response: { 200: 'ConsoleServerPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_console-server-port-templates_read',
    },
  })
  .put('/dcim/console-server-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsoleServerPortTemplatesUpdateParams,
    body: 'WritableConsoleServerPortTemplate',
    response: { 200: 'ConsoleServerPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-port-templates_update' },
  })
  .delete('/dcim/console-server-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsoleServerPortTemplatesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-port-templates_delete' },
  })
  .patch('/dcim/console-server-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsoleServerPortTemplatesPartialUpdateParams,
    body: 'WritableConsoleServerPortTemplate',
    response: { 200: 'ConsoleServerPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-port-templates_partial_update' },
  })
  .get('/dcim/console-server-ports', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimConsoleServerPortsListQuery,
    response: { 200: DcimModel.dcimConsoleServerPortsListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_console-server-ports_list',
    },
  })
  .post('/dcim/console-server-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsoleServerPort',
    response: { 201: 'ConsoleServerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-ports_create' },
  })
  .get('/dcim/console-server-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsoleServerPortsReadParams,
    response: { 200: 'ConsoleServerPort' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_console-server-ports_read',
    },
  })
  .put('/dcim/console-server-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsoleServerPortsUpdateParams,
    body: 'WritableConsoleServerPort',
    response: { 200: 'ConsoleServerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-ports_update' },
  })
  .delete('/dcim/console-server-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsoleServerPortsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-ports_delete' },
  })
  .patch('/dcim/console-server-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsoleServerPortsPartialUpdateParams,
    body: 'WritableConsoleServerPort',
    response: { 200: 'ConsoleServerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-ports_partial_update' },
  })
  .get('/dcim/console-server-ports/:id/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsoleServerPortsTraceParams,
    response: { 200: 'ConsoleServerPort' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_console-server-ports_trace',
    },
  })
  .get('/dcim/device-bay-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimDeviceBayTemplatesListQuery,
    response: { 200: DcimModel.dcimDeviceBayTemplatesListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_device-bay-templates_list',
    },
  })
  .post('/dcim/device-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceBayTemplate',
    response: { 201: 'DeviceBayTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bay-templates_create' },
  })
  .get('/dcim/device-bay-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceBayTemplatesReadParams,
    response: { 200: 'DeviceBayTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_device-bay-templates_read',
    },
  })
  .put('/dcim/device-bay-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceBayTemplatesUpdateParams,
    body: 'WritableDeviceBayTemplate',
    response: { 200: 'DeviceBayTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bay-templates_update' },
  })
  .delete('/dcim/device-bay-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceBayTemplatesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bay-templates_delete' },
  })
  .patch('/dcim/device-bay-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceBayTemplatesPartialUpdateParams,
    body: 'WritableDeviceBayTemplate',
    response: { 200: 'DeviceBayTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bay-templates_partial_update' },
  })
  .get('/dcim/device-bays', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimDeviceBaysListQuery,
    response: { 200: DcimModel.dcimDeviceBaysListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_device-bays_list',
    },
  })
  .post('/dcim/device-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceBay',
    response: { 201: 'DeviceBay' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bays_create' },
  })
  .get('/dcim/device-bays/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceBaysReadParams,
    response: { 200: 'DeviceBay' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_device-bays_read',
    },
  })
  .put('/dcim/device-bays/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceBaysUpdateParams,
    body: 'WritableDeviceBay',
    response: { 200: 'DeviceBay' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bays_update' },
  })
  .delete('/dcim/device-bays/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceBaysDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bays_delete' },
  })
  .patch('/dcim/device-bays/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceBaysPartialUpdateParams,
    body: 'WritableDeviceBay',
    response: { 200: 'DeviceBay' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bays_partial_update' },
  })
  .get('/dcim/device-roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimDeviceRolesListQuery,
    response: { 200: DcimModel.dcimDeviceRolesListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_device-roles_list',
    },
  })
  .post('/dcim/device-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceRole',
    response: { 201: 'DeviceRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-roles_create' },
  })
  .get('/dcim/device-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceRolesReadParams,
    response: { 200: 'DeviceRole' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_device-roles_read',
    },
  })
  .put('/dcim/device-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceRolesUpdateParams,
    body: 'DeviceRole',
    response: { 200: 'DeviceRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-roles_update' },
  })
  .delete('/dcim/device-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceRolesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_device-roles_delete' },
  })
  .patch('/dcim/device-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceRolesPartialUpdateParams,
    body: 'DeviceRole',
    response: { 200: 'DeviceRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-roles_partial_update' },
  })
  .get('/dcim/device-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimDeviceTypesListQuery,
    response: { 200: DcimModel.dcimDeviceTypesListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_device-types_list',
    },
  })
  .post('/dcim/device-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceType',
    response: { 201: 'DeviceType' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-types_create' },
  })
  .get('/dcim/device-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceTypesReadParams,
    response: { 200: 'DeviceType' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_device-types_read',
    },
  })
  .put('/dcim/device-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceTypesUpdateParams,
    body: 'WritableDeviceType',
    response: { 200: 'DeviceType' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-types_update' },
  })
  .delete('/dcim/device-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceTypesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_device-types_delete' },
  })
  .patch('/dcim/device-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceTypesPartialUpdateParams,
    body: 'WritableDeviceType',
    response: { 200: 'DeviceType' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-types_partial_update' },
  })
  .get('/dcim/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_devices_listQuery,
    response: { 200: DcimModel.dcim_devices_listResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_devices_list',
    },
  })
  .post('/dcim/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceWithConfigContext',
    response: { 201: 'DeviceWithConfigContext' },
    detail: { tags: ['dcim'], operationId: 'dcim_devices_create' },
  })
  .get('/dcim/devices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_devices_readParams,
    response: { 200: 'DeviceWithConfigContext' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_devices_read',
    },
  })
  .put('/dcim/devices/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_devices_updateParams,
    body: 'WritableDeviceWithConfigContext',
    response: { 200: 'DeviceWithConfigContext' },
    detail: { tags: ['dcim'], operationId: 'dcim_devices_update' },
  })
  .delete('/dcim/devices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_devices_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_devices_delete' },
  })
  .patch('/dcim/devices/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_devices_partial_updateParams,
    body: 'WritableDeviceWithConfigContext',
    response: { 200: 'DeviceWithConfigContext' },
    detail: { tags: ['dcim'], operationId: 'dcim_devices_partial_update' },
  })
  .get('/dcim/devices/:id/graphs', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_devices_graphsParams,
    response: { 200: 'DeviceWithConfigContext' },
    detail: {
      tags: ['dcim'],
      description: 'A convenience method for rendering graphs for a particular Device.',
      operationId: 'dcim_devices_graphs',
    },
  })
  .get('/dcim/devices/:id/napalm', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_devices_napalmParams,
    query: DcimModel.dcim_devices_napalmQuery,
    response: { 200: 'DeviceNAPALM' },
    detail: {
      tags: ['dcim'],
      description: 'Execute a NAPALM method on a Device',
      operationId: 'dcim_devices_napalm',
    },
  })
  .get('/dcim/front-port-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimFrontPortTemplatesListQuery,
    response: { 200: DcimModel.dcimFrontPortTemplatesListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_front-port-templates_list',
    },
  })
  .post('/dcim/front-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableFrontPortTemplate',
    response: { 201: 'FrontPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-port-templates_create' },
  })
  .get('/dcim/front-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimFrontPortTemplatesReadParams,
    response: { 200: 'FrontPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_front-port-templates_read',
    },
  })
  .put('/dcim/front-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimFrontPortTemplatesUpdateParams,
    body: 'WritableFrontPortTemplate',
    response: { 200: 'FrontPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-port-templates_update' },
  })
  .delete('/dcim/front-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimFrontPortTemplatesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_front-port-templates_delete' },
  })
  .patch('/dcim/front-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimFrontPortTemplatesPartialUpdateParams,
    body: 'WritableFrontPortTemplate',
    response: { 200: 'FrontPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-port-templates_partial_update' },
  })
  .get('/dcim/front-ports', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimFrontPortsListQuery,
    response: { 200: DcimModel.dcimFrontPortsListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_front-ports_list',
    },
  })
  .post('/dcim/front-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableFrontPort',
    response: { 201: 'FrontPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-ports_create' },
  })
  .get('/dcim/front-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimFrontPortsReadParams,
    response: { 200: 'FrontPort' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_front-ports_read',
    },
  })
  .put('/dcim/front-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimFrontPortsUpdateParams,
    body: 'WritableFrontPort',
    response: { 200: 'FrontPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-ports_update' },
  })
  .delete('/dcim/front-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimFrontPortsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_front-ports_delete' },
  })
  .patch('/dcim/front-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimFrontPortsPartialUpdateParams,
    body: 'WritableFrontPort',
    response: { 200: 'FrontPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-ports_partial_update' },
  })
  .get('/dcim/front-ports/:id/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimFrontPortsTraceParams,
    response: { 200: 'FrontPort' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_front-ports_trace',
    },
  })
  .get('/dcim/interface-connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimInterfaceConnectionsListQuery,
    response: { 200: DcimModel.dcimInterfaceConnectionsListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_interface-connections_list' },
  })
  .get('/dcim/interface-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimInterfaceTemplatesListQuery,
    response: { 200: DcimModel.dcimInterfaceTemplatesListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_interface-templates_list',
    },
  })
  .post('/dcim/interface-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInterfaceTemplate',
    response: { 201: 'InterfaceTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_interface-templates_create' },
  })
  .get('/dcim/interface-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInterfaceTemplatesReadParams,
    response: { 200: 'InterfaceTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_interface-templates_read',
    },
  })
  .put('/dcim/interface-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInterfaceTemplatesUpdateParams,
    body: 'WritableInterfaceTemplate',
    response: { 200: 'InterfaceTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_interface-templates_update' },
  })
  .delete('/dcim/interface-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInterfaceTemplatesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_interface-templates_delete' },
  })
  .patch('/dcim/interface-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInterfaceTemplatesPartialUpdateParams,
    body: 'WritableInterfaceTemplate',
    response: { 200: 'InterfaceTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_interface-templates_partial_update' },
  })
  .get('/dcim/interfaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_interfaces_listQuery,
    response: { 200: DcimModel.dcim_interfaces_listResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_interfaces_list',
    },
  })
  .post('/dcim/interfaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceInterface',
    response: { 201: 'DeviceInterface' },
    detail: { tags: ['dcim'], operationId: 'dcim_interfaces_create' },
  })
  .get('/dcim/interfaces/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_interfaces_readParams,
    response: { 200: 'DeviceInterface' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_interfaces_read',
    },
  })
  .put('/dcim/interfaces/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_interfaces_updateParams,
    body: 'WritableDeviceInterface',
    response: { 200: 'DeviceInterface' },
    detail: { tags: ['dcim'], operationId: 'dcim_interfaces_update' },
  })
  .delete('/dcim/interfaces/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_interfaces_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_interfaces_delete' },
  })
  .patch('/dcim/interfaces/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_interfaces_partial_updateParams,
    body: 'WritableDeviceInterface',
    response: { 200: 'DeviceInterface' },
    detail: { tags: ['dcim'], operationId: 'dcim_interfaces_partial_update' },
  })
  .get('/dcim/interfaces/:id/graphs', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_interfaces_graphsParams,
    response: { 200: 'DeviceInterface' },
    detail: {
      tags: ['dcim'],
      description: 'A convenience method for rendering graphs for a particular interface.',
      operationId: 'dcim_interfaces_graphs',
    },
  })
  .get('/dcim/interfaces/:id/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_interfaces_traceParams,
    response: { 200: 'DeviceInterface' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_interfaces_trace',
    },
  })
  .get('/dcim/inventory-items', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimInventoryItemsListQuery,
    response: { 200: DcimModel.dcimInventoryItemsListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_inventory-items_list',
    },
  })
  .post('/dcim/inventory-items', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInventoryItem',
    response: { 201: 'InventoryItem' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-items_create' },
  })
  .get('/dcim/inventory-items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInventoryItemsReadParams,
    response: { 200: 'InventoryItem' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_inventory-items_read',
    },
  })
  .put('/dcim/inventory-items/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInventoryItemsUpdateParams,
    body: 'WritableInventoryItem',
    response: { 200: 'InventoryItem' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-items_update' },
  })
  .delete('/dcim/inventory-items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInventoryItemsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-items_delete' },
  })
  .patch('/dcim/inventory-items/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInventoryItemsPartialUpdateParams,
    body: 'WritableInventoryItem',
    response: { 200: 'InventoryItem' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-items_partial_update' },
  })
  .get('/dcim/manufacturers', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_manufacturers_listQuery,
    response: { 200: DcimModel.dcim_manufacturers_listResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_manufacturers_list',
    },
  })
  .post('/dcim/manufacturers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Manufacturer',
    response: { 201: 'Manufacturer' },
    detail: { tags: ['dcim'], operationId: 'dcim_manufacturers_create' },
  })
  .get('/dcim/manufacturers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_manufacturers_readParams,
    response: { 200: 'Manufacturer' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_manufacturers_read',
    },
  })
  .put('/dcim/manufacturers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_manufacturers_updateParams,
    body: 'Manufacturer',
    response: { 200: 'Manufacturer' },
    detail: { tags: ['dcim'], operationId: 'dcim_manufacturers_update' },
  })
  .delete('/dcim/manufacturers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_manufacturers_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_manufacturers_delete' },
  })
  .patch('/dcim/manufacturers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_manufacturers_partial_updateParams,
    body: 'Manufacturer',
    response: { 200: 'Manufacturer' },
    detail: { tags: ['dcim'], operationId: 'dcim_manufacturers_partial_update' },
  })
  .get('/dcim/platforms', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_platforms_listQuery,
    response: { 200: DcimModel.dcim_platforms_listResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_platforms_list',
    },
  })
  .post('/dcim/platforms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePlatform',
    response: { 201: 'Platform' },
    detail: { tags: ['dcim'], operationId: 'dcim_platforms_create' },
  })
  .get('/dcim/platforms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_platforms_readParams,
    response: { 200: 'Platform' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_platforms_read',
    },
  })
  .put('/dcim/platforms/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_platforms_updateParams,
    body: 'WritablePlatform',
    response: { 200: 'Platform' },
    detail: { tags: ['dcim'], operationId: 'dcim_platforms_update' },
  })
  .delete('/dcim/platforms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_platforms_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_platforms_delete' },
  })
  .patch('/dcim/platforms/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_platforms_partial_updateParams,
    body: 'WritablePlatform',
    response: { 200: 'Platform' },
    detail: { tags: ['dcim'], operationId: 'dcim_platforms_partial_update' },
  })
  .get('/dcim/power-connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimPowerConnectionsListQuery,
    response: { 200: DcimModel.dcimPowerConnectionsListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_power-connections_list' },
  })
  .get('/dcim/power-feeds', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimPowerFeedsListQuery,
    response: { 200: DcimModel.dcimPowerFeedsListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-feeds_list',
    },
  })
  .post('/dcim/power-feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerFeed',
    response: { 201: 'PowerFeed' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-feeds_create' },
  })
  .get('/dcim/power-feeds/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerFeedsReadParams,
    response: { 200: 'PowerFeed' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-feeds_read',
    },
  })
  .put('/dcim/power-feeds/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerFeedsUpdateParams,
    body: 'WritablePowerFeed',
    response: { 200: 'PowerFeed' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-feeds_update' },
  })
  .delete('/dcim/power-feeds/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerFeedsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_power-feeds_delete' },
  })
  .patch('/dcim/power-feeds/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerFeedsPartialUpdateParams,
    body: 'WritablePowerFeed',
    response: { 200: 'PowerFeed' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-feeds_partial_update' },
  })
  .get('/dcim/power-outlet-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimPowerOutletTemplatesListQuery,
    response: { 200: DcimModel.dcimPowerOutletTemplatesListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-outlet-templates_list',
    },
  })
  .post('/dcim/power-outlet-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerOutletTemplate',
    response: { 201: 'PowerOutletTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlet-templates_create' },
  })
  .get('/dcim/power-outlet-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerOutletTemplatesReadParams,
    response: { 200: 'PowerOutletTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-outlet-templates_read',
    },
  })
  .put('/dcim/power-outlet-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerOutletTemplatesUpdateParams,
    body: 'WritablePowerOutletTemplate',
    response: { 200: 'PowerOutletTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlet-templates_update' },
  })
  .delete('/dcim/power-outlet-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerOutletTemplatesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlet-templates_delete' },
  })
  .patch('/dcim/power-outlet-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerOutletTemplatesPartialUpdateParams,
    body: 'WritablePowerOutletTemplate',
    response: { 200: 'PowerOutletTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlet-templates_partial_update' },
  })
  .get('/dcim/power-outlets', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimPowerOutletsListQuery,
    response: { 200: DcimModel.dcimPowerOutletsListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-outlets_list',
    },
  })
  .post('/dcim/power-outlets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerOutlet',
    response: { 201: 'PowerOutlet' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlets_create' },
  })
  .get('/dcim/power-outlets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerOutletsReadParams,
    response: { 200: 'PowerOutlet' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-outlets_read',
    },
  })
  .put('/dcim/power-outlets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerOutletsUpdateParams,
    body: 'WritablePowerOutlet',
    response: { 200: 'PowerOutlet' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlets_update' },
  })
  .delete('/dcim/power-outlets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerOutletsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlets_delete' },
  })
  .patch('/dcim/power-outlets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerOutletsPartialUpdateParams,
    body: 'WritablePowerOutlet',
    response: { 200: 'PowerOutlet' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlets_partial_update' },
  })
  .get('/dcim/power-outlets/:id/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerOutletsTraceParams,
    response: { 200: 'PowerOutlet' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_power-outlets_trace',
    },
  })
  .get('/dcim/power-panels', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimPowerPanelsListQuery,
    response: { 200: DcimModel.dcimPowerPanelsListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-panels_list',
    },
  })
  .post('/dcim/power-panels', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerPanel',
    response: { 201: 'PowerPanel' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-panels_create' },
  })
  .get('/dcim/power-panels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPanelsReadParams,
    response: { 200: 'PowerPanel' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-panels_read',
    },
  })
  .put('/dcim/power-panels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPanelsUpdateParams,
    body: 'WritablePowerPanel',
    response: { 200: 'PowerPanel' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-panels_update' },
  })
  .delete('/dcim/power-panels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPanelsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_power-panels_delete' },
  })
  .patch('/dcim/power-panels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPanelsPartialUpdateParams,
    body: 'WritablePowerPanel',
    response: { 200: 'PowerPanel' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-panels_partial_update' },
  })
  .get('/dcim/power-port-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimPowerPortTemplatesListQuery,
    response: { 200: DcimModel.dcimPowerPortTemplatesListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-port-templates_list',
    },
  })
  .post('/dcim/power-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerPortTemplate',
    response: { 201: 'PowerPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-port-templates_create' },
  })
  .get('/dcim/power-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPortTemplatesReadParams,
    response: { 200: 'PowerPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-port-templates_read',
    },
  })
  .put('/dcim/power-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPortTemplatesUpdateParams,
    body: 'WritablePowerPortTemplate',
    response: { 200: 'PowerPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-port-templates_update' },
  })
  .delete('/dcim/power-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPortTemplatesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_power-port-templates_delete' },
  })
  .patch('/dcim/power-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPortTemplatesPartialUpdateParams,
    body: 'WritablePowerPortTemplate',
    response: { 200: 'PowerPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-port-templates_partial_update' },
  })
  .get('/dcim/power-ports', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimPowerPortsListQuery,
    response: { 200: DcimModel.dcimPowerPortsListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-ports_list',
    },
  })
  .post('/dcim/power-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerPort',
    response: { 201: 'PowerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-ports_create' },
  })
  .get('/dcim/power-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPortsReadParams,
    response: { 200: 'PowerPort' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_power-ports_read',
    },
  })
  .put('/dcim/power-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPortsUpdateParams,
    body: 'WritablePowerPort',
    response: { 200: 'PowerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-ports_update' },
  })
  .delete('/dcim/power-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPortsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_power-ports_delete' },
  })
  .patch('/dcim/power-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPortsPartialUpdateParams,
    body: 'WritablePowerPort',
    response: { 200: 'PowerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-ports_partial_update' },
  })
  .get('/dcim/power-ports/:id/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPortsTraceParams,
    response: { 200: 'PowerPort' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_power-ports_trace',
    },
  })
  .get('/dcim/rack-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimRackGroupsListQuery,
    response: { 200: DcimModel.dcimRackGroupsListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rack-groups_list',
    },
  })
  .post('/dcim/rack-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRackGroup',
    response: { 201: 'RackGroup' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-groups_create' },
  })
  .get('/dcim/rack-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackGroupsReadParams,
    response: { 200: 'RackGroup' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rack-groups_read',
    },
  })
  .put('/dcim/rack-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackGroupsUpdateParams,
    body: 'WritableRackGroup',
    response: { 200: 'RackGroup' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-groups_update' },
  })
  .delete('/dcim/rack-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackGroupsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-groups_delete' },
  })
  .patch('/dcim/rack-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackGroupsPartialUpdateParams,
    body: 'WritableRackGroup',
    response: { 200: 'RackGroup' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-groups_partial_update' },
  })
  .get('/dcim/rack-reservations', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimRackReservationsListQuery,
    response: { 200: DcimModel.dcimRackReservationsListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rack-reservations_list',
    },
  })
  .post('/dcim/rack-reservations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRackReservation',
    response: { 201: 'RackReservation' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-reservations_create' },
  })
  .get('/dcim/rack-reservations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackReservationsReadParams,
    response: { 200: 'RackReservation' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rack-reservations_read',
    },
  })
  .put('/dcim/rack-reservations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackReservationsUpdateParams,
    body: 'WritableRackReservation',
    response: { 200: 'RackReservation' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-reservations_update' },
  })
  .delete('/dcim/rack-reservations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackReservationsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-reservations_delete' },
  })
  .patch('/dcim/rack-reservations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackReservationsPartialUpdateParams,
    body: 'WritableRackReservation',
    response: { 200: 'RackReservation' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-reservations_partial_update' },
  })
  .get('/dcim/rack-roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimRackRolesListQuery,
    response: { 200: DcimModel.dcimRackRolesListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rack-roles_list',
    },
  })
  .post('/dcim/rack-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RackRole',
    response: { 201: 'RackRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-roles_create' },
  })
  .get('/dcim/rack-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackRolesReadParams,
    response: { 200: 'RackRole' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rack-roles_read',
    },
  })
  .put('/dcim/rack-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackRolesUpdateParams,
    body: 'RackRole',
    response: { 200: 'RackRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-roles_update' },
  })
  .delete('/dcim/rack-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackRolesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-roles_delete' },
  })
  .patch('/dcim/rack-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackRolesPartialUpdateParams,
    body: 'RackRole',
    response: { 200: 'RackRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-roles_partial_update' },
  })
  .get('/dcim/racks', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_racks_listQuery,
    response: { 200: DcimModel.dcim_racks_listResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_racks_list',
    },
  })
  .post('/dcim/racks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRack',
    response: { 201: 'Rack' },
    detail: { tags: ['dcim'], operationId: 'dcim_racks_create' },
  })
  .get('/dcim/racks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_racks_readParams,
    response: { 200: 'Rack' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_racks_read',
    },
  })
  .put('/dcim/racks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_racks_updateParams,
    body: 'WritableRack',
    response: { 200: 'Rack' },
    detail: { tags: ['dcim'], operationId: 'dcim_racks_update' },
  })
  .delete('/dcim/racks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_racks_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_racks_delete' },
  })
  .patch('/dcim/racks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_racks_partial_updateParams,
    body: 'WritableRack',
    response: { 200: 'Rack' },
    detail: { tags: ['dcim'], operationId: 'dcim_racks_partial_update' },
  })
  .get('/dcim/racks/:id/elevation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_racks_elevationParams,
    query: DcimModel.dcim_racks_elevationQuery,
    response: { 200: DcimModel.dcim_racks_elevationResponse200 },
    detail: {
      tags: ['dcim'],
      description:
        'Rack elevation representing the list of rack units. Also supports rendering the elevation as an SVG.',
      operationId: 'dcim_racks_elevation',
    },
  })
  .get('/dcim/rear-port-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimRearPortTemplatesListQuery,
    response: { 200: DcimModel.dcimRearPortTemplatesListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rear-port-templates_list',
    },
  })
  .post('/dcim/rear-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRearPortTemplate',
    response: { 201: 'RearPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-port-templates_create' },
  })
  .get('/dcim/rear-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRearPortTemplatesReadParams,
    response: { 200: 'RearPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rear-port-templates_read',
    },
  })
  .put('/dcim/rear-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRearPortTemplatesUpdateParams,
    body: 'WritableRearPortTemplate',
    response: { 200: 'RearPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-port-templates_update' },
  })
  .delete('/dcim/rear-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRearPortTemplatesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-port-templates_delete' },
  })
  .patch('/dcim/rear-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRearPortTemplatesPartialUpdateParams,
    body: 'WritableRearPortTemplate',
    response: { 200: 'RearPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-port-templates_partial_update' },
  })
  .get('/dcim/rear-ports', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimRearPortsListQuery,
    response: { 200: DcimModel.dcimRearPortsListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rear-ports_list',
    },
  })
  .post('/dcim/rear-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRearPort',
    response: { 201: 'RearPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-ports_create' },
  })
  .get('/dcim/rear-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRearPortsReadParams,
    response: { 200: 'RearPort' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_rear-ports_read',
    },
  })
  .put('/dcim/rear-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRearPortsUpdateParams,
    body: 'WritableRearPort',
    response: { 200: 'RearPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-ports_update' },
  })
  .delete('/dcim/rear-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRearPortsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-ports_delete' },
  })
  .patch('/dcim/rear-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRearPortsPartialUpdateParams,
    body: 'WritableRearPort',
    response: { 200: 'RearPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-ports_partial_update' },
  })
  .get('/dcim/rear-ports/:id/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRearPortsTraceParams,
    response: { 200: 'RearPort' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_rear-ports_trace',
    },
  })
  .get('/dcim/regions', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_regions_listQuery,
    response: { 200: DcimModel.dcim_regions_listResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_regions_list',
    },
  })
  .post('/dcim/regions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRegion',
    response: { 201: 'Region' },
    detail: { tags: ['dcim'], operationId: 'dcim_regions_create' },
  })
  .get('/dcim/regions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_regions_readParams,
    response: { 200: 'Region' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_regions_read',
    },
  })
  .put('/dcim/regions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_regions_updateParams,
    body: 'WritableRegion',
    response: { 200: 'Region' },
    detail: { tags: ['dcim'], operationId: 'dcim_regions_update' },
  })
  .delete('/dcim/regions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_regions_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_regions_delete' },
  })
  .patch('/dcim/regions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_regions_partial_updateParams,
    body: 'WritableRegion',
    response: { 200: 'Region' },
    detail: { tags: ['dcim'], operationId: 'dcim_regions_partial_update' },
  })
  .get('/dcim/sites', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_sites_listQuery,
    response: { 200: DcimModel.dcim_sites_listResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_sites_list',
    },
  })
  .post('/dcim/sites', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableSite',
    response: { 201: 'Site' },
    detail: { tags: ['dcim'], operationId: 'dcim_sites_create' },
  })
  .get('/dcim/sites/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_sites_readParams,
    response: { 200: 'Site' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_sites_read',
    },
  })
  .put('/dcim/sites/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_sites_updateParams,
    body: 'WritableSite',
    response: { 200: 'Site' },
    detail: { tags: ['dcim'], operationId: 'dcim_sites_update' },
  })
  .delete('/dcim/sites/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_sites_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_sites_delete' },
  })
  .patch('/dcim/sites/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_sites_partial_updateParams,
    body: 'WritableSite',
    response: { 200: 'Site' },
    detail: { tags: ['dcim'], operationId: 'dcim_sites_partial_update' },
  })
  .get('/dcim/sites/:id/graphs', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_sites_graphsParams,
    response: { 200: 'Site' },
    detail: {
      tags: ['dcim'],
      description: 'A convenience method for rendering graphs for a particular site.',
      operationId: 'dcim_sites_graphs',
    },
  })
  .get('/dcim/virtual-chassis', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimVirtualChassisListQuery,
    response: { 200: DcimModel.dcimVirtualChassisListResponse200 },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_virtual-chassis_list',
    },
  })
  .post('/dcim/virtual-chassis', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVirtualChassis',
    response: { 201: 'VirtualChassis' },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-chassis_create' },
  })
  .get('/dcim/virtual-chassis/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimVirtualChassisReadParams,
    response: { 200: 'VirtualChassis' },
    detail: {
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
      operationId: 'dcim_virtual-chassis_read',
    },
  })
  .put('/dcim/virtual-chassis/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimVirtualChassisUpdateParams,
    body: 'WritableVirtualChassis',
    response: { 200: 'VirtualChassis' },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-chassis_update' },
  })
  .delete('/dcim/virtual-chassis/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimVirtualChassisDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-chassis_delete' },
  })
  .patch('/dcim/virtual-chassis/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimVirtualChassisPartialUpdateParams,
    body: 'WritableVirtualChassis',
    response: { 200: 'VirtualChassis' },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-chassis_partial_update' },
  })
