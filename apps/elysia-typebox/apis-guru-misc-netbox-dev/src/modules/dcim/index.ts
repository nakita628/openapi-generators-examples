import { Elysia, t } from 'elysia'
import {
  CableSchema,
  CableTerminationSchema,
  ComponentNestedModuleSchema,
  ConsolePortSchema,
  ConsolePortTemplateSchema,
  ConsoleServerPortSchema,
  ConsoleServerPortTemplateSchema,
  DeviceSchema,
  DeviceBaySchema,
  DeviceBayTemplateSchema,
  DeviceNAPALMSchema,
  DeviceRoleSchema,
  DeviceTypeSchema,
  DeviceWithConfigContextSchema,
  FrontPortSchema,
  FrontPortRearPortSchema,
  FrontPortTemplateSchema,
  GenericObjectSchema,
  InterfaceSchema,
  InterfaceTemplateSchema,
  InventoryItemSchema,
  InventoryItemRoleSchema,
  InventoryItemTemplateSchema,
  LocationSchema,
  ManufacturerSchema,
  ModuleSchema,
  ModuleBaySchema,
  ModuleBayNestedModuleSchema,
  ModuleBayTemplateSchema,
  ModuleNestedModuleBaySchema,
  ModuleTypeSchema,
  NestedASNSchema,
  NestedCableSchema,
  NestedClusterSchema,
  NestedDeviceSchema,
  NestedDeviceRoleSchema,
  NestedDeviceTypeSchema,
  NestedIPAddressSchema,
  NestedInterfaceSchema,
  NestedInventoryItemRoleSchema,
  NestedL2VPNSchema,
  NestedL2VPNTerminationSchema,
  NestedLocationSchema,
  NestedManufacturerSchema,
  NestedModuleSchema,
  NestedModuleBaySchema,
  NestedModuleTypeSchema,
  NestedPlatformSchema,
  NestedPowerPanelSchema,
  NestedPowerPortSchema,
  NestedPowerPortTemplateSchema,
  NestedRackSchema,
  NestedRackRoleSchema,
  NestedRearPortTemplateSchema,
  NestedRegionSchema,
  NestedSiteSchema,
  NestedSiteGroupSchema,
  NestedTagSchema,
  NestedTenantSchema,
  NestedUserSchema,
  NestedVLANSchema,
  NestedVRFSchema,
  NestedVirtualChassisSchema,
  NestedVirtualDeviceContextSchema,
  NestedWirelessLANSchema,
  NestedWirelessLinkSchema,
  PlatformSchema,
  PowerFeedSchema,
  PowerOutletSchema,
  PowerOutletTemplateSchema,
  PowerPanelSchema,
  PowerPortSchema,
  PowerPortTemplateSchema,
  RackSchema,
  RackReservationSchema,
  RackRoleSchema,
  RackUnitSchema,
  RearPortSchema,
  RearPortTemplateSchema,
  RegionSchema,
  SiteSchema,
  SiteGroupSchema,
  VirtualChassisSchema,
  VirtualDeviceContextSchema,
  WritableCableSchema,
  WritableConsolePortSchema,
  WritableConsolePortTemplateSchema,
  WritableConsoleServerPortSchema,
  WritableConsoleServerPortTemplateSchema,
  WritableDeviceBaySchema,
  WritableDeviceBayTemplateSchema,
  WritableDeviceTypeSchema,
  WritableDeviceWithConfigContextSchema,
  WritableFrontPortSchema,
  WritableFrontPortTemplateSchema,
  WritableInterfaceSchema,
  WritableInterfaceTemplateSchema,
  WritableInventoryItemSchema,
  WritableInventoryItemTemplateSchema,
  WritableLocationSchema,
  WritableModuleSchema,
  WritableModuleBaySchema,
  WritableModuleBayTemplateSchema,
  WritableModuleTypeSchema,
  WritablePlatformSchema,
  WritablePowerFeedSchema,
  WritablePowerOutletSchema,
  WritablePowerOutletTemplateSchema,
  WritablePowerPanelSchema,
  WritablePowerPortSchema,
  WritablePowerPortTemplateSchema,
  WritableRackSchema,
  WritableRackReservationSchema,
  WritableRearPortSchema,
  WritableRearPortTemplateSchema,
  WritableRegionSchema,
  WritableSiteSchema,
  WritableSiteGroupSchema,
  WritableVirtualChassisSchema,
  WritableVirtualDeviceContextSchema,
} from '../../components/schemas'
import { DcimModel } from './model'

