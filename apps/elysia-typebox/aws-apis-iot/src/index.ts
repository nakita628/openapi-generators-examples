import { Elysia } from 'elysia'
import { acceptCertificateTransfer } from './modules/acceptCertificateTransfer'
import { billingGroups } from './modules/billingGroups'
import { thingGroups } from './modules/thingGroups'
import { jobs } from './modules/jobs'
import { targetPolicies } from './modules/targetPolicies'
import { securityProfiles } from './modules/securityProfiles'
import { things } from './modules/things'
import { audit } from './modules/audit'
import { cancelCertificateTransfer } from './modules/cancelCertificateTransfer'
import { detect } from './modules/detect'
import { defaultAuthorizer } from './modules/defaultAuthorizer'
import { confirmdestination } from './modules/confirmdestination'
import { authorizer } from './modules/authorizer'
import { certificates } from './modules/certificates'
import { customMetric } from './modules/customMetric'
import { dimensions } from './modules/dimensions'
import { domainconfigurations } from './modules/domainconfigurations'
import { dynamicThingGroups } from './modules/dynamicThingGroups'
import { fleetMetric } from './modules/fleetMetric'
import { jobTemplates } from './modules/jobTemplates'
import { keysAndCertificate } from './modules/keysAndCertificate'
import { mitigationactions } from './modules/mitigationactions'
import { otaupdates } from './modules/otaupdates'
import { policies } from './modules/policies'
import { provisioningTemplates } from './modules/provisioningTemplates'
import { roleAliases } from './modules/roleAliases'
import { streams } from './modules/streams'
import { thingTypes } from './modules/thingTypes'
import { rules } from './modules/rules'
import { destinations } from './modules/destinations'
import { cacertificate } from './modules/cacertificate'
import { registrationcode } from './modules/registrationcode'
import { v2logginglevelTargettypeTargetname } from './modules/v2logginglevelTargettypeTargetname'
import { endpoint } from './modules/endpoint'
import { eventConfigurations } from './modules/eventConfigurations'
import { indices } from './modules/indices'
import { managedJobTemplates } from './modules/managedJobTemplates'
import { thingRegistrationTasks } from './modules/thingRegistrationTasks'
import { behaviorModelTraining } from './modules/behaviorModelTraining'
import { effectivePolicies } from './modules/effectivePolicies'
import { indexing } from './modules/indexing'
import { loggingoptions } from './modules/loggingoptions'
import { v2loggingoptions } from './modules/v2loggingoptions'
import { activeViolations } from './modules/activeViolations'
import { attachedPolicies } from './modules/attachedPolicies'
import { authorizers } from './modules/authorizers'
import { cacertificates } from './modules/cacertificates'
import { certificatesByCa } from './modules/certificatesByCa'
import { customMetrics } from './modules/customMetrics'
import { fleetMetrics } from './modules/fleetMetrics'
import { metricValuesThingnameMetricnameStarttimeEndtime } from './modules/metricValuesThingnameMetricnameStarttimeEndtime'
import { certificatesOutGoing } from './modules/certificatesOutGoing'
import { policyPrincipalsXAmznIotPolicy } from './modules/policyPrincipalsXAmznIotPolicy'
import { principalPoliciesXAmznIotPrincipal } from './modules/principalPoliciesXAmznIotPrincipal'
import { principals } from './modules/principals'
import { securityProfilesForTargetSecurityprofiletargetarn } from './modules/securityProfilesForTargetSecurityprofiletargetarn'
import { tagsResourcearn } from './modules/tagsResourcearn'
import { policyTargets } from './modules/policyTargets'
import { v2logginglevel } from './modules/v2logginglevel'
import { violationEventsStarttimeEndtime } from './modules/violationEventsStarttimeEndtime'
import { violations } from './modules/violations'
import { certificate } from './modules/certificate'
import { rejectCertificateTransfer } from './modules/rejectCertificateTransfer'
import { tags } from './modules/tags'
import { testAuthorization } from './modules/testAuthorization'
import { untag } from './modules/untag'
import { securityProfileBehaviors } from './modules/securityProfileBehaviors'

export const app = new Elysia()
  .use(acceptCertificateTransfer)
  .use(billingGroups)
  .use(thingGroups)
  .use(jobs)
  .use(targetPolicies)
  .use(securityProfiles)
  .use(things)
  .use(audit)
  .use(cancelCertificateTransfer)
  .use(detect)
  .use(defaultAuthorizer)
  .use(confirmdestination)
  .use(authorizer)
  .use(certificates)
  .use(customMetric)
  .use(dimensions)
  .use(domainconfigurations)
  .use(dynamicThingGroups)
  .use(fleetMetric)
  .use(jobTemplates)
  .use(keysAndCertificate)
  .use(mitigationactions)
  .use(otaupdates)
  .use(policies)
  .use(provisioningTemplates)
  .use(roleAliases)
  .use(streams)
  .use(thingTypes)
  .use(rules)
  .use(destinations)
  .use(cacertificate)
  .use(registrationcode)
  .use(v2logginglevelTargettypeTargetname)
  .use(endpoint)
  .use(eventConfigurations)
  .use(indices)
  .use(managedJobTemplates)
  .use(thingRegistrationTasks)
  .use(behaviorModelTraining)
  .use(effectivePolicies)
  .use(indexing)
  .use(loggingoptions)
  .use(v2loggingoptions)
  .use(activeViolations)
  .use(attachedPolicies)
  .use(authorizers)
  .use(cacertificates)
  .use(certificatesByCa)
  .use(customMetrics)
  .use(fleetMetrics)
  .use(metricValuesThingnameMetricnameStarttimeEndtime)
  .use(certificatesOutGoing)
  .use(policyPrincipalsXAmznIotPolicy)
  .use(principalPoliciesXAmznIotPrincipal)
  .use(principals)
  .use(securityProfilesForTargetSecurityprofiletargetarn)
  .use(tagsResourcearn)
  .use(policyTargets)
  .use(v2logginglevel)
  .use(violationEventsStarttimeEndtime)
  .use(violations)
  .use(certificate)
  .use(rejectCertificateTransfer)
  .use(tags)
  .use(testAuthorization)
  .use(untag)
  .use(securityProfileBehaviors)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
