import { Elysia } from 'elysia'
import { me } from './modules/me'
import { macros } from './modules/macros'
import { admins } from './modules/admins'
import { officeHoursSchedules } from './modules/officeHoursSchedules'
import { ai } from './modules/ai'
import { articles } from './modules/articles'
import { awayStatusReasons } from './modules/awayStatusReasons'
import { audiences } from './modules/audiences'
import { exportModule } from './modules/export'
import { download } from './modules/download'
import { fin } from './modules/fin'
import { helpCenter } from './modules/helpCenter'
import { internalArticles } from './modules/internalArticles'
import { folders } from './modules/folders'
import { ipAllowlist } from './modules/ipAllowlist'
import { companies } from './modules/companies'
import { contacts } from './modules/contacts'
import { content } from './modules/content'
import { contentSnippets } from './modules/contentSnippets'
import { dynamicContents } from './modules/dynamicContents'
import { conversations } from './modules/conversations'
import { customObjectInstances } from './modules/customObjectInstances'
import { dataAttributes } from './modules/dataAttributes'
import { dataConnectors } from './modules/dataConnectors'
import { events } from './modules/events'
import { jobs } from './modules/jobs'
import { messages } from './modules/messages'
import { news } from './modules/news'
import { notes } from './modules/notes'
import { segments } from './modules/segments'
import { subscriptionTypes } from './modules/subscriptionTypes'
import { phoneCallRedirects } from './modules/phoneCallRedirects'
import { calls } from './modules/calls'
import { tags } from './modules/tags'
import { teams } from './modules/teams'
import { ticketStates } from './modules/ticketStates'
import { ticketTypes } from './modules/ticketTypes'
import { tickets } from './modules/tickets'
import { visitors } from './modules/visitors'
import { brands } from './modules/brands'
import { emails } from './modules/emails'
import { finVoice } from './modules/finVoice'

export const app = new Elysia()
  .use(me)
  .use(macros)
  .use(admins)
  .use(officeHoursSchedules)
  .use(ai)
  .use(articles)
  .use(awayStatusReasons)
  .use(audiences)
  .use(exportModule)
  .use(download)
  .use(fin)
  .use(helpCenter)
  .use(internalArticles)
  .use(folders)
  .use(ipAllowlist)
  .use(companies)
  .use(contacts)
  .use(content)
  .use(contentSnippets)
  .use(dynamicContents)
  .use(conversations)
  .use(customObjectInstances)
  .use(dataAttributes)
  .use(dataConnectors)
  .use(events)
  .use(jobs)
  .use(messages)
  .use(news)
  .use(notes)
  .use(segments)
  .use(subscriptionTypes)
  .use(phoneCallRedirects)
  .use(calls)
  .use(tags)
  .use(teams)
  .use(ticketStates)
  .use(ticketTypes)
  .use(tickets)
  .use(visitors)
  .use(brands)
  .use(emails)
  .use(finVoice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
