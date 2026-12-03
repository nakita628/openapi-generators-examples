import { Elysia } from 'elysia'
import { auth } from './modules/auth'
import { stats } from './modules/stats'
import { history } from './modules/history'
import { queries } from './modules/queries'
import { dns } from './modules/dns'
import { domains } from './modules/domains'
import { domainsBatchdelete } from './modules/domainsBatchdelete'
import { groups } from './modules/groups'
import { groupsBatchdelete } from './modules/groupsBatchdelete'
import { clients } from './modules/clients'
import { clientsBatchdelete } from './modules/clientsBatchdelete'
import { lists } from './modules/lists'
import { listsBatchdelete } from './modules/listsBatchdelete'
import { info } from './modules/info'
import { logs } from './modules/logs'
import { endpoints } from './modules/endpoints'
import { config } from './modules/config'
import { network } from './modules/network'
import { teleporter } from './modules/teleporter'
import { action } from './modules/action'
import { dhcp } from './modules/dhcp'
import { search } from './modules/search'
import { docs } from './modules/docs'
import { padd } from './modules/padd'

export const app = new Elysia()
  .use(auth)
  .use(stats)
  .use(history)
  .use(queries)
  .use(dns)
  .use(domains)
  .use(domainsBatchdelete)
  .use(groups)
  .use(groupsBatchdelete)
  .use(clients)
  .use(clientsBatchdelete)
  .use(lists)
  .use(listsBatchdelete)
  .use(info)
  .use(logs)
  .use(endpoints)
  .use(config)
  .use(network)
  .use(teleporter)
  .use(action)
  .use(dhcp)
  .use(search)
  .use(docs)
  .use(padd)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
