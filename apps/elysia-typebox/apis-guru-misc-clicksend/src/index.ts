import { Elysia } from 'elysia'
import { account } from './modules/account'
import { accountVerify } from './modules/accountVerify'
import { automations } from './modules/automations'
import { contactSuggestions } from './modules/contactSuggestions'
import { countries } from './modules/countries'
import { deliveryIssues } from './modules/deliveryIssues'
import { emailCampaigns } from './modules/emailCampaigns'
import { email } from './modules/email'
import { fax } from './modules/fax'
import { forgotPassword } from './modules/forgotPassword'
import { forgotUsername } from './modules/forgotUsername'
import { lists } from './modules/lists'
import { mms } from './modules/mms'
import { numbers } from './modules/numbers'
import { post } from './modules/post'
import { recharge } from './modules/recharge'
import { referral } from './modules/referral'
import { reseller } from './modules/reseller'
import { sdkDownload } from './modules/sdkDownload'
import { search } from './modules/search'
import { smsCampaigns } from './modules/smsCampaigns'
import { sms } from './modules/sms'
import { statistics } from './modules/statistics'
import { subaccounts } from './modules/subaccounts'
import { timezones } from './modules/timezones'
import { uploadsConvertConvert } from './modules/uploadsConvertConvert'
import { voice } from './modules/voice'

export const app = new Elysia()
  .use(account)
  .use(accountVerify)
  .use(automations)
  .use(contactSuggestions)
  .use(countries)
  .use(deliveryIssues)
  .use(emailCampaigns)
  .use(email)
  .use(fax)
  .use(forgotPassword)
  .use(forgotUsername)
  .use(lists)
  .use(mms)
  .use(numbers)
  .use(post)
  .use(recharge)
  .use(referral)
  .use(reseller)
  .use(sdkDownload)
  .use(search)
  .use(smsCampaigns)
  .use(sms)
  .use(statistics)
  .use(subaccounts)
  .use(timezones)
  .use(uploadsConvertConvert)
  .use(voice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
