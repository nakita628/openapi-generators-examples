import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { addresses } from './modules/addresses'
import { bankAccounts } from './modules/bankAccounts'
import { billingGroups } from './modules/billingGroups'
import { booklets } from './modules/booklets'
import { buckslips } from './modules/buckslips'
import { bulk } from './modules/bulk'
import { campaigns } from './modules/campaigns'
import { cards } from './modules/cards'
import { checks } from './modules/checks'
import { creatives } from './modules/creatives'
import { identityValidation } from './modules/identityValidation'
import { informedDeliveryCampaigns } from './modules/informedDeliveryCampaigns'
import { intlVerifications } from './modules/intlVerifications'
import { letters } from './modules/letters'
import { postcards } from './modules/postcards'
import { qrCodeAnalytics } from './modules/qrCodeAnalytics'
import { domains } from './modules/domains'
import { links } from './modules/links'
import { resourceProofs } from './modules/resourceProofs'
import { selfMailers } from './modules/selfMailers'
import { snapPacks } from './modules/snapPacks'
import { templates } from './modules/templates'
import { uploads } from './modules/uploads'
import { usAutocompletions } from './modules/usAutocompletions'
import { usReverseGeocodeLookups } from './modules/usReverseGeocodeLookups'
import { usVerifications } from './modules/usVerifications'
import { usZipLookups } from './modules/usZipLookups'

export const app = new Elysia()
  .use(accounts)
  .use(addresses)
  .use(bankAccounts)
  .use(billingGroups)
  .use(booklets)
  .use(buckslips)
  .use(bulk)
  .use(campaigns)
  .use(cards)
  .use(checks)
  .use(creatives)
  .use(identityValidation)
  .use(informedDeliveryCampaigns)
  .use(intlVerifications)
  .use(letters)
  .use(postcards)
  .use(qrCodeAnalytics)
  .use(domains)
  .use(links)
  .use(resourceProofs)
  .use(selfMailers)
  .use(snapPacks)
  .use(templates)
  .use(uploads)
  .use(usAutocompletions)
  .use(usReverseGeocodeLookups)
  .use(usVerifications)
  .use(usZipLookups)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
