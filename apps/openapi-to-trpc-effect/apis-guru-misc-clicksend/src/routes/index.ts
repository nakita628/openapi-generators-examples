import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { accountVerifyRouter } from './account-verify'
import { automationsRouter } from './automations'
import { contactSuggestionsRouter } from './contact-suggestions'
import { countriesRouter } from './countries'
import { deliveryIssuesRouter } from './delivery-issues'
import { emailCampaignsRouter } from './email-campaigns'
import { emailRouter } from './email'
import { faxRouter } from './fax'
import { forgotPasswordRouter } from './forgot-password'
import { forgotUsernameRouter } from './forgot-username'
import { listsRouter } from './lists'
import { mmsRouter } from './mms'
import { numbersRouter } from './numbers'
import { postRouter } from './post'
import { pricingRouter } from './pricing'
import { rechargeRouter } from './recharge'
import { referralRouter } from './referral'
import { resellerRouter } from './reseller'
import { sdkDownloadRouter } from './sdk-download'
import { searchRouter } from './search'
import { smsCampaignsRouter } from './sms-campaigns'
import { smsRouter } from './sms'
import { statisticsRouter } from './statistics'
import { subaccountsRouter } from './subaccounts'
import { timezonesRouter } from './timezones'
import { uploadsConvertConvertRouter } from './uploads-convert-convert'
import { voiceRouter } from './voice'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  accountVerify: accountVerifyRouter,
  automations: automationsRouter,
  contactSuggestions: contactSuggestionsRouter,
  countries: countriesRouter,
  deliveryIssues: deliveryIssuesRouter,
  emailCampaigns: emailCampaignsRouter,
  email: emailRouter,
  fax: faxRouter,
  forgotPassword: forgotPasswordRouter,
  forgotUsername: forgotUsernameRouter,
  lists: listsRouter,
  mms: mmsRouter,
  numbers: numbersRouter,
  post: postRouter,
  pricing: pricingRouter,
  recharge: rechargeRouter,
  referral: referralRouter,
  reseller: resellerRouter,
  sdkDownload: sdkDownloadRouter,
  search: searchRouter,
  smsCampaigns: smsCampaignsRouter,
  sms: smsRouter,
  statistics: statisticsRouter,
  subaccounts: subaccountsRouter,
  timezones: timezonesRouter,
  uploadsConvertConvert: uploadsConvertConvertRouter,
  voice: voiceRouter,
})
