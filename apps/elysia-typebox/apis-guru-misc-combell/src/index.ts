import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { dns } from './modules/dns'
import { domains } from './modules/domains'
import { linuxhostings } from './modules/linuxhostings'
import { mailboxes } from './modules/mailboxes'
import { mailzones } from './modules/mailzones'
import { mysqldatabases } from './modules/mysqldatabases'
import { provisioningjobs } from './modules/provisioningjobs'
import { servicepacks } from './modules/servicepacks'
import { ssh } from './modules/ssh'
import { sslcertificaterequests } from './modules/sslcertificaterequests'
import { sslcertificates } from './modules/sslcertificates'
import { windowshostings } from './modules/windowshostings'

export const app = new Elysia()
  .use(accounts)
  .use(dns)
  .use(domains)
  .use(linuxhostings)
  .use(mailboxes)
  .use(mailzones)
  .use(mysqldatabases)
  .use(provisioningjobs)
  .use(servicepacks)
  .use(ssh)
  .use(sslcertificaterequests)
  .use(sslcertificates)
  .use(windowshostings)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
