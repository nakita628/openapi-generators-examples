import { initTRPC } from '@trpc/server'
import { accessSettingsRouter } from './access-settings'
import { alertsRouter } from './alerts'
import { apiKeysRouter } from './api-keys'
import { asmRouter } from './asm'
import { browsersRouter } from './browsers'
import { campaignsRouter } from './campaigns'
import { categoriesRouter } from './categories'
import { clientsRouter } from './clients'
import { contactdbRouter } from './contactdb'
import { designsRouter } from './designs'
import { devicesRouter } from './devices'
import { geoRouter } from './geo'
import { ipsRouter } from './ips'
import { mailRouter } from './mail'
import { mailSettingsRouter } from './mail-settings'
import { mailboxProvidersRouter } from './mailbox-providers'
import { marketingRouter } from './marketing'
import { messagesRouter } from './messages'
import { partnerSettingsRouter } from './partner-settings'
import { scopesRouter } from './scopes'
import { sendersRouter } from './senders'
import { ssoRouter } from './sso'
import { statsRouter } from './stats'
import { subusersRouter } from './subusers'
import { suppressionRouter } from './suppression'
import { teammatesRouter } from './teammates'
import { templatesRouter } from './templates'
import { trackingSettingsRouter } from './tracking-settings'
import { userRouter } from './user'
import { validationsRouter } from './validations'
import { verifiedSendersRouter } from './verified-senders'
import { whitelabelRouter } from './whitelabel'

const t = initTRPC.create()

export const appRouter = t.router({
  accessSettings: accessSettingsRouter,
  alerts: alertsRouter,
  apiKeys: apiKeysRouter,
  asm: asmRouter,
  browsers: browsersRouter,
  campaigns: campaignsRouter,
  categories: categoriesRouter,
  clients: clientsRouter,
  contactdb: contactdbRouter,
  designs: designsRouter,
  devices: devicesRouter,
  geo: geoRouter,
  ips: ipsRouter,
  mail: mailRouter,
  mailSettings: mailSettingsRouter,
  mailboxProviders: mailboxProvidersRouter,
  marketing: marketingRouter,
  messages: messagesRouter,
  partnerSettings: partnerSettingsRouter,
  scopes: scopesRouter,
  senders: sendersRouter,
  sso: ssoRouter,
  stats: statsRouter,
  subusers: subusersRouter,
  suppression: suppressionRouter,
  teammates: teammatesRouter,
  templates: templatesRouter,
  trackingSettings: trackingSettingsRouter,
  user: userRouter,
  validations: validationsRouter,
  verifiedSenders: verifiedSendersRouter,
  whitelabel: whitelabelRouter,
})
