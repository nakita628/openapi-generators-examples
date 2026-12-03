import { initTRPC } from '@trpc/server'
import { acceptCertificateTransferRouter } from './accept-certificate-transfer'
import { billingGroupsRouter } from './billing-groups'
import { thingGroupsRouter } from './thing-groups'
import { jobsRouter } from './jobs'
import { targetPoliciesRouter } from './target-policies'
import { principalPoliciesRouter } from './principal-policies'
import { securityProfilesRouter } from './security-profiles'
import { thingsRouter } from './things'
import { auditRouter } from './audit'
import { cancelCertificateTransferRouter } from './cancel-certificate-transfer'
import { detectRouter } from './detect'
import { defaultAuthorizerRouter } from './default-authorizer'
import { confirmdestinationRouter } from './confirmdestination'
import { authorizerRouter } from './authorizer'
import { certificatesRouter } from './certificates'
import { customMetricRouter } from './custom-metric'
import { dimensionsRouter } from './dimensions'
import { domainConfigurationsRouter } from './domain-configurations'
import { dynamicThingGroupsRouter } from './dynamic-thing-groups'
import { fleetMetricRouter } from './fleet-metric'
import { jobTemplatesRouter } from './job-templates'
import { keysAndCertificateRouter } from './keys-and-certificate'
import { mitigationactionsRouter } from './mitigationactions'
import { otaUpdatesRouter } from './ota-updates'
import { policiesRouter } from './policies'
import { provisioningTemplatesRouter } from './provisioning-templates'
import { roleAliasesRouter } from './role-aliases'
import { streamsRouter } from './streams'
import { thingTypesRouter } from './thing-types'
import { rulesRouter } from './rules'
import { destinationsRouter } from './destinations'
import { cacertificateRouter } from './cacertificate'
import { registrationcodeRouter } from './registrationcode'
import { v2LoggingLevelTargetTypeTargetNameRouter } from './v2-logging-level-target-type-target-name'
import { endpointRouter } from './endpoint'
import { eventConfigurationsRouter } from './event-configurations'
import { indicesRouter } from './indices'
import { managedJobTemplatesRouter } from './managed-job-templates'
import { thingRegistrationTasksRouter } from './thing-registration-tasks'
import { behaviorModelTrainingRouter } from './behavior-model-training'
import { effectivePoliciesRouter } from './effective-policies'
import { indexingRouter } from './indexing'
import { loggingOptionsRouter } from './logging-options'
import { v2LoggingOptionsRouter } from './v2-logging-options'
import { activeViolationsRouter } from './active-violations'
import { attachedPoliciesRouter } from './attached-policies'
import { authorizersRouter } from './authorizers'
import { cacertificatesRouter } from './cacertificates'
import { certificatesByCaRouter } from './certificates-by-ca'
import { customMetricsRouter } from './custom-metrics'
import { fleetMetricsRouter } from './fleet-metrics'
import { metricValuesThingNameMetricNameStartTimeEndTimeRouter } from './metric-values-thing-name-metric-name-start-time-end-time'
import { certificatesOutGoingRouter } from './certificates-out-going'
import { policyPrincipalsXAmznIotPolicyRouter } from './policy-principals-x-amzn-iot-policy'
import { principalPoliciesXAmznIotPrincipalRouter } from './principal-policies-x-amzn-iot-principal'
import { principalsRouter } from './principals'
import { securityProfilesForTargetSecurityProfileTargetArnRouter } from './security-profiles-for-target-security-profile-target-arn'
import { tagsResourceArnRouter } from './tags-resource-arn'
import { policyTargetsRouter } from './policy-targets'
import { v2LoggingLevelRouter } from './v2-logging-level'
import { violationEventsStartTimeEndTimeRouter } from './violation-events-start-time-end-time'
import { violationsRouter } from './violations'
import { certificateRouter } from './certificate'
import { rejectCertificateTransferRouter } from './reject-certificate-transfer'
import { tagsRouter } from './tags'
import { testAuthorizationRouter } from './test-authorization'
import { transferCertificateRouter } from './transfer-certificate'
import { untagRouter } from './untag'
import { securityProfileBehaviorsRouter } from './security-profile-behaviors'

