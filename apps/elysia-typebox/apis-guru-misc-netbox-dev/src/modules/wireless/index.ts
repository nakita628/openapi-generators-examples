import { Elysia, t } from 'elysia'
import {
  NestedDeviceSchema,
  NestedInterfaceSchema,
  NestedTagSchema,
  NestedTenantSchema,
  NestedVLANSchema,
  NestedWirelessLANGroupSchema,
  WirelessLANSchema,
  WirelessLANGroupSchema,
  WirelessLinkSchema,
  WritableWirelessLANSchema,
  WritableWirelessLANGroupSchema,
  WritableWirelessLinkSchema,
} from '../../components/schemas'
import { WirelessModel } from './model'

export const wireless = new Elysia()
  .model({
    NestedDevice: NestedDeviceSchema,
    NestedInterface: NestedInterfaceSchema,
    NestedTag: NestedTagSchema,
    NestedTenant: NestedTenantSchema,
    NestedVLAN: NestedVLANSchema,
    NestedWirelessLANGroup: NestedWirelessLANGroupSchema,
    WirelessLAN: WirelessLANSchema,
    WirelessLANGroup: WirelessLANGroupSchema,
    WirelessLink: WirelessLinkSchema,
    WritableWirelessLAN: WritableWirelessLANSchema,
    WritableWirelessLANGroup: WritableWirelessLANGroupSchema,
    WritableWirelessLink: WritableWirelessLinkSchema,
  })
  .get('/wireless/wireless-lan-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: WirelessModel.wirelessWirelessLanGroupsListQuery,
    response: { 200: WirelessModel.wirelessWirelessLanGroupsListResponse200 },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lan-groups_list' },
  })
  .put('/wireless/wireless-lan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableWirelessLANGroup',
    response: { 200: 'WirelessLANGroup' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lan-groups_bulk_update' },
  })
  .post('/wireless/wireless-lan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableWirelessLANGroup',
    response: { 201: 'WirelessLANGroup' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lan-groups_create' },
  })
  .delete('/wireless/wireless-lan-groups', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lan-groups_bulk_delete' },
  })
  .patch('/wireless/wireless-lan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableWirelessLANGroup',
    response: { 200: 'WirelessLANGroup' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lan-groups_bulk_partial_update' },
  })
  .get('/wireless/wireless-lan-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.wirelessWirelessLanGroupsReadParams,
    response: { 200: 'WirelessLANGroup' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lan-groups_read' },
  })
  .put('/wireless/wireless-lan-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.wirelessWirelessLanGroupsUpdateParams,
    body: 'WritableWirelessLANGroup',
    response: { 200: 'WirelessLANGroup' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lan-groups_update' },
  })
  .delete('/wireless/wireless-lan-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.wirelessWirelessLanGroupsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lan-groups_delete' },
  })
  .patch('/wireless/wireless-lan-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.wirelessWirelessLanGroupsPartialUpdateParams,
    body: 'WritableWirelessLANGroup',
    response: { 200: 'WirelessLANGroup' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lan-groups_partial_update' },
  })
  .get('/wireless/wireless-lans', ({ query }) => { throw new Error('Not implemented') }, {
    query: WirelessModel.wirelessWirelessLansListQuery,
    response: { 200: WirelessModel.wirelessWirelessLansListResponse200 },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lans_list' },
  })
  .put('/wireless/wireless-lans', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableWirelessLAN',
    response: { 200: 'WirelessLAN' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lans_bulk_update' },
  })
  .post('/wireless/wireless-lans', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableWirelessLAN',
    response: { 201: 'WirelessLAN' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lans_create' },
  })
  .delete('/wireless/wireless-lans', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lans_bulk_delete' },
  })
  .patch('/wireless/wireless-lans', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableWirelessLAN',
    response: { 200: 'WirelessLAN' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lans_bulk_partial_update' },
  })
  .get('/wireless/wireless-lans/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.wirelessWirelessLansReadParams,
    response: { 200: 'WirelessLAN' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lans_read' },
  })
  .put('/wireless/wireless-lans/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.wirelessWirelessLansUpdateParams,
    body: 'WritableWirelessLAN',
    response: { 200: 'WirelessLAN' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lans_update' },
  })
  .delete('/wireless/wireless-lans/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.wirelessWirelessLansDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lans_delete' },
  })
  .patch('/wireless/wireless-lans/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.wirelessWirelessLansPartialUpdateParams,
    body: 'WritableWirelessLAN',
    response: { 200: 'WirelessLAN' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-lans_partial_update' },
  })
  .get('/wireless/wireless-links', ({ query }) => { throw new Error('Not implemented') }, {
    query: WirelessModel.wirelessWirelessLinksListQuery,
    response: { 200: WirelessModel.wirelessWirelessLinksListResponse200 },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-links_list' },
  })
  .put('/wireless/wireless-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableWirelessLink',
    response: { 200: 'WirelessLink' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-links_bulk_update' },
  })
  .post('/wireless/wireless-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableWirelessLink',
    response: { 201: 'WirelessLink' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-links_create' },
  })
  .delete('/wireless/wireless-links', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-links_bulk_delete' },
  })
  .patch('/wireless/wireless-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableWirelessLink',
    response: { 200: 'WirelessLink' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-links_bulk_partial_update' },
  })
  .get('/wireless/wireless-links/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.wirelessWirelessLinksReadParams,
    response: { 200: 'WirelessLink' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-links_read' },
  })
  .put('/wireless/wireless-links/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.wirelessWirelessLinksUpdateParams,
    body: 'WritableWirelessLink',
    response: { 200: 'WirelessLink' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-links_update' },
  })
  .delete('/wireless/wireless-links/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.wirelessWirelessLinksDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-links_delete' },
  })
  .patch('/wireless/wireless-links/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.wirelessWirelessLinksPartialUpdateParams,
    body: 'WritableWirelessLink',
    response: { 200: 'WirelessLink' },
    detail: { tags: ['wireless'], operationId: 'wireless_wireless-links_partial_update' },
  })
