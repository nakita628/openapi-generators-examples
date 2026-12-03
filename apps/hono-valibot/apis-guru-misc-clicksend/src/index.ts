import { Hono } from 'hono'
import {
  accountHandler,
  accountVerifyHandler,
  automationsHandler,
  contactSuggestionsHandler,
  countriesHandler,
  deliveryIssuesHandler,
  emailHandler,
  emailCampaignsHandler,
  faxHandler,
  forgotPasswordHandler,
  forgotUsernameHandler,
  listsHandler,
  mmsHandler,
  numbersHandler,
  postHandler,
  pricingHandler,
  rechargeHandler,
  referralHandler,
  resellerHandler,
  sdkDownloadHandler,
  searchHandler,
  smsHandler,
  smsCampaignsHandler,
  statisticsHandler,
  subaccountsHandler,
  timezonesHandler,
  uploadsConvertConvertHandler,
  voiceHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountHandler)
  .route('/', accountVerifyHandler)
  .route('/', automationsHandler)
  .route('/', contactSuggestionsHandler)
  .route('/', countriesHandler)
  .route('/', deliveryIssuesHandler)
  .route('/', emailHandler)
  .route('/', emailCampaignsHandler)
  .route('/', faxHandler)
  .route('/', forgotPasswordHandler)
  .route('/', forgotUsernameHandler)
  .route('/', listsHandler)
  .route('/', mmsHandler)
  .route('/', numbersHandler)
  .route('/', postHandler)
  .route('/', pricingHandler)
  .route('/', rechargeHandler)
  .route('/', referralHandler)
  .route('/', resellerHandler)
  .route('/', sdkDownloadHandler)
  .route('/', searchHandler)
  .route('/', smsHandler)
  .route('/', smsCampaignsHandler)
  .route('/', statisticsHandler)
  .route('/', subaccountsHandler)
  .route('/', timezonesHandler)
  .route('/', voiceHandler)
  .route('/', uploadsConvertConvertHandler)

export default app
