import { Hono } from 'hono'
import {
  attachmentsHandler,
  connectAttachmentsHandler,
  connectPeersHandler,
  coreNetworksHandler,
  globalNetworksHandler,
  organizationsHandler,
  peeringsHandler,
  resourcePolicyHandler,
  siteToSiteVpnAttachmentsHandler,
  tagsHandler,
  transitGatewayPeeringsHandler,
  transitGatewayRouteTableAttachmentsHandler,
  vpcAttachmentsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', attachmentsHandler)
  .route('/', connectAttachmentsHandler)
  .route('/', connectPeersHandler)
  .route('/', coreNetworksHandler)
  .route('/', globalNetworksHandler)
  .route('/', organizationsHandler)
  .route('/', peeringsHandler)
  .route('/', resourcePolicyHandler)
  .route('/', siteToSiteVpnAttachmentsHandler)
  .route('/', tagsHandler)
  .route('/', transitGatewayPeeringsHandler)
  .route('/', transitGatewayRouteTableAttachmentsHandler)
  .route('/', vpcAttachmentsHandler)

export default app
