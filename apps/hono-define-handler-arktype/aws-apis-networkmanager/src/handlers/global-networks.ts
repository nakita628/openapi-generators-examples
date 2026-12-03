import { Hono } from 'hono'
import {
  getGlobalNetworksGlobalNetworkIdConnectPeerAssociationsHandler,
  postGlobalNetworksGlobalNetworkIdConnectPeerAssociationsHandler,
  getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsHandler,
  postGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsHandler,
  getGlobalNetworksGlobalNetworkIdLinkAssociationsHandler,
  postGlobalNetworksGlobalNetworkIdLinkAssociationsHandler,
  getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsHandler,
  postGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsHandler,
  getGlobalNetworksGlobalNetworkIdConnectionsHandler,
  postGlobalNetworksGlobalNetworkIdConnectionsHandler,
  getGlobalNetworksGlobalNetworkIdDevicesHandler,
  postGlobalNetworksGlobalNetworkIdDevicesHandler,
  getGlobalNetworksHandler,
  postGlobalNetworksHandler,
  getGlobalNetworksGlobalNetworkIdLinksHandler,
  postGlobalNetworksGlobalNetworkIdLinksHandler,
  getGlobalNetworksGlobalNetworkIdSitesHandler,
  postGlobalNetworksGlobalNetworkIdSitesHandler,
  deleteGlobalNetworksGlobalNetworkIdConnectionsConnectionIdHandler,
  patchGlobalNetworksGlobalNetworkIdConnectionsConnectionIdHandler,
  deleteGlobalNetworksGlobalNetworkIdDevicesDeviceIdHandler,
  patchGlobalNetworksGlobalNetworkIdDevicesDeviceIdHandler,
  deleteGlobalNetworksGlobalNetworkIdHandler,
  patchGlobalNetworksGlobalNetworkIdHandler,
  deleteGlobalNetworksGlobalNetworkIdLinksLinkIdHandler,
  patchGlobalNetworksGlobalNetworkIdLinksLinkIdHandler,
  deleteGlobalNetworksGlobalNetworkIdSitesSiteIdHandler,
  patchGlobalNetworksGlobalNetworkIdSitesSiteIdHandler,
  deleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArnHandler,
  deleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerIdHandler,
  deleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArnHandler,
  deleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkIdHandler,
  deleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArnHandler,
  getGlobalNetworksGlobalNetworkIdNetworkResourceCountHandler,
  getGlobalNetworksGlobalNetworkIdNetworkResourceRelationshipsHandler,
  getGlobalNetworksGlobalNetworkIdNetworkResourcesHandler,
  postGlobalNetworksGlobalNetworkIdNetworkRoutesHandler,
  getGlobalNetworksGlobalNetworkIdNetworkTelemetryHandler,
  getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisIdHandler,
  getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsHandler,
  postGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsHandler,
  postGlobalNetworksGlobalNetworkIdRouteAnalysesHandler,
  patchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadataHandler,
} from '../routes'

export const globalNetworksHandler = new Hono()
  .get(
    '/global-networks/:globalNetworkId/connect-peer-associations',
    getGlobalNetworksGlobalNetworkIdConnectPeerAssociationsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/global-networks/:globalNetworkId/connect-peer-associations',
    postGlobalNetworksGlobalNetworkIdConnectPeerAssociationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/global-networks/:globalNetworkId/customer-gateway-associations',
    getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/global-networks/:globalNetworkId/customer-gateway-associations',
    postGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/global-networks/:globalNetworkId/link-associations',
    getGlobalNetworksGlobalNetworkIdLinkAssociationsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/global-networks/:globalNetworkId/link-associations',
    postGlobalNetworksGlobalNetworkIdLinkAssociationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations',
    getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations',
    postGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/global-networks/:globalNetworkId/connections',
    getGlobalNetworksGlobalNetworkIdConnectionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/global-networks/:globalNetworkId/connections',
    postGlobalNetworksGlobalNetworkIdConnectionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/global-networks/:globalNetworkId/devices',
    getGlobalNetworksGlobalNetworkIdDevicesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/global-networks/:globalNetworkId/devices',
    postGlobalNetworksGlobalNetworkIdDevicesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/global-networks',
    getGlobalNetworksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/global-networks',
    postGlobalNetworksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/global-networks/:globalNetworkId/links',
    getGlobalNetworksGlobalNetworkIdLinksHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/global-networks/:globalNetworkId/links',
    postGlobalNetworksGlobalNetworkIdLinksHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/global-networks/:globalNetworkId/sites',
    getGlobalNetworksGlobalNetworkIdSitesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/global-networks/:globalNetworkId/sites',
    postGlobalNetworksGlobalNetworkIdSitesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/global-networks/:globalNetworkId/connections/:connectionId',
    deleteGlobalNetworksGlobalNetworkIdConnectionsConnectionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/global-networks/:globalNetworkId/connections/:connectionId',
    patchGlobalNetworksGlobalNetworkIdConnectionsConnectionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/global-networks/:globalNetworkId/devices/:deviceId',
    deleteGlobalNetworksGlobalNetworkIdDevicesDeviceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/global-networks/:globalNetworkId/devices/:deviceId',
    patchGlobalNetworksGlobalNetworkIdDevicesDeviceIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/global-networks/:globalNetworkId',
    deleteGlobalNetworksGlobalNetworkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/global-networks/:globalNetworkId',
    patchGlobalNetworksGlobalNetworkIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/global-networks/:globalNetworkId/links/:linkId',
    deleteGlobalNetworksGlobalNetworkIdLinksLinkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/global-networks/:globalNetworkId/links/:linkId',
    patchGlobalNetworksGlobalNetworkIdLinksLinkIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/global-networks/:globalNetworkId/sites/:siteId',
    deleteGlobalNetworksGlobalNetworkIdSitesSiteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/global-networks/:globalNetworkId/sites/:siteId',
    patchGlobalNetworksGlobalNetworkIdSitesSiteIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/global-networks/:globalNetworkId/transit-gateway-registrations/:transitGatewayArn',
    deleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArnHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/global-networks/:globalNetworkId/connect-peer-associations/:connectPeerId',
    deleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/global-networks/:globalNetworkId/customer-gateway-associations/:customerGatewayArn',
    deleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArnHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/global-networks/:globalNetworkId/link-associations#deviceId&linkId',
    deleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations/:transitGatewayConnectPeerArn',
    deleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArnHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/global-networks/:globalNetworkId/network-resource-count',
    getGlobalNetworksGlobalNetworkIdNetworkResourceCountHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/global-networks/:globalNetworkId/network-resource-relationships',
    getGlobalNetworksGlobalNetworkIdNetworkResourceRelationshipsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/global-networks/:globalNetworkId/network-resources',
    getGlobalNetworksGlobalNetworkIdNetworkResourcesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/global-networks/:globalNetworkId/network-routes',
    postGlobalNetworksGlobalNetworkIdNetworkRoutesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/global-networks/:globalNetworkId/network-telemetry',
    getGlobalNetworksGlobalNetworkIdNetworkTelemetryHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/global-networks/:globalNetworkId/route-analyses/:routeAnalysisId',
    getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/global-networks/:globalNetworkId/transit-gateway-registrations',
    getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/global-networks/:globalNetworkId/transit-gateway-registrations',
    postGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/global-networks/:globalNetworkId/route-analyses',
    postGlobalNetworksGlobalNetworkIdRouteAnalysesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/global-networks/:globalNetworkId/network-resources/:resourceArn/metadata',
    patchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadataHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
