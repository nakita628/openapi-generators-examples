import { Hono } from 'hono'
import {
  acceptCertificateTransferHandler,
  activeViolationsHandler,
  attachedPoliciesHandler,
  auditHandler,
  authorizerHandler,
  authorizersHandler,
  behaviorModelTrainingHandler,
  billingGroupsHandler,
  cacertificateHandler,
  cacertificatesHandler,
  cancelCertificateTransferHandler,
  certificateHandler,
  certificatesHandler,
  certificatesByCaHandler,
  certificatesOutGoingHandler,
  confirmdestinationHandler,
  customMetricHandler,
  customMetricsHandler,
  defaultAuthorizerHandler,
  destinationsHandler,
  detectHandler,
  dimensionsHandler,
  domainConfigurationsHandler,
  dynamicThingGroupsHandler,
  effectivePoliciesHandler,
  endpointHandler,
  eventConfigurationsHandler,
  fleetMetricHandler,
  fleetMetricsHandler,
  indexingHandler,
  indicesHandler,
  jobTemplatesHandler,
  jobsHandler,
  keysAndCertificateHandler,
  loggingOptionsHandler,
  managedJobTemplatesHandler,
  metricValuesThingNameMetricNameStartTimeEndTimeHandler,
  mitigationactionsHandler,
  otaUpdatesHandler,
  policiesHandler,
  policyPrincipalsXAmznIotPolicyHandler,
  policyTargetsHandler,
  principalPoliciesHandler,
  principalPoliciesXAmznIotPrincipalHandler,
  principalsHandler,
  provisioningTemplatesHandler,
  registrationcodeHandler,
  rejectCertificateTransferHandler,
  roleAliasesHandler,
  rulesHandler,
  securityProfileBehaviorsHandler,
  securityProfilesHandler,
  securityProfilesForTargetSecurityProfileTargetArnHandler,
  streamsHandler,
  tagsHandler,
  tagsResourceArnHandler,
  targetPoliciesHandler,
  testAuthorizationHandler,
  thingGroupsHandler,
  thingRegistrationTasksHandler,
  thingTypesHandler,
  thingsHandler,
  transferCertificateHandler,
  untagHandler,
  v2LoggingLevelHandler,
  v2LoggingLevelTargetTypeTargetNameHandler,
  v2LoggingOptionsHandler,
  violationEventsStartTimeEndTimeHandler,
  violationsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', acceptCertificateTransferHandler)
  .route('/', activeViolationsHandler)
  .route('/', attachedPoliciesHandler)
  .route('/', auditHandler)
  .route('/', authorizerHandler)
  .route('/', authorizersHandler)
  .route('/', behaviorModelTrainingHandler)
  .route('/', billingGroupsHandler)
  .route('/', cacertificateHandler)
  .route('/', cacertificatesHandler)
  .route('/', cancelCertificateTransferHandler)
  .route('/', certificateHandler)
  .route('/', certificatesHandler)
  .route('/', certificatesByCaHandler)
  .route('/', certificatesOutGoingHandler)
  .route('/', confirmdestinationHandler)
  .route('/', customMetricHandler)
  .route('/', customMetricsHandler)
  .route('/', defaultAuthorizerHandler)
  .route('/', destinationsHandler)
  .route('/', detectHandler)
  .route('/', dimensionsHandler)
  .route('/', domainConfigurationsHandler)
  .route('/', dynamicThingGroupsHandler)
  .route('/', effectivePoliciesHandler)
  .route('/', endpointHandler)
  .route('/', eventConfigurationsHandler)
  .route('/', fleetMetricHandler)
  .route('/', fleetMetricsHandler)
  .route('/', indexingHandler)
  .route('/', indicesHandler)
  .route('/', jobTemplatesHandler)
  .route('/', jobsHandler)
  .route('/', keysAndCertificateHandler)
  .route('/', loggingOptionsHandler)
  .route('/', managedJobTemplatesHandler)
  .route('/', metricValuesThingNameMetricNameStartTimeEndTimeHandler)
  .route('/', mitigationactionsHandler)
  .route('/', otaUpdatesHandler)
  .route('/', policiesHandler)
  .route('/', policyPrincipalsXAmznIotPolicyHandler)
  .route('/', policyTargetsHandler)
  .route('/', principalPoliciesHandler)
  .route('/', principalPoliciesXAmznIotPrincipalHandler)
  .route('/', principalsHandler)
  .route('/', provisioningTemplatesHandler)
  .route('/', registrationcodeHandler)
  .route('/', rejectCertificateTransferHandler)
  .route('/', roleAliasesHandler)
  .route('/', rulesHandler)
  .route('/', securityProfileBehaviorsHandler)
  .route('/', securityProfilesHandler)
  .route('/', securityProfilesForTargetSecurityProfileTargetArnHandler)
  .route('/', streamsHandler)
  .route('/', tagsHandler)
  .route('/', tagsResourceArnHandler)
  .route('/', targetPoliciesHandler)
  .route('/', testAuthorizationHandler)
  .route('/', thingGroupsHandler)
  .route('/', thingRegistrationTasksHandler)
  .route('/', thingTypesHandler)
  .route('/', thingsHandler)
  .route('/', transferCertificateHandler)
  .route('/', untagHandler)
  .route('/', v2LoggingLevelHandler)
  .route('/', v2LoggingLevelTargetTypeTargetNameHandler)
  .route('/', v2LoggingOptionsHandler)
  .route('/', violationEventsStartTimeEndTimeHandler)
  .route('/', violationsHandler)

export default app
