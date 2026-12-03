import { Elysia } from 'elysia'
import { root } from './modules/root'
import { announcements } from './modules/announcements'
import { areacodes } from './modules/areacodes'
import { billing } from './modules/billing'
import { calls } from './modules/calls'
import { charges } from './modules/charges'
import { contacts } from './modules/contacts'
import { customers } from './modules/customers'
import { faxes } from './modules/faxes'
import { hosted } from './modules/hosted'
import { ipAddress } from './modules/ipAddress'
import { mobile } from './modules/mobile'
import { numbers } from './modules/numbers'
import { partners } from './modules/partners'
import { porting } from './modules/porting'
import { serviceStatus } from './modules/serviceStatus'
import { sip } from './modules/sip'
import { sms } from './modules/sms'
import { support } from './modules/support'
import { topups } from './modules/topups'

export const app = new Elysia()
  .use(root)
  .use(announcements)
  .use(areacodes)
  .use(billing)
  .use(calls)
  .use(charges)
  .use(contacts)
  .use(customers)
  .use(faxes)
  .use(hosted)
  .use(ipAddress)
  .use(mobile)
  .use(numbers)
  .use(partners)
  .use(porting)
  .use(serviceStatus)
  .use(sip)
  .use(sms)
  .use(support)
  .use(topups)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
