import { Hono } from 'hono'
import {
  getIpamAggregatesIndexHandler,
  putIpamAggregatesIndexHandler,
  postIpamAggregatesIndexHandler,
  deleteIpamAggregatesIndexHandler,
  patchIpamAggregatesIndexHandler,
  getIpamAggregatesIdIndexHandler,
  putIpamAggregatesIdIndexHandler,
  deleteIpamAggregatesIdIndexHandler,
  patchIpamAggregatesIdIndexHandler,
  getIpamAsnsIndexHandler,
  putIpamAsnsIndexHandler,
  postIpamAsnsIndexHandler,
  deleteIpamAsnsIndexHandler,
  patchIpamAsnsIndexHandler,
  getIpamAsnsIdIndexHandler,
  putIpamAsnsIdIndexHandler,
  deleteIpamAsnsIdIndexHandler,
  patchIpamAsnsIdIndexHandler,
  getIpamFhrpGroupAssignmentsIndexHandler,
  putIpamFhrpGroupAssignmentsIndexHandler,
  postIpamFhrpGroupAssignmentsIndexHandler,
  deleteIpamFhrpGroupAssignmentsIndexHandler,
  patchIpamFhrpGroupAssignmentsIndexHandler,
  getIpamFhrpGroupAssignmentsIdIndexHandler,
  putIpamFhrpGroupAssignmentsIdIndexHandler,
  deleteIpamFhrpGroupAssignmentsIdIndexHandler,
  patchIpamFhrpGroupAssignmentsIdIndexHandler,
  getIpamFhrpGroupsIndexHandler,
  putIpamFhrpGroupsIndexHandler,
  postIpamFhrpGroupsIndexHandler,
  deleteIpamFhrpGroupsIndexHandler,
  patchIpamFhrpGroupsIndexHandler,
  getIpamFhrpGroupsIdIndexHandler,
  putIpamFhrpGroupsIdIndexHandler,
  deleteIpamFhrpGroupsIdIndexHandler,
  patchIpamFhrpGroupsIdIndexHandler,
  getIpamIpAddressesIndexHandler,
  putIpamIpAddressesIndexHandler,
  postIpamIpAddressesIndexHandler,
  deleteIpamIpAddressesIndexHandler,
  patchIpamIpAddressesIndexHandler,
  getIpamIpAddressesIdIndexHandler,
  putIpamIpAddressesIdIndexHandler,
  deleteIpamIpAddressesIdIndexHandler,
  patchIpamIpAddressesIdIndexHandler,
  getIpamIpRangesIndexHandler,
  putIpamIpRangesIndexHandler,
  postIpamIpRangesIndexHandler,
  deleteIpamIpRangesIndexHandler,
  patchIpamIpRangesIndexHandler,
  getIpamIpRangesIdIndexHandler,
  putIpamIpRangesIdIndexHandler,
  deleteIpamIpRangesIdIndexHandler,
  patchIpamIpRangesIdIndexHandler,
  getIpamIpRangesIdAvailableIpsIndexHandler,
  postIpamIpRangesIdAvailableIpsIndexHandler,
  getIpamL2vpnTerminationsIndexHandler,
  putIpamL2vpnTerminationsIndexHandler,
  postIpamL2vpnTerminationsIndexHandler,
  deleteIpamL2vpnTerminationsIndexHandler,
  patchIpamL2vpnTerminationsIndexHandler,
  getIpamL2vpnTerminationsIdIndexHandler,
  putIpamL2vpnTerminationsIdIndexHandler,
  deleteIpamL2vpnTerminationsIdIndexHandler,
  patchIpamL2vpnTerminationsIdIndexHandler,
  getIpamL2vpnsIndexHandler,
  putIpamL2vpnsIndexHandler,
  postIpamL2vpnsIndexHandler,
  deleteIpamL2vpnsIndexHandler,
  patchIpamL2vpnsIndexHandler,
  getIpamL2vpnsIdIndexHandler,
  putIpamL2vpnsIdIndexHandler,
  deleteIpamL2vpnsIdIndexHandler,
  patchIpamL2vpnsIdIndexHandler,
  getIpamPrefixesIndexHandler,
  putIpamPrefixesIndexHandler,
  postIpamPrefixesIndexHandler,
  deleteIpamPrefixesIndexHandler,
  patchIpamPrefixesIndexHandler,
  getIpamPrefixesIdIndexHandler,
  putIpamPrefixesIdIndexHandler,
  deleteIpamPrefixesIdIndexHandler,
  patchIpamPrefixesIdIndexHandler,
  getIpamPrefixesIdAvailableIpsIndexHandler,
  postIpamPrefixesIdAvailableIpsIndexHandler,
  getIpamPrefixesIdAvailablePrefixesIndexHandler,
  postIpamPrefixesIdAvailablePrefixesIndexHandler,
  getIpamRirsIndexHandler,
  putIpamRirsIndexHandler,
  postIpamRirsIndexHandler,
  deleteIpamRirsIndexHandler,
  patchIpamRirsIndexHandler,
  getIpamRirsIdIndexHandler,
  putIpamRirsIdIndexHandler,
  deleteIpamRirsIdIndexHandler,
  patchIpamRirsIdIndexHandler,
  getIpamRolesIndexHandler,
  putIpamRolesIndexHandler,
  postIpamRolesIndexHandler,
  deleteIpamRolesIndexHandler,
  patchIpamRolesIndexHandler,
  getIpamRolesIdIndexHandler,
  putIpamRolesIdIndexHandler,
  deleteIpamRolesIdIndexHandler,
  patchIpamRolesIdIndexHandler,
  getIpamRouteTargetsIndexHandler,
  putIpamRouteTargetsIndexHandler,
  postIpamRouteTargetsIndexHandler,
  deleteIpamRouteTargetsIndexHandler,
  patchIpamRouteTargetsIndexHandler,
  getIpamRouteTargetsIdIndexHandler,
  putIpamRouteTargetsIdIndexHandler,
  deleteIpamRouteTargetsIdIndexHandler,
  patchIpamRouteTargetsIdIndexHandler,
  getIpamServiceTemplatesIndexHandler,
  putIpamServiceTemplatesIndexHandler,
  postIpamServiceTemplatesIndexHandler,
  deleteIpamServiceTemplatesIndexHandler,
  patchIpamServiceTemplatesIndexHandler,
  getIpamServiceTemplatesIdIndexHandler,
  putIpamServiceTemplatesIdIndexHandler,
  deleteIpamServiceTemplatesIdIndexHandler,
  patchIpamServiceTemplatesIdIndexHandler,
  getIpamServicesIndexHandler,
  putIpamServicesIndexHandler,
  postIpamServicesIndexHandler,
  deleteIpamServicesIndexHandler,
  patchIpamServicesIndexHandler,
  getIpamServicesIdIndexHandler,
  putIpamServicesIdIndexHandler,
  deleteIpamServicesIdIndexHandler,
  patchIpamServicesIdIndexHandler,
  getIpamVlanGroupsIndexHandler,
  putIpamVlanGroupsIndexHandler,
  postIpamVlanGroupsIndexHandler,
  deleteIpamVlanGroupsIndexHandler,
  patchIpamVlanGroupsIndexHandler,
  getIpamVlanGroupsIdIndexHandler,
  putIpamVlanGroupsIdIndexHandler,
  deleteIpamVlanGroupsIdIndexHandler,
  patchIpamVlanGroupsIdIndexHandler,
  getIpamVlanGroupsIdAvailableVlansIndexHandler,
  postIpamVlanGroupsIdAvailableVlansIndexHandler,
  getIpamVlansIndexHandler,
  putIpamVlansIndexHandler,
  postIpamVlansIndexHandler,
  deleteIpamVlansIndexHandler,
  patchIpamVlansIndexHandler,
  getIpamVlansIdIndexHandler,
  putIpamVlansIdIndexHandler,
  deleteIpamVlansIdIndexHandler,
  patchIpamVlansIdIndexHandler,
  getIpamVrfsIndexHandler,
  putIpamVrfsIndexHandler,
  postIpamVrfsIndexHandler,
  deleteIpamVrfsIndexHandler,
  patchIpamVrfsIndexHandler,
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
  .put(
    '/ipam/aggregates/',
    putIpamAggregatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/aggregates/',
    postIpamAggregatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/aggregates/',
    deleteIpamAggregatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/aggregates/',
    patchIpamAggregatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/ipam/asns/',
    getIpamAsnsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/asns/',
    putIpamAsnsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/asns/',
    postIpamAsnsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/asns/',
    deleteIpamAsnsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/asns/',
    patchIpamAsnsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/asns/:id/',
    getIpamAsnsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/asns/:id/',
    putIpamAsnsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/asns/:id/',
    deleteIpamAsnsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/asns/:id/',
    patchIpamAsnsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/fhrp-group-assignments/',
    getIpamFhrpGroupAssignmentsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/fhrp-group-assignments/',
    putIpamFhrpGroupAssignmentsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/fhrp-group-assignments/',
    postIpamFhrpGroupAssignmentsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/fhrp-group-assignments/',
    deleteIpamFhrpGroupAssignmentsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/fhrp-group-assignments/',
    patchIpamFhrpGroupAssignmentsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/fhrp-group-assignments/:id/',
    getIpamFhrpGroupAssignmentsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/fhrp-group-assignments/:id/',
    putIpamFhrpGroupAssignmentsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/fhrp-group-assignments/:id/',
    deleteIpamFhrpGroupAssignmentsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/fhrp-group-assignments/:id/',
    patchIpamFhrpGroupAssignmentsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/fhrp-groups/',
    getIpamFhrpGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/fhrp-groups/',
    putIpamFhrpGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/fhrp-groups/',
    postIpamFhrpGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/fhrp-groups/',
    deleteIpamFhrpGroupsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/fhrp-groups/',
    patchIpamFhrpGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/fhrp-groups/:id/',
    getIpamFhrpGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/fhrp-groups/:id/',
    putIpamFhrpGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/fhrp-groups/:id/',
    deleteIpamFhrpGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/fhrp-groups/:id/',
    patchIpamFhrpGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/ip-addresses/',
    getIpamIpAddressesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/ip-addresses/',
    putIpamIpAddressesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/ip-addresses/',
    postIpamIpAddressesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/ip-addresses/',
    deleteIpamIpAddressesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/ip-addresses/',
    patchIpamIpAddressesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/ipam/ip-ranges/',
    getIpamIpRangesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/ip-ranges/',
    putIpamIpRangesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/ip-ranges/',
    postIpamIpRangesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/ip-ranges/',
    deleteIpamIpRangesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/ip-ranges/',
    patchIpamIpRangesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/ip-ranges/:id/',
    getIpamIpRangesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/ip-ranges/:id/',
    putIpamIpRangesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/ip-ranges/:id/',
    deleteIpamIpRangesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/ip-ranges/:id/',
    patchIpamIpRangesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/ip-ranges/:id/available-ips/',
    getIpamIpRangesIdAvailableIpsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/ip-ranges/:id/available-ips/',
    postIpamIpRangesIdAvailableIpsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/l2vpn-terminations/',
    getIpamL2vpnTerminationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/l2vpn-terminations/',
    putIpamL2vpnTerminationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/l2vpn-terminations/',
    postIpamL2vpnTerminationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/l2vpn-terminations/',
    deleteIpamL2vpnTerminationsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/l2vpn-terminations/',
    patchIpamL2vpnTerminationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/l2vpn-terminations/:id/',
    getIpamL2vpnTerminationsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/l2vpn-terminations/:id/',
    putIpamL2vpnTerminationsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/l2vpn-terminations/:id/',
    deleteIpamL2vpnTerminationsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/l2vpn-terminations/:id/',
    patchIpamL2vpnTerminationsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/l2vpns/',
    getIpamL2vpnsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/l2vpns/',
    putIpamL2vpnsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/l2vpns/',
    postIpamL2vpnsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/l2vpns/',
    deleteIpamL2vpnsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/l2vpns/',
    patchIpamL2vpnsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/l2vpns/:id/',
    getIpamL2vpnsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/l2vpns/:id/',
    putIpamL2vpnsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/l2vpns/:id/',
    deleteIpamL2vpnsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/l2vpns/:id/',
    patchIpamL2vpnsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/prefixes/',
    getIpamPrefixesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/prefixes/',
    putIpamPrefixesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/prefixes/',
    postIpamPrefixesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/prefixes/',
    deleteIpamPrefixesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/prefixes/',
    patchIpamPrefixesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/ipam/rirs/',
    putIpamRirsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/rirs/',
    postIpamRirsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/rirs/',
    deleteIpamRirsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/rirs/',
    patchIpamRirsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/ipam/roles/',
    putIpamRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/roles/',
    postIpamRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/roles/',
    deleteIpamRolesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/roles/',
    patchIpamRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/ipam/route-targets/',
    getIpamRouteTargetsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/route-targets/',
    putIpamRouteTargetsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/route-targets/',
    postIpamRouteTargetsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/route-targets/',
    deleteIpamRouteTargetsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/route-targets/',
    patchIpamRouteTargetsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/route-targets/:id/',
    getIpamRouteTargetsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/route-targets/:id/',
    putIpamRouteTargetsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/route-targets/:id/',
    deleteIpamRouteTargetsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/route-targets/:id/',
    patchIpamRouteTargetsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/service-templates/',
    getIpamServiceTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/service-templates/',
    putIpamServiceTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/service-templates/',
    postIpamServiceTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/service-templates/',
    deleteIpamServiceTemplatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/service-templates/',
    patchIpamServiceTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/service-templates/:id/',
    getIpamServiceTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/service-templates/:id/',
    putIpamServiceTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/service-templates/:id/',
    deleteIpamServiceTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/service-templates/:id/',
    patchIpamServiceTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/services/',
    getIpamServicesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/services/',
    putIpamServicesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/services/',
    postIpamServicesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/services/',
    deleteIpamServicesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/services/',
    patchIpamServicesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/ipam/vlan-groups/',
    putIpamVlanGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/vlan-groups/',
    postIpamVlanGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/vlan-groups/',
    deleteIpamVlanGroupsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/vlan-groups/',
    patchIpamVlanGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/ipam/vlan-groups/:id/available-vlans/',
    getIpamVlanGroupsIdAvailableVlansIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/vlan-groups/:id/available-vlans/',
    postIpamVlanGroupsIdAvailableVlansIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ipam/vlans/',
    getIpamVlansIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ipam/vlans/',
    putIpamVlansIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/vlans/',
    postIpamVlansIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/vlans/',
    deleteIpamVlansIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/vlans/',
    patchIpamVlansIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/ipam/vrfs/',
    putIpamVrfsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ipam/vrfs/',
    postIpamVrfsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ipam/vrfs/',
    deleteIpamVrfsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ipam/vrfs/',
    patchIpamVrfsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
