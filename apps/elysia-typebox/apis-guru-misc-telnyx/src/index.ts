import { Elysia } from 'elysia'
import { actions } from './modules/actions'
import { addresses } from './modules/addresses'
import { authenticationProviders } from './modules/authenticationProviders'
import { availablePhoneNumberBlocks } from './modules/availablePhoneNumberBlocks'
import { availablePhoneNumbers } from './modules/availablePhoneNumbers'
import { balance } from './modules/balance'
import { billingGroups } from './modules/billingGroups'
import { callControlApplications } from './modules/callControlApplications'
import { callEvents } from './modules/callEvents'
import { calls } from './modules/calls'
import { comments } from './modules/comments'
import { conferences } from './modules/conferences'
import { connections } from './modules/connections'
import { credentialConnections } from './modules/credentialConnections'
import { detailRecords } from './modules/detailRecords'
import { documentLinks } from './modules/documentLinks'
import { documents } from './modules/documents'
import { faxApplications } from './modules/faxApplications'
import { faxes } from './modules/faxes'
import { fqdnConnections } from './modules/fqdnConnections'
import { fqdns } from './modules/fqdns'
import { inventoryCoverage } from './modules/inventoryCoverage'
import { ipConnections } from './modules/ipConnections'
import { ips } from './modules/ips'
import { ledgerBillingGroupReports } from './modules/ledgerBillingGroupReports'
import { managedAccounts } from './modules/managedAccounts'
import { media } from './modules/media'
import { messageDetailRecords } from './modules/messageDetailRecords'
import { messages } from './modules/messages'
import { messagingHostedNumberOrders } from './modules/messagingHostedNumberOrders'
import { messagingHostedNumbers } from './modules/messagingHostedNumbers'
import { messagingProfileMetrics } from './modules/messagingProfileMetrics'
import { messagingProfiles } from './modules/messagingProfiles'
import { messagingUrlDomains } from './modules/messagingUrlDomains'
import { mobileOperatorNetworks } from './modules/mobileOperatorNetworks'
import { notificationChannels } from './modules/notificationChannels'
import { notificationEventConditions } from './modules/notificationEventConditions'
import { notificationEvents } from './modules/notificationEvents'
import { notificationProfiles } from './modules/notificationProfiles'
import { notificationSettings } from './modules/notificationSettings'
import { numberBlockOrders } from './modules/numberBlockOrders'
import { numberLookup } from './modules/numberLookup'
import { numberOrderDocuments } from './modules/numberOrderDocuments'
import { numberOrderPhoneNumbers } from './modules/numberOrderPhoneNumbers'
import { numberOrders } from './modules/numberOrders'
import { numberReservations } from './modules/numberReservations'
import { otaUpdates } from './modules/otaUpdates'
import { outboundVoiceProfiles } from './modules/outboundVoiceProfiles'
import { phoneNumberBlocks } from './modules/phoneNumberBlocks'
import { phoneNumbers } from './modules/phoneNumbers'
import { portabilityChecks } from './modules/portabilityChecks'
import { portingOrders } from './modules/portingOrders'
import { portingPhoneNumbers } from './modules/portingPhoneNumbers'
import { portouts } from './modules/portouts'
import { privateWirelessGateways } from './modules/privateWirelessGateways'
import { queues } from './modules/queues'
import { recordings } from './modules/recordings'
import { reports } from './modules/reports'
import { requirementTypes } from './modules/requirementTypes'
import { requirements } from './modules/requirements'
import { roomParticipants } from './modules/roomParticipants'
import { roomSessions } from './modules/roomSessions'
import { rooms } from './modules/rooms'
import { shortCodes } from './modules/shortCodes'
import { simCardGroupActions } from './modules/simCardGroupActions'
import { simCardGroups } from './modules/simCardGroups'
import { simCardOrderPreview } from './modules/simCardOrderPreview'
import { simCardOrders } from './modules/simCardOrders'
import { simCards } from './modules/simCards'
import { subNumberOrders } from './modules/subNumberOrders'
import { telephonyCredentials } from './modules/telephonyCredentials'
import { texmlApplications } from './modules/texmlApplications'
import { verifications } from './modules/verifications'
import { verifyProfiles } from './modules/verifyProfiles'
import { webhookDeliveries } from './modules/webhookDeliveries'
import { whatsappContacts } from './modules/whatsappContacts'
import { whatsappDetailRecordReports } from './modules/whatsappDetailRecordReports'
import { whatsappMedia } from './modules/whatsappMedia'
import { whatsappMessages } from './modules/whatsappMessages'
import { whatsappUsageAggregations } from './modules/whatsappUsageAggregations'
import { whatsappUsers } from './modules/whatsappUsers'
import { wireless } from './modules/wireless'

export const app = new Elysia()
  .use(actions)
  .use(addresses)
  .use(authenticationProviders)
  .use(availablePhoneNumberBlocks)
  .use(availablePhoneNumbers)
  .use(balance)
  .use(billingGroups)
  .use(callControlApplications)
  .use(callEvents)
  .use(calls)
  .use(comments)
  .use(conferences)
  .use(connections)
  .use(credentialConnections)
  .use(detailRecords)
  .use(documentLinks)
  .use(documents)
  .use(faxApplications)
  .use(faxes)
  .use(fqdnConnections)
  .use(fqdns)
  .use(inventoryCoverage)
  .use(ipConnections)
  .use(ips)
  .use(ledgerBillingGroupReports)
  .use(managedAccounts)
  .use(media)
  .use(messageDetailRecords)
  .use(messages)
  .use(messagingHostedNumberOrders)
  .use(messagingHostedNumbers)
  .use(messagingProfileMetrics)
  .use(messagingProfiles)
  .use(messagingUrlDomains)
  .use(mobileOperatorNetworks)
  .use(notificationChannels)
  .use(notificationEventConditions)
  .use(notificationEvents)
  .use(notificationProfiles)
  .use(notificationSettings)
  .use(numberBlockOrders)
  .use(numberLookup)
  .use(numberOrderDocuments)
  .use(numberOrderPhoneNumbers)
  .use(numberOrders)
  .use(numberReservations)
  .use(otaUpdates)
  .use(outboundVoiceProfiles)
  .use(phoneNumberBlocks)
  .use(phoneNumbers)
  .use(portabilityChecks)
  .use(portingOrders)
  .use(portingPhoneNumbers)
  .use(portouts)
  .use(privateWirelessGateways)
  .use(queues)
  .use(recordings)
  .use(reports)
  .use(requirementTypes)
  .use(requirements)
  .use(roomParticipants)
  .use(roomSessions)
  .use(rooms)
  .use(shortCodes)
  .use(simCardGroupActions)
  .use(simCardGroups)
  .use(simCardOrderPreview)
  .use(simCardOrders)
  .use(simCards)
  .use(subNumberOrders)
  .use(telephonyCredentials)
  .use(texmlApplications)
  .use(verifications)
  .use(verifyProfiles)
  .use(webhookDeliveries)
  .use(whatsappContacts)
  .use(whatsappDetailRecordReports)
  .use(whatsappMedia)
  .use(whatsappMessages)
  .use(whatsappUsageAggregations)
  .use(whatsappUsers)
  .use(wireless)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
