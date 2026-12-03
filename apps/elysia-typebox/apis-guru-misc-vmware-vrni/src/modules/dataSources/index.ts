import { Elysia, t } from 'elysia'
import {
  ApiErrorSchema,
  AristaSwitchDataSourceSchema,
  AristaSwitchDataSourceRequestSchema,
  BaseDataSourceSchema,
  BaseDataSourceRequestSchema,
  BrocadeSwitchDataSourceSchema,
  BrocadeSwitchDataSourceRequestSchema,
  CheckpointFirewallDataSourceSchema,
  CheckpointFirewallDataSourceRequestSchema,
  CiscoSwitchDataSourceSchema,
  CiscoSwitchDataSourceRequestSchema,
  CiscoSwitchTypeSchema,
  DataSourceEntityIdSchema,
  DataSourceListResponseSchema,
  DataSourceTypeSchema,
  DellSwitchDataSourceSchema,
  DellSwitchDataSourceRequestSchema,
  DellSwitchTypeSchema,
  ErrorDetailSchema,
  HPOneViewManagerDataSourceSchema,
  HPOneViewManagerDataSourceRequestSchema,
  HPVCManagerDataSourceSchema,
  HPVCManagerDataSourceRequestSchema,
  JuniperSwitchDataSourceSchema,
  JuniperSwitchDataSourceRequestSchema,
  NSXControllerDataCollectionSchema,
  NSXVManagerDataSourceSchema,
  NSXVManagerDataSourceRequestSchema,
  PanFirewallDataSourceSchema,
  PanFirewallDataSourceRequestSchema,
  PasswordCredentialsSchema,
  SNMP2cConfigSchema,
  SNMP3ConfigSchema,
  SNMPConfigSchema,
  SwitchDataSourceSchema,
  SwitchDataSourceRequestSchema,
  UCSManagerDataSourceSchema,
  UCSManagerDataSourceRequestSchema,
  VCenterDataSourceSchema,
  VCenterDataSourceRequestSchema,
} from '../../components/schemas'
import { DataSourcesModel } from './model'

