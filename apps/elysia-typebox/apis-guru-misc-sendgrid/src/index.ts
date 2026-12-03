import { Elysia } from 'elysia'
import { accessSettings } from './modules/accessSettings'
import { alerts } from './modules/alerts'
import { apiKeys } from './modules/apiKeys'
import { asm } from './modules/asm'
import { browsers } from './modules/browsers'
import { campaigns } from './modules/campaigns'
import { categories } from './modules/categories'
import { clients } from './modules/clients'
import { contactdb } from './modules/contactdb'
import { designs } from './modules/designs'
import { devices } from './modules/devices'
import { geo } from './modules/geo'
import { ips } from './modules/ips'
import { mail } from './modules/mail'
import { mailSettings } from './modules/mailSettings'
import { mailboxProviders } from './modules/mailboxProviders'
import { marketing } from './modules/marketing'
import { messages } from './modules/messages'
import { partnerSettings } from './modules/partnerSettings'
import { scopes } from './modules/scopes'
import { senders } from './modules/senders'
import { sso } from './modules/sso'
import { stats } from './modules/stats'
import { subusers } from './modules/subusers'
import { suppression } from './modules/suppression'
import { teammates } from './modules/teammates'
import { templates } from './modules/templates'
import { trackingSettings } from './modules/trackingSettings'
import { user } from './modules/user'
import { validations } from './modules/validations'
import { verifiedSenders } from './modules/verifiedSenders'
import { whitelabel } from './modules/whitelabel'

export const app = new Elysia()
  .use(accessSettings)
  .use(alerts)
  .use(apiKeys)
  .use(asm)
  .use(browsers)
  .use(campaigns)
  .use(categories)
  .use(clients)
  .use(contactdb)
  .use(designs)
  .use(devices)
  .use(geo)
  .use(ips)
  .use(mail)
  .use(mailSettings)
  .use(mailboxProviders)
  .use(marketing)
  .use(messages)
  .use(partnerSettings)
  .use(scopes)
  .use(senders)
  .use(sso)
  .use(stats)
  .use(subusers)
  .use(suppression)
  .use(teammates)
  .use(templates)
  .use(trackingSettings)
  .use(user)
  .use(validations)
  .use(verifiedSenders)
  .use(whitelabel)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
