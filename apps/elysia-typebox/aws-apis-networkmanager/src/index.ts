import { Elysia } from 'elysia'
import { attachments } from './modules/attachments'
import { globalNetworks } from './modules/globalNetworks'
import { connectAttachments } from './modules/connectAttachments'
import { connectPeers } from './modules/connectPeers'
import { coreNetworks } from './modules/coreNetworks'
import { siteToSiteVpnAttachments } from './modules/siteToSiteVpnAttachments'
import { transitGatewayPeerings } from './modules/transitGatewayPeerings'
import { transitGatewayRouteTableAttachments } from './modules/transitGatewayRouteTableAttachments'
import { vpcAttachments } from './modules/vpcAttachments'
import { peerings } from './modules/peerings'
import { resourcePolicy } from './modules/resourcePolicy'
import { organizations } from './modules/organizations'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(attachments)
  .use(globalNetworks)
  .use(connectAttachments)
  .use(connectPeers)
  .use(coreNetworks)
  .use(siteToSiteVpnAttachments)
  .use(transitGatewayPeerings)
  .use(transitGatewayRouteTableAttachments)
  .use(vpcAttachments)
  .use(peerings)
  .use(resourcePolicy)
  .use(organizations)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
