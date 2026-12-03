import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { dnsRouter } from './dns'
import { domainsRouter } from './domains'
import { linuxhostingsRouter } from './linuxhostings'
import { mailboxesRouter } from './mailboxes'
import { mailzonesRouter } from './mailzones'
import { mysqldatabasesRouter } from './mysqldatabases'
import { provisioningjobsRouter } from './provisioningjobs'
import { servicepacksRouter } from './servicepacks'
import { sshRouter } from './ssh'
import { sslcertificaterequestsRouter } from './sslcertificaterequests'
import { sslcertificatesRouter } from './sslcertificates'
import { windowshostingsRouter } from './windowshostings'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  dns: dnsRouter,
  domains: domainsRouter,
  linuxhostings: linuxhostingsRouter,
  mailboxes: mailboxesRouter,
  mailzones: mailzonesRouter,
  mysqldatabases: mysqldatabasesRouter,
  provisioningjobs: provisioningjobsRouter,
  servicepacks: servicepacksRouter,
  ssh: sshRouter,
  sslcertificaterequests: sslcertificaterequestsRouter,
  sslcertificates: sslcertificatesRouter,
  windowshostings: windowshostingsRouter,
})
