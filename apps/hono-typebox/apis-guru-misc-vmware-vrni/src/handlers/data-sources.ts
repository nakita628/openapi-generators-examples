import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AristaSwitchDataSourceSchema,
  AristaSwitchDataSourceRequestSchema,
  BrocadeSwitchDataSourceSchema,
  BrocadeSwitchDataSourceRequestSchema,
  CheckpointFirewallDataSourceSchema,
  CheckpointFirewallDataSourceRequestSchema,
  CiscoSwitchDataSourceSchema,
  CiscoSwitchDataSourceRequestSchema,
  DellSwitchDataSourceSchema,
  DellSwitchDataSourceRequestSchema,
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
  SNMPConfigSchema,
  UCSManagerDataSourceSchema,
  UCSManagerDataSourceRequestSchema,
  VCenterDataSourceSchema,
  VCenterDataSourceRequestSchema,
} from '../components'

export const dataSourcesHandler = new Hono()
  .get('/data-sources/arista-switches', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/arista-switches',
    tbValidator('json', AristaSwitchDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/arista-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/arista-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AristaSwitchDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/arista-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/arista-switches/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/arista-switches/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/arista-switches/:id/snmp-config',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/arista-switches/:id/snmp-config',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SNMPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/brocade-switches', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/brocade-switches',
    tbValidator('json', BrocadeSwitchDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/brocade-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/brocade-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BrocadeSwitchDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/brocade-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/brocade-switches/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/brocade-switches/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/brocade-switches/:id/snmp-config',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/brocade-switches/:id/snmp-config',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SNMPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/checkpoint-firewalls', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/checkpoint-firewalls',
    tbValidator('json', CheckpointFirewallDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/checkpoint-firewalls/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/checkpoint-firewalls/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CheckpointFirewallDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/checkpoint-firewalls/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/checkpoint-firewalls/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/checkpoint-firewalls/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/cisco-switches', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/cisco-switches',
    tbValidator('json', CiscoSwitchDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/cisco-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/cisco-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CiscoSwitchDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/cisco-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/cisco-switches/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/cisco-switches/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/cisco-switches/:id/snmp-config',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/cisco-switches/:id/snmp-config',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SNMPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/dell-switches', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/dell-switches',
    tbValidator('json', DellSwitchDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/dell-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/dell-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', DellSwitchDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/dell-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/dell-switches/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/dell-switches/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/dell-switches/:id/snmp-config',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/dell-switches/:id/snmp-config',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SNMPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/hpov-managers', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/hpov-managers',
    tbValidator('json', HPOneViewManagerDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/hpov-managers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/hpov-managers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', HPOneViewManagerDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/hpov-managers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpov-managers/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpov-managers/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/hpvc-managers', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/hpvc-managers',
    tbValidator('json', HPVCManagerDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/hpvc-managers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/hpvc-managers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', HPVCManagerDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/hpvc-managers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpvc-managers/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpvc-managers/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/juniper-switches', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/juniper-switches',
    tbValidator('json', JuniperSwitchDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/juniper-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/juniper-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', JuniperSwitchDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/juniper-switches/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/juniper-switches/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/juniper-switches/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/juniper-switches/:id/snmp-config',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/juniper-switches/:id/snmp-config',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SNMPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/nsxv-managers', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/nsxv-managers',
    tbValidator('json', NSXVManagerDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/nsxv-managers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/nsxv-managers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', NSXVManagerDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/nsxv-managers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/nsxv-managers/:id/controller-cluster',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/nsxv-managers/:id/controller-cluster',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', NSXControllerDataCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/nsxv-managers/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/nsxv-managers/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/panorama-firewalls', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/panorama-firewalls',
    tbValidator('json', PanFirewallDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/panorama-firewalls/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/panorama-firewalls/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PanFirewallDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/panorama-firewalls/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/panorama-firewalls/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/panorama-firewalls/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/ucs-managers', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/ucs-managers',
    tbValidator('json', UCSManagerDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/ucs-managers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/ucs-managers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UCSManagerDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/ucs-managers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/ucs-managers/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/ucs-managers/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/ucs-managers/:id/snmp-config',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/ucs-managers/:id/snmp-config',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SNMPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/vcenters', (c) => { throw new Error('Not implemented') })
  .post('/data-sources/vcenters', tbValidator('json', VCenterDataSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/data-sources/vcenters/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/vcenters/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', VCenterDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/vcenters/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/vcenters/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/vcenters/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