const t = initTRPC.create()

export const appRouter = t.router({
  acceptCertificateTransfer: acceptCertificateTransferRouter,
  billingGroups: billingGroupsRouter,
  thingGroups: thingGroupsRouter,
  jobs: jobsRouter,
  targetPolicies: targetPoliciesRouter,
  principalPolicies: principalPoliciesRouter,
  securityProfiles: securityProfilesRouter,
  things: thingsRouter,
  audit: auditRouter,
  cancelCertificateTransfer: cancelCertificateTransferRouter,
  detect: detectRouter,
  defaultAuthorizer: defaultAuthorizerRouter,
  confirmdestination: confirmdestinationRouter,
  authorizer: authorizerRouter,
  certificates: certificatesRouter,
  customMetric: customMetricRouter,
  dimensions: dimensionsRouter,
  domainConfigurations: domainConfigurationsRouter,
  dynamicThingGroups: dynamicThingGroupsRouter,
  fleetMetric: fleetMetricRouter,
  jobTemplates: jobTemplatesRouter,
  keysAndCertificate: keysAndCertificateRouter,
  mitigationactions: mitigationactionsRouter,
  otaUpdates: otaUpdatesRouter,
  policies: policiesRouter,
  provisioningTemplates: provisioningTemplatesRouter,
  roleAliases: roleAliasesRouter,
  streams: streamsRouter,
  thingTypes: thingTypesRouter,
  rules: rulesRouter,
  destinations: destinationsRouter,
  cacertificate: cacertificateRouter,
  registrationcode: registrationcodeRouter,
  v2LoggingLevelTargetTypeTargetName: v2LoggingLevelTargetTypeTargetNameRouter,
  endpoint: endpointRouter,
  eventConfigurations: eventConfigurationsRouter,
  indices: indicesRouter,
  managedJobTemplates: managedJobTemplatesRouter,
  thingRegistrationTasks: thingRegistrationTasksRouter,
  behaviorModelTraining: behaviorModelTrainingRouter,
  effectivePolicies: effectivePoliciesRouter,
  indexing: indexingRouter,
  loggingOptions: loggingOptionsRouter,
  v2LoggingOptions: v2LoggingOptionsRouter,
  activeViolations: activeViolationsRouter,
  attachedPolicies: attachedPoliciesRouter,
  authorizers: authorizersRouter,
  cacertificates: cacertificatesRouter,
  certificatesByCa: certificatesByCaRouter,
  customMetrics: customMetricsRouter,
  fleetMetrics: fleetMetricsRouter,
  metricValuesThingNameMetricNameStartTimeEndTime:
    metricValuesThingNameMetricNameStartTimeEndTimeRouter,
  certificatesOutGoing: certificatesOutGoingRouter,
  policyPrincipalsXAmznIotPolicy: policyPrincipalsXAmznIotPolicyRouter,
  principalPoliciesXAmznIotPrincipal: principalPoliciesXAmznIotPrincipalRouter,
  principals: principalsRouter,
  securityProfilesForTargetSecurityProfileTargetArn:
    securityProfilesForTargetSecurityProfileTargetArnRouter,
  tagsResourceArn: tagsResourceArnRouter,
  policyTargets: policyTargetsRouter,
  v2LoggingLevel: v2LoggingLevelRouter,
  violationEventsStartTimeEndTime: violationEventsStartTimeEndTimeRouter,
  violations: violationsRouter,
  certificate: certificateRouter,
  rejectCertificateTransfer: rejectCertificateTransferRouter,
  tags: tagsRouter,
  testAuthorization: testAuthorizationRouter,
  transferCertificate: transferCertificateRouter,
  untag: untagRouter,
  securityProfileBehaviors: securityProfileBehaviorsRouter,
})