export const dcim = new Elysia()
  .model({
    Cable: CableSchema,
    CableTermination: CableTerminationSchema,
    ComponentNestedModule: ComponentNestedModuleSchema,
    ConsolePort: ConsolePortSchema,
    ConsolePortTemplate: ConsolePortTemplateSchema,
    ConsoleServerPort: ConsoleServerPortSchema,
    ConsoleServerPortTemplate: ConsoleServerPortTemplateSchema,
    Device: DeviceSchema,
    DeviceBay: DeviceBaySchema,
    DeviceBayTemplate: DeviceBayTemplateSchema,
    DeviceNAPALM: DeviceNAPALMSchema,
    DeviceRole: DeviceRoleSchema,
    DeviceType: DeviceTypeSchema,
    DeviceWithConfigContext: DeviceWithConfigContextSchema,
    FrontPort: FrontPortSchema,
    FrontPortRearPort: FrontPortRearPortSchema,
    FrontPortTemplate: FrontPortTemplateSchema,
    GenericObject: GenericObjectSchema,
    Interface: InterfaceSchema,
    InterfaceTemplate: InterfaceTemplateSchema,
    InventoryItem: InventoryItemSchema,
    InventoryItemRole: InventoryItemRoleSchema,
    InventoryItemTemplate: InventoryItemTemplateSchema,
    Location: LocationSchema,
    Manufacturer: ManufacturerSchema,
    Module: ModuleSchema,
    ModuleBay: ModuleBaySchema,
    ModuleBayNestedModule: ModuleBayNestedModuleSchema,
    ModuleBayTemplate: ModuleBayTemplateSchema,
    ModuleNestedModuleBay: ModuleNestedModuleBaySchema,
    ModuleType: ModuleTypeSchema,
    NestedASN: NestedASNSchema,
    NestedCable: NestedCableSchema,
    NestedCluster: NestedClusterSchema,
    NestedDevice: NestedDeviceSchema,
    NestedDeviceRole: NestedDeviceRoleSchema,
    NestedDeviceType: NestedDeviceTypeSchema,
    NestedIPAddress: NestedIPAddressSchema,
    NestedInterface: NestedInterfaceSchema,
    NestedInventoryItemRole: NestedInventoryItemRoleSchema,
    NestedL2VPN: NestedL2VPNSchema,
    NestedL2VPNTermination: NestedL2VPNTerminationSchema,
    NestedLocation: NestedLocationSchema,
    NestedManufacturer: NestedManufacturerSchema,
    NestedModule: NestedModuleSchema,
    NestedModuleBay: NestedModuleBaySchema,
    NestedModuleType: NestedModuleTypeSchema,
    NestedPlatform: NestedPlatformSchema,
    NestedPowerPanel: NestedPowerPanelSchema,
    NestedPowerPort: NestedPowerPortSchema,
    NestedPowerPortTemplate: NestedPowerPortTemplateSchema,
    NestedRack: NestedRackSchema,
    NestedRackRole: NestedRackRoleSchema,
    NestedRearPortTemplate: NestedRearPortTemplateSchema,
    NestedRegion: NestedRegionSchema,
    NestedSite: NestedSiteSchema,
    NestedSiteGroup: NestedSiteGroupSchema,
    NestedTag: NestedTagSchema,
    NestedTenant: NestedTenantSchema,
    NestedUser: NestedUserSchema,
    NestedVLAN: NestedVLANSchema,
    NestedVRF: NestedVRFSchema,
    NestedVirtualChassis: NestedVirtualChassisSchema,
    NestedVirtualDeviceContext: NestedVirtualDeviceContextSchema,
    NestedWirelessLAN: NestedWirelessLANSchema,
    NestedWirelessLink: NestedWirelessLinkSchema,
    Platform: PlatformSchema,
    PowerFeed: PowerFeedSchema,
    PowerOutlet: PowerOutletSchema,
    PowerOutletTemplate: PowerOutletTemplateSchema,
    PowerPanel: PowerPanelSchema,
    PowerPort: PowerPortSchema,
    PowerPortTemplate: PowerPortTemplateSchema,
    Rack: RackSchema,
    RackReservation: RackReservationSchema,
    RackRole: RackRoleSchema,
    RackUnit: RackUnitSchema,
    RearPort: RearPortSchema,
    RearPortTemplate: RearPortTemplateSchema,
    Region: RegionSchema,
    Site: SiteSchema,
    SiteGroup: SiteGroupSchema,
    VirtualChassis: VirtualChassisSchema,
    VirtualDeviceContext: VirtualDeviceContextSchema,
    WritableCable: WritableCableSchema,
    WritableConsolePort: WritableConsolePortSchema,
    WritableConsolePortTemplate: WritableConsolePortTemplateSchema,
    WritableConsoleServerPort: WritableConsoleServerPortSchema,
    WritableConsoleServerPortTemplate: WritableConsoleServerPortTemplateSchema,
    WritableDeviceBay: WritableDeviceBaySchema,
    WritableDeviceBayTemplate: WritableDeviceBayTemplateSchema,
    WritableDeviceType: WritableDeviceTypeSchema,
    WritableDeviceWithConfigContext: WritableDeviceWithConfigContextSchema,
    WritableFrontPort: WritableFrontPortSchema,
    WritableFrontPortTemplate: WritableFrontPortTemplateSchema,
    WritableInterface: WritableInterfaceSchema,
    WritableInterfaceTemplate: WritableInterfaceTemplateSchema,
    WritableInventoryItem: WritableInventoryItemSchema,
    WritableInventoryItemTemplate: WritableInventoryItemTemplateSchema,
    WritableLocation: WritableLocationSchema,
    WritableModule: WritableModuleSchema,
    WritableModuleBay: WritableModuleBaySchema,
    WritableModuleBayTemplate: WritableModuleBayTemplateSchema,
    WritableModuleType: WritableModuleTypeSchema,
    WritablePlatform: WritablePlatformSchema,
    WritablePowerFeed: WritablePowerFeedSchema,
    WritablePowerOutlet: WritablePowerOutletSchema,
    WritablePowerOutletTemplate: WritablePowerOutletTemplateSchema,
    WritablePowerPanel: WritablePowerPanelSchema,
    WritablePowerPort: WritablePowerPortSchema,
    WritablePowerPortTemplate: WritablePowerPortTemplateSchema,
    WritableRack: WritableRackSchema,
    WritableRackReservation: WritableRackReservationSchema,
    WritableRearPort: WritableRearPortSchema,
    WritableRearPortTemplate: WritableRearPortTemplateSchema,
    WritableRegion: WritableRegionSchema,
    WritableSite: WritableSiteSchema,
    WritableSiteGroup: WritableSiteGroupSchema,
    WritableVirtualChassis: WritableVirtualChassisSchema,
    WritableVirtualDeviceContext: WritableVirtualDeviceContextSchema,
  })
  .get('/dcim/cable-terminations', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimCableTerminationsListQuery,
    response: { 200: DcimModel.dcimCableTerminationsListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_cable-terminations_list' },
  })
  .put('/dcim/cable-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CableTermination',
    response: { 200: 'CableTermination' },
    detail: { tags: ['dcim'], operationId: 'dcim_cable-terminations_bulk_update' },
  })
  .post('/dcim/cable-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CableTermination',
    response: { 201: 'CableTermination' },
    detail: { tags: ['dcim'], operationId: 'dcim_cable-terminations_create' },
  })
  .delete('/dcim/cable-terminations', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_cable-terminations_bulk_delete' },
  })
  .patch('/dcim/cable-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CableTermination',
    response: { 200: 'CableTermination' },
    detail: { tags: ['dcim'], operationId: 'dcim_cable-terminations_bulk_partial_update' },
  })
  .get('/dcim/cable-terminations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimCableTerminationsReadParams,
    response: { 200: 'CableTermination' },
    detail: { tags: ['dcim'], operationId: 'dcim_cable-terminations_read' },
  })
  .put('/dcim/cable-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimCableTerminationsUpdateParams,
    body: 'CableTermination',
    response: { 200: 'CableTermination' },
    detail: { tags: ['dcim'], operationId: 'dcim_cable-terminations_update' },
  })
  .delete('/dcim/cable-terminations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimCableTerminationsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_cable-terminations_delete' },
  })
  .patch('/dcim/cable-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimCableTerminationsPartialUpdateParams,
    body: 'CableTermination',
    response: { 200: 'CableTermination' },
    detail: { tags: ['dcim'], operationId: 'dcim_cable-terminations_partial_update' },
  })
  .get('/dcim/cables', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_cables_listQuery,
    response: { 200: DcimModel.dcim_cables_listResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_cables_list' },
  })
  .put('/dcim/cables', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCable',
    response: { 200: 'Cable' },
    detail: { tags: ['dcim'], operationId: 'dcim_cables_bulk_update' },
  })
  .post('/dcim/cables', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCable',
    response: { 201: 'Cable' },
    detail: { tags: ['dcim'], operationId: 'dcim_cables_create' },
  })
  .delete('/dcim/cables', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_cables_bulk_delete' },
  })
  .patch('/dcim/cables', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCable',
    response: { 200: 'Cable' },
    detail: { tags: ['dcim'], operationId: 'dcim_cables_bulk_partial_update' },
  })
  .get('/dcim/cables/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_cables_readParams,
    response: { 200: 'Cable' },
    detail: { tags: ['dcim'], operationId: 'dcim_cables_read' },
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
  .get('/dcim/console-port-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimConsolePortTemplatesListQuery,
    response: { 200: DcimModel.dcimConsolePortTemplatesListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_console-port-templates_list' },
  })
  .put('/dcim/console-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsolePortTemplate',
    response: { 200: 'ConsolePortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-port-templates_bulk_update' },
  })
  .post('/dcim/console-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsolePortTemplate',
    response: { 201: 'ConsolePortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-port-templates_create' },
  })
  .delete('/dcim/console-port-templates', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_console-port-templates_bulk_delete' },
  })
  .patch('/dcim/console-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsolePortTemplate',
    response: { 200: 'ConsolePortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-port-templates_bulk_partial_update' },
  })
  .get('/dcim/console-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsolePortTemplatesReadParams,
    response: { 200: 'ConsolePortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-port-templates_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_console-ports_list' },
  })
  .put('/dcim/console-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsolePort',
    response: { 200: 'ConsolePort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-ports_bulk_update' },
  })
  .post('/dcim/console-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsolePort',
    response: { 201: 'ConsolePort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-ports_create' },
  })
  .delete('/dcim/console-ports', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_console-ports_bulk_delete' },
  })
  .patch('/dcim/console-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsolePort',
    response: { 200: 'ConsolePort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-ports_bulk_partial_update' },
  })
  .get('/dcim/console-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsolePortsReadParams,
    response: { 200: 'ConsolePort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-ports_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-port-templates_list' },
  })
  .put('/dcim/console-server-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsoleServerPortTemplate',
    response: { 200: 'ConsoleServerPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-port-templates_bulk_update' },
  })
  .post('/dcim/console-server-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsoleServerPortTemplate',
    response: { 201: 'ConsoleServerPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-port-templates_create' },
  })
  .delete('/dcim/console-server-port-templates', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-port-templates_bulk_delete' },
  })
  .patch('/dcim/console-server-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsoleServerPortTemplate',
    response: { 200: 'ConsoleServerPortTemplate' },
    detail: {
      tags: ['dcim'],
      operationId: 'dcim_console-server-port-templates_bulk_partial_update',
    },
  })
  .get('/dcim/console-server-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsoleServerPortTemplatesReadParams,
    response: { 200: 'ConsoleServerPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-port-templates_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-ports_list' },
  })
  .put('/dcim/console-server-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsoleServerPort',
    response: { 200: 'ConsoleServerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-ports_bulk_update' },
  })
  .post('/dcim/console-server-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsoleServerPort',
    response: { 201: 'ConsoleServerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-ports_create' },
  })
  .delete('/dcim/console-server-ports', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-ports_bulk_delete' },
  })
  .patch('/dcim/console-server-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConsoleServerPort',
    response: { 200: 'ConsoleServerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-ports_bulk_partial_update' },
  })
  .get('/dcim/console-server-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimConsoleServerPortsReadParams,
    response: { 200: 'ConsoleServerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_console-server-ports_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_device-bay-templates_list' },
  })
  .put('/dcim/device-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceBayTemplate',
    response: { 200: 'DeviceBayTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bay-templates_bulk_update' },
  })
  .post('/dcim/device-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceBayTemplate',
    response: { 201: 'DeviceBayTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bay-templates_create' },
  })
  .delete('/dcim/device-bay-templates', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bay-templates_bulk_delete' },
  })
  .patch('/dcim/device-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceBayTemplate',
    response: { 200: 'DeviceBayTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bay-templates_bulk_partial_update' },
  })
  .get('/dcim/device-bay-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceBayTemplatesReadParams,
    response: { 200: 'DeviceBayTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bay-templates_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_device-bays_list' },
  })
  .put('/dcim/device-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceBay',
    response: { 200: 'DeviceBay' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bays_bulk_update' },
  })
  .post('/dcim/device-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceBay',
    response: { 201: 'DeviceBay' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bays_create' },
  })
  .delete('/dcim/device-bays', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bays_bulk_delete' },
  })
  .patch('/dcim/device-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceBay',
    response: { 200: 'DeviceBay' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bays_bulk_partial_update' },
  })
  .get('/dcim/device-bays/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceBaysReadParams,
    response: { 200: 'DeviceBay' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-bays_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_device-roles_list' },
  })
  .put('/dcim/device-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceRole',
    response: { 200: 'DeviceRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-roles_bulk_update' },
  })
  .post('/dcim/device-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceRole',
    response: { 201: 'DeviceRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-roles_create' },
  })
  .delete('/dcim/device-roles', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_device-roles_bulk_delete' },
  })
  .patch('/dcim/device-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceRole',
    response: { 200: 'DeviceRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-roles_bulk_partial_update' },
  })
  .get('/dcim/device-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceRolesReadParams,
    response: { 200: 'DeviceRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-roles_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_device-types_list' },
  })
  .put('/dcim/device-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceType',
    response: { 200: 'DeviceType' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-types_bulk_update' },
  })
  .post('/dcim/device-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceType',
    response: { 201: 'DeviceType' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-types_create' },
  })
  .delete('/dcim/device-types', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_device-types_bulk_delete' },
  })
  .patch('/dcim/device-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceType',
    response: { 200: 'DeviceType' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-types_bulk_partial_update' },
  })
  .get('/dcim/device-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimDeviceTypesReadParams,
    response: { 200: 'DeviceType' },
    detail: { tags: ['dcim'], operationId: 'dcim_device-types_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_devices_list' },
  })
  .put('/dcim/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceWithConfigContext',
    response: { 200: 'DeviceWithConfigContext' },
    detail: { tags: ['dcim'], operationId: 'dcim_devices_bulk_update' },
  })
  .post('/dcim/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceWithConfigContext',
    response: { 201: 'DeviceWithConfigContext' },
    detail: { tags: ['dcim'], operationId: 'dcim_devices_create' },
  })
  .delete('/dcim/devices', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_devices_bulk_delete' },
  })
  .patch('/dcim/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableDeviceWithConfigContext',
    response: { 200: 'DeviceWithConfigContext' },
    detail: { tags: ['dcim'], operationId: 'dcim_devices_bulk_partial_update' },
  })
  .get('/dcim/devices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_devices_readParams,
    response: { 200: 'DeviceWithConfigContext' },
    detail: { tags: ['dcim'], operationId: 'dcim_devices_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_front-port-templates_list' },
  })
  .put('/dcim/front-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableFrontPortTemplate',
    response: { 200: 'FrontPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-port-templates_bulk_update' },
  })
  .post('/dcim/front-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableFrontPortTemplate',
    response: { 201: 'FrontPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-port-templates_create' },
  })
  .delete('/dcim/front-port-templates', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_front-port-templates_bulk_delete' },
  })
  .patch('/dcim/front-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableFrontPortTemplate',
    response: { 200: 'FrontPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-port-templates_bulk_partial_update' },
  })
  .get('/dcim/front-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimFrontPortTemplatesReadParams,
    response: { 200: 'FrontPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-port-templates_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_front-ports_list' },
  })
  .put('/dcim/front-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableFrontPort',
    response: { 200: 'FrontPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-ports_bulk_update' },
  })
  .post('/dcim/front-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableFrontPort',
    response: { 201: 'FrontPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-ports_create' },
  })
  .delete('/dcim/front-ports', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_front-ports_bulk_delete' },
  })
  .patch('/dcim/front-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableFrontPort',
    response: { 200: 'FrontPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-ports_bulk_partial_update' },
  })
  .get('/dcim/front-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimFrontPortsReadParams,
    response: { 200: 'FrontPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_front-ports_read' },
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
  .get('/dcim/front-ports/:id/paths', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimFrontPortsPathsParams,
    response: { 200: 'FrontPort' },
    detail: {
      tags: ['dcim'],
      description: 'Return all CablePaths which traverse a given pass-through port.',
      operationId: 'dcim_front-ports_paths',
    },
  })
  .get('/dcim/interface-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimInterfaceTemplatesListQuery,
    response: { 200: DcimModel.dcimInterfaceTemplatesListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_interface-templates_list' },
  })
  .put('/dcim/interface-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInterfaceTemplate',
    response: { 200: 'InterfaceTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_interface-templates_bulk_update' },
  })
  .post('/dcim/interface-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInterfaceTemplate',
    response: { 201: 'InterfaceTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_interface-templates_create' },
  })
  .delete('/dcim/interface-templates', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_interface-templates_bulk_delete' },
  })
  .patch('/dcim/interface-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInterfaceTemplate',
    response: { 200: 'InterfaceTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_interface-templates_bulk_partial_update' },
  })
  .get('/dcim/interface-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInterfaceTemplatesReadParams,
    response: { 200: 'InterfaceTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_interface-templates_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_interfaces_list' },
  })
  .put('/dcim/interfaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInterface',
    response: { 200: 'Interface' },
    detail: { tags: ['dcim'], operationId: 'dcim_interfaces_bulk_update' },
  })
  .post('/dcim/interfaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInterface',
    response: { 201: 'Interface' },
    detail: { tags: ['dcim'], operationId: 'dcim_interfaces_create' },
  })
  .delete('/dcim/interfaces', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_interfaces_bulk_delete' },
  })
  .patch('/dcim/interfaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInterface',
    response: { 200: 'Interface' },
    detail: { tags: ['dcim'], operationId: 'dcim_interfaces_bulk_partial_update' },
  })
  .get('/dcim/interfaces/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_interfaces_readParams,
    response: { 200: 'Interface' },
    detail: { tags: ['dcim'], operationId: 'dcim_interfaces_read' },
  })
  .put('/dcim/interfaces/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_interfaces_updateParams,
    body: 'WritableInterface',
    response: { 200: 'Interface' },
    detail: { tags: ['dcim'], operationId: 'dcim_interfaces_update' },
  })
  .delete('/dcim/interfaces/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_interfaces_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_interfaces_delete' },
  })
  .patch('/dcim/interfaces/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_interfaces_partial_updateParams,
    body: 'WritableInterface',
    response: { 200: 'Interface' },
    detail: { tags: ['dcim'], operationId: 'dcim_interfaces_partial_update' },
  })
  .get('/dcim/interfaces/:id/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_interfaces_traceParams,
    response: { 200: 'Interface' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_interfaces_trace',
    },
  })
  .get('/dcim/inventory-item-roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimInventoryItemRolesListQuery,
    response: { 200: DcimModel.dcimInventoryItemRolesListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-roles_list' },
  })
  .put('/dcim/inventory-item-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InventoryItemRole',
    response: { 200: 'InventoryItemRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-roles_bulk_update' },
  })
  .post('/dcim/inventory-item-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InventoryItemRole',
    response: { 201: 'InventoryItemRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-roles_create' },
  })
  .delete('/dcim/inventory-item-roles', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-roles_bulk_delete' },
  })
  .patch('/dcim/inventory-item-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InventoryItemRole',
    response: { 200: 'InventoryItemRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-roles_bulk_partial_update' },
  })
  .get('/dcim/inventory-item-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInventoryItemRolesReadParams,
    response: { 200: 'InventoryItemRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-roles_read' },
  })
  .put('/dcim/inventory-item-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInventoryItemRolesUpdateParams,
    body: 'InventoryItemRole',
    response: { 200: 'InventoryItemRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-roles_update' },
  })
  .delete('/dcim/inventory-item-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInventoryItemRolesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-roles_delete' },
  })
  .patch('/dcim/inventory-item-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInventoryItemRolesPartialUpdateParams,
    body: 'InventoryItemRole',
    response: { 200: 'InventoryItemRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-roles_partial_update' },
  })
  .get('/dcim/inventory-item-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimInventoryItemTemplatesListQuery,
    response: { 200: DcimModel.dcimInventoryItemTemplatesListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-templates_list' },
  })
  .put('/dcim/inventory-item-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInventoryItemTemplate',
    response: { 200: 'InventoryItemTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-templates_bulk_update' },
  })
  .post('/dcim/inventory-item-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInventoryItemTemplate',
    response: { 201: 'InventoryItemTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-templates_create' },
  })
  .delete('/dcim/inventory-item-templates', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-templates_bulk_delete' },
  })
  .patch('/dcim/inventory-item-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInventoryItemTemplate',
    response: { 200: 'InventoryItemTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-templates_bulk_partial_update' },
  })
  .get('/dcim/inventory-item-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInventoryItemTemplatesReadParams,
    response: { 200: 'InventoryItemTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-templates_read' },
  })
  .put('/dcim/inventory-item-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInventoryItemTemplatesUpdateParams,
    body: 'WritableInventoryItemTemplate',
    response: { 200: 'InventoryItemTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-templates_update' },
  })
  .delete('/dcim/inventory-item-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInventoryItemTemplatesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-templates_delete' },
  })
  .patch('/dcim/inventory-item-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInventoryItemTemplatesPartialUpdateParams,
    body: 'WritableInventoryItemTemplate',
    response: { 200: 'InventoryItemTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-item-templates_partial_update' },
  })
  .get('/dcim/inventory-items', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimInventoryItemsListQuery,
    response: { 200: DcimModel.dcimInventoryItemsListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-items_list' },
  })
  .put('/dcim/inventory-items', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInventoryItem',
    response: { 200: 'InventoryItem' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-items_bulk_update' },
  })
  .post('/dcim/inventory-items', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInventoryItem',
    response: { 201: 'InventoryItem' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-items_create' },
  })
  .delete('/dcim/inventory-items', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-items_bulk_delete' },
  })
  .patch('/dcim/inventory-items', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableInventoryItem',
    response: { 200: 'InventoryItem' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-items_bulk_partial_update' },
  })
  .get('/dcim/inventory-items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimInventoryItemsReadParams,
    response: { 200: 'InventoryItem' },
    detail: { tags: ['dcim'], operationId: 'dcim_inventory-items_read' },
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
  .get('/dcim/locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_locations_listQuery,
    response: { 200: DcimModel.dcim_locations_listResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_locations_list' },
  })
  .put('/dcim/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableLocation',
    response: { 200: 'Location' },
    detail: { tags: ['dcim'], operationId: 'dcim_locations_bulk_update' },
  })
  .post('/dcim/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableLocation',
    response: { 201: 'Location' },
    detail: { tags: ['dcim'], operationId: 'dcim_locations_create' },
  })
  .delete('/dcim/locations', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_locations_bulk_delete' },
  })
  .patch('/dcim/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableLocation',
    response: { 200: 'Location' },
    detail: { tags: ['dcim'], operationId: 'dcim_locations_bulk_partial_update' },
  })
  .get('/dcim/locations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_locations_readParams,
    response: { 200: 'Location' },
    detail: { tags: ['dcim'], operationId: 'dcim_locations_read' },
  })
  .put('/dcim/locations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_locations_updateParams,
    body: 'WritableLocation',
    response: { 200: 'Location' },
    detail: { tags: ['dcim'], operationId: 'dcim_locations_update' },
  })
  .delete('/dcim/locations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_locations_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_locations_delete' },
  })
  .patch('/dcim/locations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_locations_partial_updateParams,
    body: 'WritableLocation',
    response: { 200: 'Location' },
    detail: { tags: ['dcim'], operationId: 'dcim_locations_partial_update' },
  })
  .get('/dcim/manufacturers', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_manufacturers_listQuery,
    response: { 200: DcimModel.dcim_manufacturers_listResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_manufacturers_list' },
  })
  .put('/dcim/manufacturers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Manufacturer',
    response: { 200: 'Manufacturer' },
    detail: { tags: ['dcim'], operationId: 'dcim_manufacturers_bulk_update' },
  })
  .post('/dcim/manufacturers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Manufacturer',
    response: { 201: 'Manufacturer' },
    detail: { tags: ['dcim'], operationId: 'dcim_manufacturers_create' },
  })
  .delete('/dcim/manufacturers', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_manufacturers_bulk_delete' },
  })
  .patch('/dcim/manufacturers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Manufacturer',
    response: { 200: 'Manufacturer' },
    detail: { tags: ['dcim'], operationId: 'dcim_manufacturers_bulk_partial_update' },
  })
  .get('/dcim/manufacturers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_manufacturers_readParams,
    response: { 200: 'Manufacturer' },
    detail: { tags: ['dcim'], operationId: 'dcim_manufacturers_read' },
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
  .get('/dcim/module-bay-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimModuleBayTemplatesListQuery,
    response: { 200: DcimModel.dcimModuleBayTemplatesListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bay-templates_list' },
  })
  .put('/dcim/module-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableModuleBayTemplate',
    response: { 200: 'ModuleBayTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bay-templates_bulk_update' },
  })
  .post('/dcim/module-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableModuleBayTemplate',
    response: { 201: 'ModuleBayTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bay-templates_create' },
  })
  .delete('/dcim/module-bay-templates', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bay-templates_bulk_delete' },
  })
  .patch('/dcim/module-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableModuleBayTemplate',
    response: { 200: 'ModuleBayTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bay-templates_bulk_partial_update' },
  })
  .get('/dcim/module-bay-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimModuleBayTemplatesReadParams,
    response: { 200: 'ModuleBayTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bay-templates_read' },
  })
  .put('/dcim/module-bay-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimModuleBayTemplatesUpdateParams,
    body: 'WritableModuleBayTemplate',
    response: { 200: 'ModuleBayTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bay-templates_update' },
  })
  .delete('/dcim/module-bay-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimModuleBayTemplatesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bay-templates_delete' },
  })
  .patch('/dcim/module-bay-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimModuleBayTemplatesPartialUpdateParams,
    body: 'WritableModuleBayTemplate',
    response: { 200: 'ModuleBayTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bay-templates_partial_update' },
  })
  .get('/dcim/module-bays', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimModuleBaysListQuery,
    response: { 200: DcimModel.dcimModuleBaysListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bays_list' },
  })
  .put('/dcim/module-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableModuleBay',
    response: { 200: 'ModuleBay' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bays_bulk_update' },
  })
  .post('/dcim/module-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableModuleBay',
    response: { 201: 'ModuleBay' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bays_create' },
  })
  .delete('/dcim/module-bays', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bays_bulk_delete' },
  })
  .patch('/dcim/module-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableModuleBay',
    response: { 200: 'ModuleBay' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bays_bulk_partial_update' },
  })
  .get('/dcim/module-bays/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimModuleBaysReadParams,
    response: { 200: 'ModuleBay' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bays_read' },
  })
  .put('/dcim/module-bays/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimModuleBaysUpdateParams,
    body: 'WritableModuleBay',
    response: { 200: 'ModuleBay' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bays_update' },
  })
  .delete('/dcim/module-bays/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimModuleBaysDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bays_delete' },
  })
  .patch('/dcim/module-bays/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimModuleBaysPartialUpdateParams,
    body: 'WritableModuleBay',
    response: { 200: 'ModuleBay' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-bays_partial_update' },
  })
  .get('/dcim/module-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimModuleTypesListQuery,
    response: { 200: DcimModel.dcimModuleTypesListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_module-types_list' },
  })
  .put('/dcim/module-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableModuleType',
    response: { 200: 'ModuleType' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-types_bulk_update' },
  })
  .post('/dcim/module-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableModuleType',
    response: { 201: 'ModuleType' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-types_create' },
  })
  .delete('/dcim/module-types', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_module-types_bulk_delete' },
  })
  .patch('/dcim/module-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableModuleType',
    response: { 200: 'ModuleType' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-types_bulk_partial_update' },
  })
  .get('/dcim/module-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimModuleTypesReadParams,
    response: { 200: 'ModuleType' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-types_read' },
  })
  .put('/dcim/module-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimModuleTypesUpdateParams,
    body: 'WritableModuleType',
    response: { 200: 'ModuleType' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-types_update' },
  })
  .delete('/dcim/module-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimModuleTypesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_module-types_delete' },
  })
  .patch('/dcim/module-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimModuleTypesPartialUpdateParams,
    body: 'WritableModuleType',
    response: { 200: 'ModuleType' },
    detail: { tags: ['dcim'], operationId: 'dcim_module-types_partial_update' },
  })
  .get('/dcim/modules', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_modules_listQuery,
    response: { 200: DcimModel.dcim_modules_listResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_modules_list' },
  })
  .put('/dcim/modules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableModule',
    response: { 200: 'Module' },
    detail: { tags: ['dcim'], operationId: 'dcim_modules_bulk_update' },
  })
  .post('/dcim/modules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableModule',
    response: { 201: 'Module' },
    detail: { tags: ['dcim'], operationId: 'dcim_modules_create' },
  })
  .delete('/dcim/modules', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_modules_bulk_delete' },
  })
  .patch('/dcim/modules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableModule',
    response: { 200: 'Module' },
    detail: { tags: ['dcim'], operationId: 'dcim_modules_bulk_partial_update' },
  })
  .get('/dcim/modules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_modules_readParams,
    response: { 200: 'Module' },
    detail: { tags: ['dcim'], operationId: 'dcim_modules_read' },
  })
  .put('/dcim/modules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_modules_updateParams,
    body: 'WritableModule',
    response: { 200: 'Module' },
    detail: { tags: ['dcim'], operationId: 'dcim_modules_update' },
  })
  .delete('/dcim/modules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_modules_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_modules_delete' },
  })
  .patch('/dcim/modules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_modules_partial_updateParams,
    body: 'WritableModule',
    response: { 200: 'Module' },
    detail: { tags: ['dcim'], operationId: 'dcim_modules_partial_update' },
  })
  .get('/dcim/platforms', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_platforms_listQuery,
    response: { 200: DcimModel.dcim_platforms_listResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_platforms_list' },
  })
  .put('/dcim/platforms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePlatform',
    response: { 200: 'Platform' },
    detail: { tags: ['dcim'], operationId: 'dcim_platforms_bulk_update' },
  })
  .post('/dcim/platforms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePlatform',
    response: { 201: 'Platform' },
    detail: { tags: ['dcim'], operationId: 'dcim_platforms_create' },
  })
  .delete('/dcim/platforms', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_platforms_bulk_delete' },
  })
  .patch('/dcim/platforms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePlatform',
    response: { 200: 'Platform' },
    detail: { tags: ['dcim'], operationId: 'dcim_platforms_bulk_partial_update' },
  })
  .get('/dcim/platforms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_platforms_readParams,
    response: { 200: 'Platform' },
    detail: { tags: ['dcim'], operationId: 'dcim_platforms_read' },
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
  .get('/dcim/power-feeds', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimPowerFeedsListQuery,
    response: { 200: DcimModel.dcimPowerFeedsListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_power-feeds_list' },
  })
  .put('/dcim/power-feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerFeed',
    response: { 200: 'PowerFeed' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-feeds_bulk_update' },
  })
  .post('/dcim/power-feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerFeed',
    response: { 201: 'PowerFeed' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-feeds_create' },
  })
  .delete('/dcim/power-feeds', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_power-feeds_bulk_delete' },
  })
  .patch('/dcim/power-feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerFeed',
    response: { 200: 'PowerFeed' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-feeds_bulk_partial_update' },
  })
  .get('/dcim/power-feeds/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerFeedsReadParams,
    response: { 200: 'PowerFeed' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-feeds_read' },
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
  .get('/dcim/power-feeds/:id/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerFeedsTraceParams,
    response: { 200: 'PowerFeed' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_power-feeds_trace',
    },
  })
  .get('/dcim/power-outlet-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimPowerOutletTemplatesListQuery,
    response: { 200: DcimModel.dcimPowerOutletTemplatesListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlet-templates_list' },
  })
  .put('/dcim/power-outlet-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerOutletTemplate',
    response: { 200: 'PowerOutletTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlet-templates_bulk_update' },
  })
  .post('/dcim/power-outlet-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerOutletTemplate',
    response: { 201: 'PowerOutletTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlet-templates_create' },
  })
  .delete('/dcim/power-outlet-templates', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlet-templates_bulk_delete' },
  })
  .patch('/dcim/power-outlet-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerOutletTemplate',
    response: { 200: 'PowerOutletTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlet-templates_bulk_partial_update' },
  })
  .get('/dcim/power-outlet-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerOutletTemplatesReadParams,
    response: { 200: 'PowerOutletTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlet-templates_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlets_list' },
  })
  .put('/dcim/power-outlets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerOutlet',
    response: { 200: 'PowerOutlet' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlets_bulk_update' },
  })
  .post('/dcim/power-outlets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerOutlet',
    response: { 201: 'PowerOutlet' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlets_create' },
  })
  .delete('/dcim/power-outlets', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlets_bulk_delete' },
  })
  .patch('/dcim/power-outlets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerOutlet',
    response: { 200: 'PowerOutlet' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlets_bulk_partial_update' },
  })
  .get('/dcim/power-outlets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerOutletsReadParams,
    response: { 200: 'PowerOutlet' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-outlets_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_power-panels_list' },
  })
  .put('/dcim/power-panels', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerPanel',
    response: { 200: 'PowerPanel' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-panels_bulk_update' },
  })
  .post('/dcim/power-panels', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerPanel',
    response: { 201: 'PowerPanel' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-panels_create' },
  })
  .delete('/dcim/power-panels', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_power-panels_bulk_delete' },
  })
  .patch('/dcim/power-panels', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerPanel',
    response: { 200: 'PowerPanel' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-panels_bulk_partial_update' },
  })
  .get('/dcim/power-panels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPanelsReadParams,
    response: { 200: 'PowerPanel' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-panels_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_power-port-templates_list' },
  })
  .put('/dcim/power-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerPortTemplate',
    response: { 200: 'PowerPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-port-templates_bulk_update' },
  })
  .post('/dcim/power-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerPortTemplate',
    response: { 201: 'PowerPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-port-templates_create' },
  })
  .delete('/dcim/power-port-templates', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_power-port-templates_bulk_delete' },
  })
  .patch('/dcim/power-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerPortTemplate',
    response: { 200: 'PowerPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-port-templates_bulk_partial_update' },
  })
  .get('/dcim/power-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPortTemplatesReadParams,
    response: { 200: 'PowerPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-port-templates_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_power-ports_list' },
  })
  .put('/dcim/power-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerPort',
    response: { 200: 'PowerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-ports_bulk_update' },
  })
  .post('/dcim/power-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerPort',
    response: { 201: 'PowerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-ports_create' },
  })
  .delete('/dcim/power-ports', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_power-ports_bulk_delete' },
  })
  .patch('/dcim/power-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePowerPort',
    response: { 200: 'PowerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-ports_bulk_partial_update' },
  })
  .get('/dcim/power-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimPowerPortsReadParams,
    response: { 200: 'PowerPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_power-ports_read' },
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
  .get('/dcim/rack-reservations', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimRackReservationsListQuery,
    response: { 200: DcimModel.dcimRackReservationsListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-reservations_list' },
  })
  .put('/dcim/rack-reservations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRackReservation',
    response: { 200: 'RackReservation' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-reservations_bulk_update' },
  })
  .post('/dcim/rack-reservations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRackReservation',
    response: { 201: 'RackReservation' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-reservations_create' },
  })
  .delete('/dcim/rack-reservations', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-reservations_bulk_delete' },
  })
  .patch('/dcim/rack-reservations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRackReservation',
    response: { 200: 'RackReservation' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-reservations_bulk_partial_update' },
  })
  .get('/dcim/rack-reservations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackReservationsReadParams,
    response: { 200: 'RackReservation' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-reservations_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_rack-roles_list' },
  })
  .put('/dcim/rack-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RackRole',
    response: { 200: 'RackRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-roles_bulk_update' },
  })
  .post('/dcim/rack-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RackRole',
    response: { 201: 'RackRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-roles_create' },
  })
  .delete('/dcim/rack-roles', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-roles_bulk_delete' },
  })
  .patch('/dcim/rack-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RackRole',
    response: { 200: 'RackRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-roles_bulk_partial_update' },
  })
  .get('/dcim/rack-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRackRolesReadParams,
    response: { 200: 'RackRole' },
    detail: { tags: ['dcim'], operationId: 'dcim_rack-roles_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_racks_list' },
  })
  .put('/dcim/racks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRack',
    response: { 200: 'Rack' },
    detail: { tags: ['dcim'], operationId: 'dcim_racks_bulk_update' },
  })
  .post('/dcim/racks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRack',
    response: { 201: 'Rack' },
    detail: { tags: ['dcim'], operationId: 'dcim_racks_create' },
  })
  .delete('/dcim/racks', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_racks_bulk_delete' },
  })
  .patch('/dcim/racks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRack',
    response: { 200: 'Rack' },
    detail: { tags: ['dcim'], operationId: 'dcim_racks_bulk_partial_update' },
  })
  .get('/dcim/racks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_racks_readParams,
    response: { 200: 'Rack' },
    detail: { tags: ['dcim'], operationId: 'dcim_racks_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_rear-port-templates_list' },
  })
  .put('/dcim/rear-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRearPortTemplate',
    response: { 200: 'RearPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-port-templates_bulk_update' },
  })
  .post('/dcim/rear-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRearPortTemplate',
    response: { 201: 'RearPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-port-templates_create' },
  })
  .delete('/dcim/rear-port-templates', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-port-templates_bulk_delete' },
  })
  .patch('/dcim/rear-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRearPortTemplate',
    response: { 200: 'RearPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-port-templates_bulk_partial_update' },
  })
  .get('/dcim/rear-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRearPortTemplatesReadParams,
    response: { 200: 'RearPortTemplate' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-port-templates_read' },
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
    detail: { tags: ['dcim'], operationId: 'dcim_rear-ports_list' },
  })
  .put('/dcim/rear-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRearPort',
    response: { 200: 'RearPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-ports_bulk_update' },
  })
  .post('/dcim/rear-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRearPort',
    response: { 201: 'RearPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-ports_create' },
  })
  .delete('/dcim/rear-ports', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-ports_bulk_delete' },
  })
  .patch('/dcim/rear-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRearPort',
    response: { 200: 'RearPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-ports_bulk_partial_update' },
  })
  .get('/dcim/rear-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRearPortsReadParams,
    response: { 200: 'RearPort' },
    detail: { tags: ['dcim'], operationId: 'dcim_rear-ports_read' },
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
  .get('/dcim/rear-ports/:id/paths', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimRearPortsPathsParams,
    response: { 200: 'RearPort' },
    detail: {
      tags: ['dcim'],
      description: 'Return all CablePaths which traverse a given pass-through port.',
      operationId: 'dcim_rear-ports_paths',
    },
  })
  .get('/dcim/regions', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_regions_listQuery,
    response: { 200: DcimModel.dcim_regions_listResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_regions_list' },
  })
  .put('/dcim/regions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRegion',
    response: { 200: 'Region' },
    detail: { tags: ['dcim'], operationId: 'dcim_regions_bulk_update' },
  })
  .post('/dcim/regions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRegion',
    response: { 201: 'Region' },
    detail: { tags: ['dcim'], operationId: 'dcim_regions_create' },
  })
  .delete('/dcim/regions', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_regions_bulk_delete' },
  })
  .patch('/dcim/regions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRegion',
    response: { 200: 'Region' },
    detail: { tags: ['dcim'], operationId: 'dcim_regions_bulk_partial_update' },
  })
  .get('/dcim/regions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_regions_readParams,
    response: { 200: 'Region' },
    detail: { tags: ['dcim'], operationId: 'dcim_regions_read' },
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
  .get('/dcim/site-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimSiteGroupsListQuery,
    response: { 200: DcimModel.dcimSiteGroupsListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_site-groups_list' },
  })
  .put('/dcim/site-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableSiteGroup',
    response: { 200: 'SiteGroup' },
    detail: { tags: ['dcim'], operationId: 'dcim_site-groups_bulk_update' },
  })
  .post('/dcim/site-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableSiteGroup',
    response: { 201: 'SiteGroup' },
    detail: { tags: ['dcim'], operationId: 'dcim_site-groups_create' },
  })
  .delete('/dcim/site-groups', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_site-groups_bulk_delete' },
  })
  .patch('/dcim/site-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableSiteGroup',
    response: { 200: 'SiteGroup' },
    detail: { tags: ['dcim'], operationId: 'dcim_site-groups_bulk_partial_update' },
  })
  .get('/dcim/site-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimSiteGroupsReadParams,
    response: { 200: 'SiteGroup' },
    detail: { tags: ['dcim'], operationId: 'dcim_site-groups_read' },
  })
  .put('/dcim/site-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimSiteGroupsUpdateParams,
    body: 'WritableSiteGroup',
    response: { 200: 'SiteGroup' },
    detail: { tags: ['dcim'], operationId: 'dcim_site-groups_update' },
  })
  .delete('/dcim/site-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimSiteGroupsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_site-groups_delete' },
  })
  .patch('/dcim/site-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimSiteGroupsPartialUpdateParams,
    body: 'WritableSiteGroup',
    response: { 200: 'SiteGroup' },
    detail: { tags: ['dcim'], operationId: 'dcim_site-groups_partial_update' },
  })
  .get('/dcim/sites', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcim_sites_listQuery,
    response: { 200: DcimModel.dcim_sites_listResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_sites_list' },
  })
  .put('/dcim/sites', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableSite',
    response: { 200: 'Site' },
    detail: { tags: ['dcim'], operationId: 'dcim_sites_bulk_update' },
  })
  .post('/dcim/sites', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableSite',
    response: { 201: 'Site' },
    detail: { tags: ['dcim'], operationId: 'dcim_sites_create' },
  })
  .delete('/dcim/sites', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_sites_bulk_delete' },
  })
  .patch('/dcim/sites', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableSite',
    response: { 200: 'Site' },
    detail: { tags: ['dcim'], operationId: 'dcim_sites_bulk_partial_update' },
  })
  .get('/dcim/sites/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcim_sites_readParams,
    response: { 200: 'Site' },
    detail: { tags: ['dcim'], operationId: 'dcim_sites_read' },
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
  .get('/dcim/virtual-chassis', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimVirtualChassisListQuery,
    response: { 200: DcimModel.dcimVirtualChassisListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-chassis_list' },
  })
  .put('/dcim/virtual-chassis', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVirtualChassis',
    response: { 200: 'VirtualChassis' },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-chassis_bulk_update' },
  })
  .post('/dcim/virtual-chassis', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVirtualChassis',
    response: { 201: 'VirtualChassis' },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-chassis_create' },
  })
  .delete('/dcim/virtual-chassis', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-chassis_bulk_delete' },
  })
  .patch('/dcim/virtual-chassis', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVirtualChassis',
    response: { 200: 'VirtualChassis' },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-chassis_bulk_partial_update' },
  })
  .get('/dcim/virtual-chassis/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimVirtualChassisReadParams,
    response: { 200: 'VirtualChassis' },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-chassis_read' },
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
  .get('/dcim/virtual-device-contexts', ({ query }) => { throw new Error('Not implemented') }, {
    query: DcimModel.dcimVirtualDeviceContextsListQuery,
    response: { 200: DcimModel.dcimVirtualDeviceContextsListResponse200 },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-device-contexts_list' },
  })
  .put('/dcim/virtual-device-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVirtualDeviceContext',
    response: { 200: 'VirtualDeviceContext' },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-device-contexts_bulk_update' },
  })
  .post('/dcim/virtual-device-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVirtualDeviceContext',
    response: { 201: 'VirtualDeviceContext' },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-device-contexts_create' },
  })
  .delete('/dcim/virtual-device-contexts', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-device-contexts_bulk_delete' },
  })
  .patch('/dcim/virtual-device-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVirtualDeviceContext',
    response: { 200: 'VirtualDeviceContext' },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-device-contexts_bulk_partial_update' },
  })
  .get('/dcim/virtual-device-contexts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimVirtualDeviceContextsReadParams,
    response: { 200: 'VirtualDeviceContext' },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-device-contexts_read' },
  })
  .put('/dcim/virtual-device-contexts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimVirtualDeviceContextsUpdateParams,
    body: 'WritableVirtualDeviceContext',
    response: { 200: 'VirtualDeviceContext' },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-device-contexts_update' },
  })
  .delete('/dcim/virtual-device-contexts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimVirtualDeviceContextsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-device-contexts_delete' },
  })
  .patch('/dcim/virtual-device-contexts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DcimModel.dcimVirtualDeviceContextsPartialUpdateParams,
    body: 'WritableVirtualDeviceContext',
    response: { 200: 'VirtualDeviceContext' },
    detail: { tags: ['dcim'], operationId: 'dcim_virtual-device-contexts_partial_update' },
  })
