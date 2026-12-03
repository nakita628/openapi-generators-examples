import { Elysia } from 'elysia'
import { connectedClientBusinesses } from './modules/connectedClientBusinesses'
import { whatsappBusinessSolution } from './modules/whatsappBusinessSolution'
import { whatsappBusinessSolutions } from './modules/whatsappBusinessSolutions'
import { addPhoneNumbers } from './modules/addPhoneNumbers'
import { root } from './modules/root'
import { preverifiedNumbers } from './modules/preverifiedNumbers'
import { clientWhatsappBusinessAccounts } from './modules/clientWhatsappBusinessAccounts'
import { onboardPartnersToMmLite } from './modules/onboardPartnersToMmLite'
import { ownedWhatsappBusinessAccounts } from './modules/ownedWhatsappBusinessAccounts'
import { sharePreverifiedNumbers } from './modules/sharePreverifiedNumbers'
import { blockUsers } from './modules/blockUsers'
import { callPermissions } from './modules/callPermissions'
import { calls } from './modules/calls'
import { groups } from './modules/groups'
import { marketingMessages } from './modules/marketingMessages'
import { media } from './modules/media'
import { messages } from './modules/messages'
import { messageQrdls } from './modules/messageQrdls'
import { messagesEncrypted } from './modules/messagesEncrypted'
import { officialBusinessAccount } from './modules/officialBusinessAccount'
import { deregister } from './modules/deregister'
import { messageHistory } from './modules/messageHistory'
import { register } from './modules/register'
import { requestCode } from './modules/requestCode'
import { settings } from './modules/settings'
import { verifyCode } from './modules/verifyCode'
import { whatsappBusinessEncryption } from './modules/whatsappBusinessEncryption'
import { whatsappBusinessProfile } from './modules/whatsappBusinessProfile'
import { whatsappCommerceSettings } from './modules/whatsappCommerceSettings'
import { businessComplianceInfo } from './modules/businessComplianceInfo'
import { inviteLink } from './modules/inviteLink'
import { joinRequests } from './modules/joinRequests'
import { participants } from './modules/participants'
import { events } from './modules/events'
import { partners } from './modules/partners'
import { accessToken } from './modules/accessToken'
import { acceptDeactivationRequest } from './modules/acceptDeactivationRequest'
import { accept } from './modules/accept'
import { rejectDeactivationRequest } from './modules/rejectDeactivationRequest'
import { reject } from './modules/reject'
import { sendDeactivationRequest } from './modules/sendDeactivationRequest'
import { assignedWhatsappBusinessAccounts } from './modules/assignedWhatsappBusinessAccounts'
import { assignedUsers } from './modules/assignedUsers'
import { conversationalAutomation } from './modules/conversationalAutomation'
import { extendedcredits } from './modules/extendedcredits'
import { flows } from './modules/flows'
import { migrateFlows } from './modules/migrateFlows'
import { assets } from './modules/assets'
import { publish } from './modules/publish'
import { deprecate } from './modules/deprecate'
import { inProgressOnbehalfRequest } from './modules/inProgressOnbehalfRequest'
import { oboMobilityIntent } from './modules/oboMobilityIntent'
import { phoneNumbers } from './modules/phoneNumbers'
import { schedules } from './modules/schedules'
import { setOboMobilityIntent } from './modules/setOboMobilityIntent'
import { setSolutionMigrationIntent } from './modules/setSolutionMigrationIntent'
import { solutions } from './modules/solutions'
import { subscribedApps } from './modules/subscribedApps'
import { messageTemplates } from './modules/messageTemplates'
import { activities } from './modules/activities'
import { whatsapp } from './modules/whatsapp'

export const app = new Elysia()
  .use(connectedClientBusinesses)
  .use(whatsappBusinessSolution)
  .use(whatsappBusinessSolutions)
  .use(addPhoneNumbers)
  .use(root)
  .use(preverifiedNumbers)
  .use(clientWhatsappBusinessAccounts)
  .use(onboardPartnersToMmLite)
  .use(ownedWhatsappBusinessAccounts)
  .use(sharePreverifiedNumbers)
  .use(blockUsers)
  .use(callPermissions)
  .use(calls)
  .use(groups)
  .use(marketingMessages)
  .use(media)
  .use(messages)
  .use(messageQrdls)
  .use(messagesEncrypted)
  .use(officialBusinessAccount)
  .use(deregister)
  .use(messageHistory)
  .use(register)
  .use(requestCode)
  .use(settings)
  .use(verifyCode)
  .use(whatsappBusinessEncryption)
  .use(whatsappBusinessProfile)
  .use(whatsappCommerceSettings)
  .use(businessComplianceInfo)
  .use(inviteLink)
  .use(joinRequests)
  .use(participants)
  .use(events)
  .use(partners)
  .use(accessToken)
  .use(acceptDeactivationRequest)
  .use(accept)
  .use(rejectDeactivationRequest)
  .use(reject)
  .use(sendDeactivationRequest)
  .use(assignedWhatsappBusinessAccounts)
  .use(assignedUsers)
  .use(conversationalAutomation)
  .use(extendedcredits)
  .use(flows)
  .use(migrateFlows)
  .use(assets)
  .use(publish)
  .use(deprecate)
  .use(inProgressOnbehalfRequest)
  .use(oboMobilityIntent)
  .use(phoneNumbers)
  .use(schedules)
  .use(setOboMobilityIntent)
  .use(setSolutionMigrationIntent)
  .use(solutions)
  .use(subscribedApps)
  .use(messageTemplates)
  .use(activities)
  .use(whatsapp)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
