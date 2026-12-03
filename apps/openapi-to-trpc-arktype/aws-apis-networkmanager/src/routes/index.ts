import { initTRPC } from '@trpc/server'
import { attachmentsRouter } from './attachments'
import { globalNetworksRouter } from './global-networks'
import { connectAttachmentsRouter } from './connect-attachments'
import { connectPeersRouter } from './connect-peers'
import { coreNetworksRouter } from './core-networks'
import { siteToSiteVpnAttachmentsRouter } from './site-to-site-vpn-attachments'
import { transitGatewayPeeringsRouter } from './transit-gateway-peerings'
import { transitGatewayRouteTableAttachmentsRouter } from './transit-gateway-route-table-attachments'
import { vpcAttachmentsRouter } from './vpc-attachments'
import { peeringsRouter } from './peerings'
import { resourcePolicyRouter } from './resource-policy'
import { organizationsRouter } from './organizations'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  attachments: attachmentsRouter,
  globalNetworks: globalNetworksRouter,
  connectAttachments: connectAttachmentsRouter,
  connectPeers: connectPeersRouter,
  coreNetworks: coreNetworksRouter,
  siteToSiteVpnAttachments: siteToSiteVpnAttachmentsRouter,
  transitGatewayPeerings: transitGatewayPeeringsRouter,
  transitGatewayRouteTableAttachments: transitGatewayRouteTableAttachmentsRouter,
  vpcAttachments: vpcAttachmentsRouter,
  peerings: peeringsRouter,
  resourcePolicy: resourcePolicyRouter,
  organizations: organizationsRouter,
  tags: tagsRouter,
})
