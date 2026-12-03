import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('json', AristaSwitchDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/arista-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/arista-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AristaSwitchDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/arista-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/arista-switches/:id/disable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/arista-switches/:id/enable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/arista-switches/:id/snmp-config',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/arista-switches/:id/snmp-config',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SNMPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/brocade-switches', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/brocade-switches',
    sValidator('json', BrocadeSwitchDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/brocade-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/brocade-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BrocadeSwitchDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/brocade-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/brocade-switches/:id/disable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/brocade-switches/:id/enable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/brocade-switches/:id/snmp-config',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/brocade-switches/:id/snmp-config',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SNMPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/checkpoint-firewalls', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/checkpoint-firewalls',
    sValidator('json', CheckpointFirewallDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/checkpoint-firewalls/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/checkpoint-firewalls/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', CheckpointFirewallDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/checkpoint-firewalls/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/checkpoint-firewalls/:id/disable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/checkpoint-firewalls/:id/enable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/cisco-switches', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/cisco-switches',
    sValidator('json', CiscoSwitchDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/cisco-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/cisco-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', CiscoSwitchDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/cisco-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/cisco-switches/:id/disable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/cisco-switches/:id/enable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/cisco-switches/:id/snmp-config',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/cisco-switches/:id/snmp-config',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SNMPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/dell-switches', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/dell-switches',
    sValidator('json', DellSwitchDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/dell-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/dell-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', DellSwitchDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/dell-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/dell-switches/:id/disable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/dell-switches/:id/enable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/dell-switches/:id/snmp-config',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/dell-switches/:id/snmp-config',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SNMPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/hpov-managers', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/hpov-managers',
    sValidator('json', HPOneViewManagerDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/hpov-managers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/hpov-managers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', HPOneViewManagerDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/hpov-managers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpov-managers/:id/disable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpov-managers/:id/enable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/hpvc-managers', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/hpvc-managers',
    sValidator('json', HPVCManagerDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/hpvc-managers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/hpvc-managers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', HPVCManagerDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/hpvc-managers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpvc-managers/:id/disable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpvc-managers/:id/enable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/juniper-switches', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/juniper-switches',
    sValidator('json', JuniperSwitchDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/juniper-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/juniper-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', JuniperSwitchDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/juniper-switches/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/juniper-switches/:id/disable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/juniper-switches/:id/enable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/juniper-switches/:id/snmp-config',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/juniper-switches/:id/snmp-config',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SNMPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/nsxv-managers', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/nsxv-managers',
    sValidator('json', NSXVManagerDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/nsxv-managers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/nsxv-managers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', NSXVManagerDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/nsxv-managers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/nsxv-managers/:id/controller-cluster',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/nsxv-managers/:id/controller-cluster',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', NSXControllerDataCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/nsxv-managers/:id/disable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/nsxv-managers/:id/enable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/panorama-firewalls', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/panorama-firewalls',
    sValidator('json', PanFirewallDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/panorama-firewalls/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/panorama-firewalls/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PanFirewallDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/panorama-firewalls/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/panorama-firewalls/:id/disable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/panorama-firewalls/:id/enable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/ucs-managers', (c) => { throw new Error('Not implemented') })
  .post(
    '/data-sources/ucs-managers',
    sValidator('json', UCSManagerDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/ucs-managers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/ucs-managers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UCSManagerDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/ucs-managers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/ucs-managers/:id/disable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/ucs-managers/:id/enable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/ucs-managers/:id/snmp-config',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/ucs-managers/:id/snmp-config',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SNMPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/data-sources/vcenters', (c) => { throw new Error('Not implemented') })
  .post('/data-sources/vcenters', sValidator('json', VCenterDataSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/data-sources/vcenters/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/data-sources/vcenters/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', VCenterDataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/vcenters/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/vcenters/:id/disable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/vcenters/:id/enable',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