export const dataSources = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    AristaSwitchDataSource: AristaSwitchDataSourceSchema,
    AristaSwitchDataSourceRequest: AristaSwitchDataSourceRequestSchema,
    BaseDataSource: BaseDataSourceSchema,
    BaseDataSourceRequest: BaseDataSourceRequestSchema,
    BrocadeSwitchDataSource: BrocadeSwitchDataSourceSchema,
    BrocadeSwitchDataSourceRequest: BrocadeSwitchDataSourceRequestSchema,
    CheckpointFirewallDataSource: CheckpointFirewallDataSourceSchema,
    CheckpointFirewallDataSourceRequest: CheckpointFirewallDataSourceRequestSchema,
    CiscoSwitchDataSource: CiscoSwitchDataSourceSchema,
    CiscoSwitchDataSourceRequest: CiscoSwitchDataSourceRequestSchema,
    CiscoSwitchType: CiscoSwitchTypeSchema,
    DataSourceEntityId: DataSourceEntityIdSchema,
    DataSourceListResponse: DataSourceListResponseSchema,
    DataSourceType: DataSourceTypeSchema,
    DellSwitchDataSource: DellSwitchDataSourceSchema,
    DellSwitchDataSourceRequest: DellSwitchDataSourceRequestSchema,
    DellSwitchType: DellSwitchTypeSchema,
    ErrorDetail: ErrorDetailSchema,
    HPOneViewManagerDataSource: HPOneViewManagerDataSourceSchema,
    HPOneViewManagerDataSourceRequest: HPOneViewManagerDataSourceRequestSchema,
    HPVCManagerDataSource: HPVCManagerDataSourceSchema,
    HPVCManagerDataSourceRequest: HPVCManagerDataSourceRequestSchema,
    JuniperSwitchDataSource: JuniperSwitchDataSourceSchema,
    JuniperSwitchDataSourceRequest: JuniperSwitchDataSourceRequestSchema,
    NSXControllerDataCollection: NSXControllerDataCollectionSchema,
    NSXVManagerDataSource: NSXVManagerDataSourceSchema,
    NSXVManagerDataSourceRequest: NSXVManagerDataSourceRequestSchema,
    PanFirewallDataSource: PanFirewallDataSourceSchema,
    PanFirewallDataSourceRequest: PanFirewallDataSourceRequestSchema,
    PasswordCredentials: PasswordCredentialsSchema,
    SNMP2cConfig: SNMP2cConfigSchema,
    SNMP3Config: SNMP3ConfigSchema,
    SNMPConfig: SNMPConfigSchema,
    SwitchDataSource: SwitchDataSourceSchema,
    SwitchDataSourceRequest: SwitchDataSourceRequestSchema,
    UCSManagerDataSource: UCSManagerDataSourceSchema,
    UCSManagerDataSourceRequest: UCSManagerDataSourceRequestSchema,
    VCenterDataSource: VCenterDataSourceSchema,
    VCenterDataSourceRequest: VCenterDataSourceRequestSchema,
  })
  .get('/data-sources/arista-switches', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataSourceListResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'List arista switch data sources',
      description: 'List arista switch data sources',
      operationId: 'listAristaSwitches',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/arista-switches', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AristaSwitchDataSourceRequest',
    response: {
      201: 'AristaSwitchDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Create an arista switch data source',
      description: 'Add arista switch data source',
      operationId: 'addAristaSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/arista-switches/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getAristaSwitchParams,
    response: {
      200: 'AristaSwitchDataSource',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show arista switch data source details',
      description: 'Show arista switch data source details',
      operationId: 'getAristaSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/arista-switches/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateAristaSwitchParams,
    body: 'AristaSwitchDataSource',
    response: {
      200: 'AristaSwitchDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update an arista switch data source',
      description: 'Update an switch data source',
      operationId: 'updateAristaSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/data-sources/arista-switches/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.deleteAristaSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Delete an arista switch data source',
      description: 'Delete an arista switch data source',
      operationId: 'deleteAristaSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/arista-switches/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.disableAristaSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Disable an arista switch data source',
      description: 'Disable an arista switch data source',
      operationId: 'disableAristaSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/arista-switches/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.enableAristaSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Enable an arista switch data source',
      description: 'Enable an arista switch data source',
      operationId: 'enableAristaSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/arista-switches/:id/snmp-config', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getAristaSwitchSnmpConfigParams,
    response: { 200: 'SNMPConfig', 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show snmp config for arista switch data source',
      description: 'Show snmp config for arista switch data source',
      operationId: 'getAristaSwitchSnmpConfig',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/arista-switches/:id/snmp-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateAristaSwitchSnmpConfigParams,
    body: 'SNMPConfig',
    response: {
      200: 'SNMPConfig',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update snmp config for arista switch data source',
      description: 'Update snmp config for arista switch data source',
      operationId: 'updateAristaSwitchSnmpConfig',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/brocade-switches', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataSourceListResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'List brocade switch data sources',
      description: 'List brocade switch data sources',
      operationId: 'listBrocadeSwitches',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/brocade-switches', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BrocadeSwitchDataSourceRequest',
    response: {
      201: 'BrocadeSwitchDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Create a brocade switch data source',
      description: 'Add brocade switch as a data source',
      operationId: 'addBrocadeSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/brocade-switches/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getBrocadeSwitchParams,
    response: {
      200: 'BrocadeSwitchDataSource',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show brocade switch data source details',
      description: 'Show brocade switch data source details',
      operationId: 'getBrocadeSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/brocade-switches/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateBrocadeSwitchParams,
    body: 'BrocadeSwitchDataSource',
    response: {
      200: 'BrocadeSwitchDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update a brocade switch data source',
      description:
        'Update a brocade switch data source. Only credentials, nickname and notes can be updated.',
      operationId: 'updateBrocadeSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/data-sources/brocade-switches/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.deleteBrocadeSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Delete a brocade switch data source',
      description: 'Delete a brocade switch data source',
      operationId: 'deleteBrocadeSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/brocade-switches/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.disableBrocadeSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Disable a brocade switch data source',
      operationId: 'disableBrocadeSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/brocade-switches/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.enableBrocadeSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Enable a brocade switch data source',
      operationId: 'enableBrocadeSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/brocade-switches/:id/snmp-config', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getBrocadeSwitchSnmpConfigParams,
    response: { 200: 'SNMPConfig', 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show snmp config for brocade switch data source',
      description: 'Show snmp config for brocade switch data source',
      operationId: 'getBrocadeSwitchSnmpConfig',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/brocade-switches/:id/snmp-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateBrocadeSwitchSnmpConfigParams,
    body: 'SNMPConfig',
    response: {
      200: 'SNMPConfig',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update snmp config for brocade switch data source',
      description: 'Update snmp config for brocade switch data source',
      operationId: 'updateBrocadeSwitchSnmpConfig',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/checkpoint-firewalls', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataSourceListResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'List checkpoint firewall data sources',
      description: 'List checkpoint firewall data sources',
      operationId: 'listCheckpointFirewalls',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/checkpoint-firewalls', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckpointFirewallDataSourceRequest',
    response: {
      201: 'CheckpointFirewallDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Create a checkpoint firewall',
      description: 'Add checkpoint firewall as data source',
      operationId: 'addCheckpointFirewall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/checkpoint-firewalls/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getCheckpointFirewallParams,
    response: {
      200: 'CheckpointFirewallDataSource',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show checkpoint firewall data source details',
      description: 'Show checkpoint firewall data source details',
      operationId: 'getCheckpointFirewall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/checkpoint-firewalls/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateCheckpointFirewallParams,
    body: 'CheckpointFirewallDataSource',
    response: {
      200: 'CheckpointFirewallDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update a checkpoint firewall data source',
      description: 'Update a checkpoint firewall data source',
      operationId: 'updateCheckpointFirewall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/data-sources/checkpoint-firewalls/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.deleteCheckpointFirewallParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Delete a checkpoint firewall data source',
      description: 'Delete a checkpoint firewall data source',
      operationId: 'deleteCheckpointFirewall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/checkpoint-firewalls/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.disableCheckpointFirewallParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Disable a checkpoint firewall data source',
      description: 'Disable a checkpoint firewall data source',
      operationId: 'disableCheckpointFirewall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/checkpoint-firewalls/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.enableCheckpointFirewallParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Enable a checkpoint firewall data source',
      description: 'Enable a checkpoint firewall data source',
      operationId: 'enableCheckpointFirewall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/cisco-switches', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataSourceListResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'List cisco switch data sources',
      description: 'List cisco switch data sources',
      operationId: 'listCiscoSwitches',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/cisco-switches', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CiscoSwitchDataSourceRequest',
    response: {
      201: 'CiscoSwitchDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Create a cisco switch data source',
      description:
        'Add cisco switch as data source. User must provide one of ip or fqdn field in the request body.\nAppropriate proxy id is retrieved from infra/nodes URL to select the proxy node.',
      operationId: 'addCiscoSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/cisco-switches/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getCiscoSwitchParams,
    response: {
      200: 'CiscoSwitchDataSource',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show cisco switch data source details',
      description: 'Show cisco switch data source details',
      operationId: 'getCiscoSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/cisco-switches/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateCiscoSwitchParams,
    body: 'CiscoSwitchDataSource',
    response: {
      200: 'CiscoSwitchDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update a cisco switch data source',
      description:
        'Update a cisco switch data source. Only credentials, nickname and notes can be updated.',
      operationId: 'updateCiscoSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/data-sources/cisco-switches/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.deleteCiscoSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Delete a cisco switch data source',
      description: 'Delete a cisco switch data source',
      operationId: 'deleteCiscoSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/cisco-switches/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.disableCiscoSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Disable a cisco switch data source',
      description: 'Disable a cisco switch data source',
      operationId: 'disableCiscoSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/cisco-switches/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.enableCiscoSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Enable a cisco switch data source',
      description: 'Enable a cisco switch data source',
      operationId: 'enableCiscoSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/cisco-switches/:id/snmp-config', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getCiscoSwitchSnmpConfigParams,
    response: { 200: 'SNMPConfig', 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show snmp config for cisco switch data source',
      description: 'Show snmp config for cisco switch data source',
      operationId: 'getCiscoSwitchSnmpConfig',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/cisco-switches/:id/snmp-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateCiscoSwitchSnmpConfigParams,
    body: 'SNMPConfig',
    response: {
      200: 'SNMPConfig',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update snmp config for cisco switch data source',
      description: 'Update snmp config for cisco switch data source',
      operationId: 'updateCiscoSwitchSnmpConfig',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/dell-switches', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataSourceListResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'List dell switch data sources',
      description: 'List dell switch data sources',
      operationId: 'listDellSwitches',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/dell-switches', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DellSwitchDataSourceRequest',
    response: {
      201: 'DellSwitchDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Create a dell switch data source',
      description: 'Add a dell switch as data source',
      operationId: 'addDellSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/dell-switches/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getDellSwitchParams,
    response: {
      200: 'DellSwitchDataSource',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show dell switch data source details',
      description: 'Get a dell switch data source details',
      operationId: 'getDellSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/dell-switches/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateDellSwitchParams,
    body: 'DellSwitchDataSource',
    response: {
      200: 'DellSwitchDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update a dell switch data source',
      description:
        'Update a dell switch data source. Only credentials, nickname and notes can be updated',
      operationId: 'updateDellSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/data-sources/dell-switches/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.deleteDellSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Delete a dell switch data source',
      description: 'Delete a data source',
      operationId: 'deleteDellSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/dell-switches/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.disableDellSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Disable a dell switch data source',
      description: 'Disable a dell switch data source',
      operationId: 'disableDellSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/dell-switches/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.enableDellSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Enable a dell switch data source',
      description: 'Enable a dell switch data source',
      operationId: 'enableDellSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/dell-switches/:id/snmp-config', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getDellSwitchSnmpConfigParams,
    response: { 200: 'SNMPConfig', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show snmp config for dell switch data source',
      description: 'Show snmp config for dell switch data source',
      operationId: 'getDellSwitchSnmpConfig',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/dell-switches/:id/snmp-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateDellSwitchSnmpConfigParams,
    body: 'SNMPConfig',
    response: {
      200: 'SNMPConfig',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update snmp config for dell switch data source',
      description: 'Update snmp config for dell switch data source',
      operationId: 'updateDellSwitchSnmpConfig',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/hpov-managers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataSourceListResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'List hp oneview manager data sources',
      description: 'List hp oneview manager data sources',
      operationId: 'listHpovManagers',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/hpov-managers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'HPOneViewManagerDataSourceRequest',
    response: {
      201: 'HPOneViewManagerDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Create a hp oneview manager data source',
      description: 'Add a hp oneview manager data source',
      operationId: 'addHpovManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/hpov-managers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getHpovManagerParams,
    response: {
      200: 'HPOneViewManagerDataSource',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show hp oneview data source details',
      description: 'Show hp oneview data source details',
      operationId: 'getHpovManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/hpov-managers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateHpovManagerParams,
    body: 'HPOneViewManagerDataSource',
    response: {
      200: 'HPOneViewManagerDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update a hp oneview data source',
      description: 'Update a hp oneview data source',
      operationId: 'updateHpovManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/data-sources/hpov-managers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.deleteHpovManagerParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Delete a hp oneview data source',
      description: 'Delete a hp oneview data source',
      operationId: 'deleteHpovManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/hpov-managers/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.disableHpovManagerParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Disable a hp oneview data source',
      description: 'Disable a hp oneview data source',
      operationId: 'disableHpovManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/hpov-managers/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.enableHpovManagerParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Enable a hp oneview data source',
      description: 'Enable a hp oneview data source',
      operationId: 'enableHpovManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/hpvc-managers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataSourceListResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'List hpvc manager data sources',
      description: 'List hpvc manager data sources',
      operationId: 'listHpvcManagers',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/hpvc-managers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'HPVCManagerDataSourceRequest',
    response: {
      201: 'HPVCManagerDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Create a hpvc manager data source',
      description: 'Add hpvc manager data source',
      operationId: 'addHpvcManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/hpvc-managers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getHpvcManagerParams,
    response: {
      200: 'HPVCManagerDataSource',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show hpvc data source details',
      description: 'Show hpvc data source details',
      operationId: 'getHpvcManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/hpvc-managers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateHpvcManagerParams,
    body: 'HPVCManagerDataSource',
    response: {
      200: 'HPVCManagerDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update a hpvc manager data source',
      description: 'Update a hpvc manager data source',
      operationId: 'updateHpvcManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/data-sources/hpvc-managers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.deleteHpvcManagerParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Delete a hpvc manager data source',
      description: 'Delete a hpvc manager data source',
      operationId: 'deleteHpvcManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/hpvc-managers/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.disableHpvcManagerParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Disable a hpvc manager data source',
      description: 'Disable a hpvc manager data source',
      operationId: 'disableHpvcManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/hpvc-managers/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.enableHpvcManagerParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Enable a hpvc manager data source',
      description: 'Enable a hpvc manager data source',
      operationId: 'enableHpvcManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/juniper-switches', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataSourceListResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'List juniper switch data sources',
      description: 'List juniper switch data sources',
      operationId: 'listJuniperSwitches',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/juniper-switches', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JuniperSwitchDataSourceRequest',
    response: {
      201: 'JuniperSwitchDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Add a juniper switch as data source',
      description: 'Add switch Datasource',
      operationId: 'addJuniperSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/juniper-switches/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getJuniperSwitchParams,
    response: {
      200: 'JuniperSwitchDataSource',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show juniper switch data source details',
      description: 'Show juniper switch data source details',
      operationId: 'getJuniperSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/juniper-switches/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateJuniperSwitchParams,
    body: 'JuniperSwitchDataSource',
    response: {
      200: 'JuniperSwitchDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update a juniper switch data source',
      description: 'Update a juniper switch data source',
      operationId: 'updateJuniperSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/data-sources/juniper-switches/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.deleteJuniperSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Delete a juniper switch data source',
      description: 'Delete a juniper switch data source',
      operationId: 'deleteJuniperSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/juniper-switches/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.disableJuniperSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Disable a juniper switch data source',
      description: 'Disable a juniper switch data source',
      operationId: 'disableJuniperSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/juniper-switches/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.enableJuniperSwitchParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Enable a juniper switch data source',
      description: 'Enable a juniper switch data source',
      operationId: 'enableJuniperSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/juniper-switches/:id/snmp-config', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getJuniperSwitchSnmpConfigParams,
    response: { 200: 'SNMPConfig', 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show snmp config for juniper switch data source',
      description: 'Show snmp config for juniper switch data source',
      operationId: 'getJuniperSwitchSnmpConfig',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/juniper-switches/:id/snmp-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateJuniperSwitchSnmpConfigParams,
    body: 'SNMPConfig',
    response: {
      200: 'SNMPConfig',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update snmp config for a juniper switch data source',
      description: 'Update snmp config for a juniper switch data source',
      operationId: 'updateJuniperSwitchSnmpConfig',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/nsxv-managers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataSourceListResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'List nsx-v manager data sources',
      description: 'List nsx-v manager data sources',
      operationId: 'listNsxvManagers',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/nsxv-managers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NSXVManagerDataSourceRequest',
    response: {
      201: 'NSXVManagerDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Create a nsx-v manager data source',
      description: 'Add a nsx-v manager data source',
      operationId: 'addNsxvManagerDatasource',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/nsxv-managers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getNsxvManagerParams,
    response: {
      200: 'NSXVManagerDataSource',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show nsx-v manager data source details',
      description: 'Show nsx-v manager data source details',
      operationId: 'getNsxvManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/nsxv-managers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateNsxvManagerParams,
    body: 'NSXVManagerDataSource',
    response: {
      200: 'NSXVManagerDataSource',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update a nsx-v manager data source',
      description: 'Update a nsx-v manager data source',
      operationId: 'updateNsxvManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/data-sources/nsxv-managers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.deleteNsxvManagerParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Delete a nsx-v manager data source',
      description: 'Delete a nsx-v manager data source',
      operationId: 'deleteNsxvManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/nsxv-managers/:id/controller-cluster', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getNsxvControllerClusterParams,
    response: {
      200: 'NSXControllerDataCollection',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show nsx controller-cluster details',
      description: 'Show nsx controller-cluster details',
      operationId: 'getNsxvControllerCluster',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/nsxv-managers/:id/controller-cluster', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateNsxvControllerClusterParams,
    body: 'NSXControllerDataCollection',
    response: {
      200: 'NSXControllerDataCollection',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update nsx controller-cluster details',
      description: 'Update nsx controller-cluster details',
      operationId: 'updateNsxvControllerCluster',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/nsxv-managers/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.disableNsxvManagerParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Disable a nsx-v manager data source',
      description: 'Disable a nsx-v manager data source',
      operationId: 'disableNsxvManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/nsxv-managers/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.enableNsxvManagerParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Enable a nsx-v manager data source',
      description: 'Enable a nsx-v manager data source',
      operationId: 'enableNsxvManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/panorama-firewalls', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataSourceListResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'List panorama firewall data sources',
      description: 'List panorama firewall data sources',
      operationId: 'listPanoramaFirewalls',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/panorama-firewalls', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PanFirewallDataSourceRequest',
    response: {
      201: 'PanFirewallDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Create panorama firewall data source',
      description: 'Add panorama firewall as data source',
      operationId: 'addPanoramaFirewall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/panorama-firewalls/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getPanoramaFirewallParams,
    response: {
      200: 'PanFirewallDataSource',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show panorama firewall data source details',
      description: 'Show panorama firewall data source details',
      operationId: 'getPanoramaFirewall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/panorama-firewalls/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updatePanoramaFirewallParams,
    body: 'PanFirewallDataSource',
    response: {
      200: 'PanFirewallDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update a panorama firewall data source',
      description: 'Update a panorama firewall data source',
      operationId: 'updatePanoramaFirewall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/data-sources/panorama-firewalls/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.deletePanoramaFirewallParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Delete a panorama firewall data source',
      description: 'Delete a panorama firewall data source',
      operationId: 'deletePanoramaFirewall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/panorama-firewalls/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.disablePanoramaFirewallParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Disable a panorama firewall data source',
      description: 'Disable a panorama firewall data source',
      operationId: 'disablePanoramaFirewall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/panorama-firewalls/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.enablePanoramaFirewallParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Enable a panorama firewall data source',
      description: 'Enable a panorama firewall data source',
      operationId: 'enablePanoramaFirewall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/ucs-managers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataSourceListResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'List ucs manager data sources',
      description: 'List ucs manager data sources',
      operationId: 'listUcsManagers',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/ucs-managers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UCSManagerDataSourceRequest',
    response: {
      201: 'UCSManagerDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Create an ucs manager data source',
      description: 'Add an ucs manager as data source',
      operationId: 'addUcsManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/ucs-managers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getUcsManagerParams,
    response: {
      200: 'UCSManagerDataSource',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show ucs manager data source details',
      description: 'Show ucs manager data source details',
      operationId: 'getUcsManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/ucs-managers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateUcsManagerParams,
    body: 'UCSManagerDataSource',
    response: {
      200: 'UCSManagerDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update an ucs manager data source',
      description: 'Update an ucs manager data source',
      operationId: 'updateUcsManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/data-sources/ucs-managers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.deleteUcsManagerParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Delete an ucs manager data source',
      description: 'Delete an ucs manager data source',
      operationId: 'deleteUcsManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/ucs-managers/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.disableUcsManagerParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Disable an ucs manager data source',
      description: 'Disable an ucs manager data source',
      operationId: 'disableUcsManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/ucs-managers/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.enableUcsManagerParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Enable an ucs manager data source',
      description: 'Enable an ucs manager data source',
      operationId: 'enableUcsManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/ucs-managers/:id/snmp-config', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getUcsSnmpConfigParams,
    response: { 200: 'SNMPConfig', 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show snmp config for ucs fabric interconnects',
      description: 'Show snmp config for ucs fabric interconnects',
      operationId: 'getUcsSnmpConfig',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/ucs-managers/:id/snmp-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateUcsSnmpConfigParams,
    body: 'SNMPConfig',
    response: {
      200: 'SNMPConfig',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update snmp config for ucs fabric interconnects',
      description: 'Update snmp config for ucs fabric interconnects',
      operationId: 'updateUcsSnmpConfig',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/vcenters', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataSourceListResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'List vCenter data sources',
      description: 'List vCenter data sources',
      operationId: 'listVcenters',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/vcenters', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VCenterDataSourceRequest',
    response: {
      201: 'VCenterDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Create a vCenter data source',
      description:
        'Add a vcenter data source. User must provide one of ip or fqdn field in the request body.\nAppropriate proxy id is retrieved from infra/nodes URL to select the proxy node.',
      operationId: 'addVcenterDatasource',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/data-sources/vcenters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.getVcenterParams,
    response: {
      200: 'VCenterDataSource',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Show vCenter data source details',
      description: 'Show vCenter data source details',
      operationId: 'getVcenter',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/data-sources/vcenters/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.updateVcenterParams,
    body: 'VCenterDataSource',
    response: {
      200: 'VCenterDataSource',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data Sources'],
      summary: 'Update a vCenter data source.',
      description:
        'Update a vcenter data source. Only nickname, notes and credentials can be updated.',
      operationId: 'updateVcenter',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/data-sources/vcenters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.deleteVcenterParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Delete a vCenter data source',
      description: 'Delete a data source',
      operationId: 'deleteVcenter',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/vcenters/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.disableVcenterParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Disable a vCenter data source',
      description: 'Disable a vCenter data source',
      operationId: 'disableVcenter',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/data-sources/vcenters/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataSourcesModel.enableVcenterParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Data Sources'],
      summary: 'Enable a vCenter data source',
      description: 'Enable a vCenter data source',
      operationId: 'enableVcenter',
      security: [{ ApiKeyAuth: [] }],
    },
  })
