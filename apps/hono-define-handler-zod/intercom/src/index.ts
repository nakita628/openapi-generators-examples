import { Hono } from 'hono'
import {
  adminsHandler,
  aiHandler,
  articlesHandler,
  audiencesHandler,
  awayStatusReasonsHandler,
  brandsHandler,
  callsHandler,
  companiesHandler,
  contactsHandler,
  contentHandler,
  contentSnippetsHandler,
  conversationsHandler,
  customObjectInstancesHandler,
  dataAttributesHandler,
  dataConnectorsHandler,
  downloadHandler,
  dynamicContentsHandler,
  emailsHandler,
  eventsHandler,
  exportHandler,
  finHandler,
  finVoiceHandler,
  foldersHandler,
  helpCenterHandler,
  internalArticlesHandler,
  ipAllowlistHandler,
  jobsHandler,
  macrosHandler,
  meHandler,
  messagesHandler,
  newsHandler,
  notesHandler,
  officeHoursSchedulesHandler,
  phoneCallRedirectsHandler,
  segmentsHandler,
  subscriptionTypesHandler,
  tagsHandler,
  teamsHandler,
  ticketStatesHandler,
  ticketTypesHandler,
  ticketsHandler,
  visitorsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminsHandler)
  .route('/', aiHandler)
  .route('/', articlesHandler)
  .route('/', audiencesHandler)
  .route('/', awayStatusReasonsHandler)
  .route('/', brandsHandler)
  .route('/', callsHandler)
  .route('/', companiesHandler)
  .route('/', contactsHandler)
  .route('/', contentHandler)
  .route('/', contentSnippetsHandler)
  .route('/', conversationsHandler)
  .route('/', customObjectInstancesHandler)
  .route('/', dataAttributesHandler)
  .route('/', dataConnectorsHandler)
  .route('/', downloadHandler)
  .route('/', dynamicContentsHandler)
  .route('/', emailsHandler)
  .route('/', eventsHandler)
  .route('/', exportHandler)
  .route('/', finHandler)
  .route('/', finVoiceHandler)
  .route('/', foldersHandler)
  .route('/', helpCenterHandler)
  .route('/', internalArticlesHandler)
  .route('/', ipAllowlistHandler)
  .route('/', jobsHandler)
  .route('/', macrosHandler)
  .route('/', meHandler)
  .route('/', messagesHandler)
  .route('/', newsHandler)
  .route('/', notesHandler)
  .route('/', officeHoursSchedulesHandler)
  .route('/', phoneCallRedirectsHandler)
  .route('/', segmentsHandler)
  .route('/', subscriptionTypesHandler)
  .route('/', tagsHandler)
  .route('/', teamsHandler)
  .route('/', ticketStatesHandler)
  .route('/', ticketTypesHandler)
  .route('/', ticketsHandler)
  .route('/', visitorsHandler)

export default app
