import { Hono } from 'hono'
import {
  aiHandler,
  antiAffinityGroupHandler,
  apiKeyHandler,
  blockStorageHandler,
  blockStorageSnapshotHandler,
  consoleHandler,
  dbaasCaCertificateHandler,
  dbaasClickhouseHandler,
  dbaasExternalEndpointHandler,
  dbaasExternalEndpointDatadogHandler,
  dbaasExternalEndpointElasticsearchHandler,
  dbaasExternalEndpointOpensearchHandler,
  dbaasExternalEndpointPrometheusHandler,
  dbaasExternalEndpointRsyslogHandler,
  dbaasExternalEndpointTypesHandler,
  dbaasExternalEndpointsHandler,
  dbaasExternalIntegrationHandler,
  dbaasExternalIntegrationSettingsDatadogHandler,
  dbaasExternalIntegrationsHandler,
  dbaasGrafanaHandler,
  dbaasIntegrationHandler,
  dbaasIntegrationSettingsHandler,
  dbaasIntegrationTypesHandler,
  dbaasKafkaHandler,
  dbaasMigrationStatusHandler,
  dbaasMysqlHandler,
  dbaasOpensearchHandler,
  dbaasPostgresHandler,
  dbaasServiceHandler,
  dbaasServiceLogsHandler,
  dbaasServiceMetricsHandler,
  dbaasServiceTypeHandler,
  dbaasSettingsClickhouseHandler,
  dbaasSettingsGrafanaHandler,
  dbaasSettingsKafkaHandler,
  dbaasSettingsMysqlHandler,
  dbaasSettingsOpensearchHandler,
  dbaasSettingsPgHandler,
  dbaasSettingsThanosHandler,
  dbaasSettingsValkeyHandler,
  dbaasTaskHandler,
  dbaasTaskMigrationCheckHandler,
  dbaasThanosHandler,
  dbaasValkeyHandler,
  deployTargetHandler,
  dnsDomainHandler,
  elasticIpHandler,
  envImpactHandler,
  environmentalImpactHandler,
  eventHandler,
  iamOrganizationPolicyHandler,
  iamOrganizationPolicyResetHandler,
  iamRoleHandler,
  instanceHandler,
  instancePoolHandler,
  instanceTypeHandler,
  kmsKeyHandler,
  liveBalanceHandler,
  loadBalancerHandler,
  operationHandler,
  organizationHandler,
  privateNetworkHandler,
  quotaHandler,
  reverseDnsHandler,
  securityGroupHandler,
  sksClusterHandler,
  sksClusterDeprecatedResourcesHandler,
  sksClusterKubeconfigHandler,
  sksClusterVersionHandler,
  sksTemplateHandler,
  snapshotHandler,
  sosHandler,
  sosBucketsUsageHandler,
  sshKeyHandler,
  templateHandler,
  usageReportHandler,
  userHandler,
  vpcHandler,
  zoneHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', aiHandler)
  .route('/', antiAffinityGroupHandler)
  .route('/', apiKeyHandler)
  .route('/', blockStorageHandler)
  .route('/', blockStorageSnapshotHandler)
  .route('/', consoleHandler)
  .route('/', dbaasCaCertificateHandler)
  .route('/', dbaasClickhouseHandler)
  .route('/', dbaasExternalEndpointHandler)
  .route('/', dbaasExternalEndpointDatadogHandler)
  .route('/', dbaasExternalEndpointElasticsearchHandler)
  .route('/', dbaasExternalEndpointOpensearchHandler)
  .route('/', dbaasExternalEndpointPrometheusHandler)
  .route('/', dbaasExternalEndpointRsyslogHandler)
  .route('/', dbaasExternalEndpointTypesHandler)
  .route('/', dbaasExternalEndpointsHandler)
  .route('/', dbaasExternalIntegrationHandler)
  .route('/', dbaasExternalIntegrationSettingsDatadogHandler)
  .route('/', dbaasExternalIntegrationsHandler)
  .route('/', dbaasGrafanaHandler)
  .route('/', dbaasIntegrationHandler)
  .route('/', dbaasIntegrationSettingsHandler)
  .route('/', dbaasIntegrationTypesHandler)
  .route('/', dbaasKafkaHandler)
  .route('/', dbaasMigrationStatusHandler)
  .route('/', dbaasMysqlHandler)
  .route('/', dbaasOpensearchHandler)
  .route('/', dbaasPostgresHandler)
  .route('/', dbaasServiceHandler)
  .route('/', dbaasServiceLogsHandler)
  .route('/', dbaasServiceMetricsHandler)
  .route('/', dbaasServiceTypeHandler)
  .route('/', dbaasSettingsClickhouseHandler)
  .route('/', dbaasSettingsGrafanaHandler)
  .route('/', dbaasSettingsKafkaHandler)
  .route('/', dbaasSettingsMysqlHandler)
  .route('/', dbaasSettingsOpensearchHandler)
  .route('/', dbaasSettingsPgHandler)
  .route('/', dbaasSettingsThanosHandler)
  .route('/', dbaasSettingsValkeyHandler)
  .route('/', dbaasTaskHandler)
  .route('/', dbaasTaskMigrationCheckHandler)
  .route('/', dbaasThanosHandler)
  .route('/', dbaasValkeyHandler)
  .route('/', deployTargetHandler)
  .route('/', dnsDomainHandler)
  .route('/', elasticIpHandler)
  .route('/', envImpactHandler)
  .route('/', environmentalImpactHandler)
  .route('/', eventHandler)
  .route('/', iamOrganizationPolicyHandler)
  .route('/', iamRoleHandler)
  .route('/', instanceHandler)
  .route('/', instancePoolHandler)
  .route('/', instanceTypeHandler)
  .route('/', kmsKeyHandler)
  .route('/', liveBalanceHandler)
  .route('/', loadBalancerHandler)
  .route('/', operationHandler)
  .route('/', organizationHandler)
  .route('/', privateNetworkHandler)
  .route('/', quotaHandler)
  .route('/', reverseDnsHandler)
  .route('/', securityGroupHandler)
  .route('/', sksClusterHandler)
  .route('/', sksClusterDeprecatedResourcesHandler)
  .route('/', sksClusterKubeconfigHandler)
  .route('/', sksClusterVersionHandler)
  .route('/', sksTemplateHandler)
  .route('/', snapshotHandler)
  .route('/', sosHandler)
  .route('/', sosBucketsUsageHandler)
  .route('/', sshKeyHandler)
  .route('/', templateHandler)
  .route('/', usageReportHandler)
  .route('/', userHandler)
  .route('/', vpcHandler)
  .route('/', zoneHandler)
  .route('/', iamOrganizationPolicyResetHandler)

export default app
