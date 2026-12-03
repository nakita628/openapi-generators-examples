import { Hono } from 'hono'
import {
  getIpamAggregatesIndexHandler,
  postIpamAggregatesIndexHandler,
  getIpamAggregatesIdIndexHandler,
  putIpamAggregatesIdIndexHandler,
  deleteIpamAggregatesIdIndexHandler,
  patchIpamAggregatesIdIndexHandler,
  getIpamIpAddressesIndexHandler,
  postIpamIpAddressesIndexHandler,
  getIpamIpAddressesIdIndexHandler,
  putIpamIpAddressesIdIndexHandler,
  deleteIpamIpAddressesIdIndexHandler,
  patchIpamIpAddressesIdIndexHandler,
  getIpamPrefixesIndexHandler,
  postIpamPrefixesIndexHandler,
  getIpamPrefixesIdIndexHandler,
  putIpamPrefixesIdIndexHandler,
  deleteIpamPrefixesIdIndexHandler,
  patchIpamPrefixesIdIndexHandler,
  getIpamPrefixesIdAvailableIpsIndexHandler,
  postIpamPrefixesIdAvailableIpsIndexHandler,
  getIpamPrefixesIdAvailablePrefixesIndexHandler,
  postIpamPrefixesIdAvailablePrefixesIndexHandler,
  getIpamRirsIndexHandler,
  postIpamRirsIndexHandler,
  getIpamRirsIdIndexHandler,
  putIpamRirsIdIndexHandler,
  deleteIpamRirsIdIndexHandler,
  patchIpamRirsIdIndexHandler,
  getIpamRolesIndexHandler,
  postIpamRolesIndexHandler,
  getIpamRolesIdIndexHandler,
  putIpamRolesIdIndexHandler,
  deleteIpamRolesIdIndexHandler,
  patchIpamRolesIdIndexHandler,
  getIpamServicesIndexHandler,
  postIpamServicesIndexHandler,
  getIpamServicesIdIndexHandler,
  putIpamServicesIdIndexHandler,
  deleteIpamServicesIdIndexHandler,
  patchIpamServicesIdIndexHandler,
  getIpamVlanGroupsIndexHandler,
  postIpamVlanGroupsIndexHandler,
  getIpamVlanGroupsIdIndexHandler,
  putIpamVlanGroupsIdIndexHandler,
  deleteIpamVlanGroupsIdIndexHandler,
  patchIpamVlanGroupsIdIndexHandler,
  getIpamVlansIndexHandler,
  postIpamVlansIndexHandler,
  getIpamVlansIdIndexHandler,
  putIpamVlansIdIndexHandler,
  deleteIpamVlansIdIndexHandler,
  patchIpamVlansIdIndexHandler,
  getIpamVrfsIndexHandler,
  postIpamVrfsIndexHandler,
  getIpamVrfsIdIndexHandler,
  putIpamVrfsIdIndexHandler,
  deleteIpamVrfsIdIndexHandler,
  patchIpamVrfsIdIndexHandler,
} from '../routes'

export const ipamHandler = new Hono()
  .get(
    '/ipam/aggregates/',
    getIpamAggregatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/aggregates/',
    postIpamAggregatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/aggregates/:id/',
    getIpamAggregatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/aggregates/:id/',
    putIpamAggregatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/aggregates/:id/',
    deleteIpamAggregatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/aggregates/:id/',
    patchIpamAggregatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/ip-addresses/',
    getIpamIpAddressesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/ip-addresses/',
    postIpamIpAddressesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/ip-addresses/:id/',
    getIpamIpAddressesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/ip-addresses/:id/',
    putIpamIpAddressesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/ip-addresses/:id/',
    deleteIpamIpAddressesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/ip-addresses/:id/',
    patchIpamIpAddressesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/prefixes/',
    getIpamPrefixesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/prefixes/',
    postIpamPrefixesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/prefixes/:id/',
    getIpamPrefixesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/prefixes/:id/',
    putIpamPrefixesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/prefixes/:id/',
    deleteIpamPrefixesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/prefixes/:id/',
    patchIpamPrefixesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/prefixes/:id/available-ips/',
    getIpamPrefixesIdAvailableIpsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/prefixes/:id/available-ips/',
    postIpamPrefixesIdAvailableIpsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/prefixes/:id/available-prefixes/',
    getIpamPrefixesIdAvailablePrefixesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/prefixes/:id/available-prefixes/',
    postIpamPrefixesIdAvailablePrefixesIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/rirs/',
    getIpamRirsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/rirs/',
    postIpamRirsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/rirs/:id/',
    getIpamRirsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/rirs/:id/',
    putIpamRirsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/rirs/:id/',
    deleteIpamRirsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/rirs/:id/',
    patchIpamRirsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/roles/',
    getIpamRolesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/roles/',
    postIpamRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/roles/:id/',
    getIpamRolesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/roles/:id/',
    putIpamRolesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/roles/:id/',
    deleteIpamRolesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/roles/:id/',
    patchIpamRolesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/services/',
    getIpamServicesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/services/',
    postIpamServicesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/services/:id/',
    getIpamServicesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/services/:id/',
    putIpamServicesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/services/:id/',
    deleteIpamServicesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/services/:id/',
    patchIpamServicesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/vlan-groups/',
    getIpamVlanGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/vlan-groups/',
    postIpamVlanGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/vlan-groups/:id/',
    getIpamVlanGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/vlan-groups/:id/',
    putIpamVlanGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/vlan-groups/:id/',
    deleteIpamVlanGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/vlan-groups/:id/',
    patchIpamVlanGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/vlans/',
    getIpamVlansIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/vlans/',
    postIpamVlansIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/vlans/:id/',
    getIpamVlansIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/vlans/:id/',
    putIpamVlansIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/vlans/:id/',
    deleteIpamVlansIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/vlans/:id/',
    patchIpamVlansIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/vrfs/',
    getIpamVrfsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/vrfs/',
    postIpamVrfsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/vrfs/:id/',
    getIpamVrfsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/vrfs/:id/',
    putIpamVrfsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/vrfs/:id/',
    deleteIpamVrfsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/vrfs/:id/',
    patchIpamVrfsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
