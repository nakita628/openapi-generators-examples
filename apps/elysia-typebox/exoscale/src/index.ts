import { Elysia } from 'elysia'
import { loadBalancer } from './modules/loadBalancer'
import { dbaasExternalEndpointOpensearch } from './modules/dbaasExternalEndpointOpensearch'
import { dbaasOpensearch } from './modules/dbaasOpensearch'
import { dbaasValkey } from './modules/dbaasValkey'
import { reverseDns } from './modules/reverseDns'
import { antiAffinityGroup } from './modules/antiAffinityGroup'
import { usageReport } from './modules/usageReport'
import { event } from './modules/event'
import { securityGroup } from './modules/securityGroup'
import { dbaasGrafana } from './modules/dbaasGrafana'
import { kmsKey } from './modules/kmsKey'
import { dbaasPostgres } from './modules/dbaasPostgres'
import { dbaasMysql } from './modules/dbaasMysql'
import { ai } from './modules/ai'
import { iamRole } from './modules/iamRole'
import { vpc } from './modules/vpc'
import { dbaasThanos } from './modules/dbaasThanos'
import { dbaasExternalEndpointElasticsearch } from './modules/dbaasExternalEndpointElasticsearch'
import { dbaasServiceType } from './modules/dbaasServiceType'
import { instanceType } from './modules/instanceType'
import { dbaasClickhouse } from './modules/dbaasClickhouse'
import { sksTemplate } from './modules/sksTemplate'
import { dbaasService } from './modules/dbaasService'
import { elasticIp } from './modules/elasticIp'
import { zone } from './modules/zone'
import { instancePool } from './modules/instancePool'
import { dbaasExternalEndpointRsyslog } from './modules/dbaasExternalEndpointRsyslog'
import { sksClusterKubeconfig } from './modules/sksClusterKubeconfig'
import { dnsDomain } from './modules/dnsDomain'
import { dbaasCaCertificate } from './modules/dbaasCaCertificate'
import { dbaasSettingsGrafana } from './modules/dbaasSettingsGrafana'
import { environmentalImpact } from './modules/environmentalImpact'
import { deployTarget } from './modules/deployTarget'
import { liveBalance } from './modules/liveBalance'
import { dbaasKafka } from './modules/dbaasKafka'
import { sksCluster } from './modules/sksCluster'
import { blockStorageSnapshot } from './modules/blockStorageSnapshot'
import { dbaasExternalIntegrations } from './modules/dbaasExternalIntegrations'
import { dbaasExternalIntegration } from './modules/dbaasExternalIntegration'
import { dbaasExternalEndpointTypes } from './modules/dbaasExternalEndpointTypes'
import { privateNetwork } from './modules/privateNetwork'
import { organization } from './modules/organization'
import { quota } from './modules/quota'
import { sksClusterDeprecatedResources } from './modules/sksClusterDeprecatedResources'
import { blockStorage } from './modules/blockStorage'
import { dbaasExternalEndpointPrometheus } from './modules/dbaasExternalEndpointPrometheus'
import { apiKey } from './modules/apiKey'
import { dbaasExternalIntegrationSettingsDatadog } from './modules/dbaasExternalIntegrationSettingsDatadog'
import { snapshot } from './modules/snapshot'
import { dbaasSettingsMysql } from './modules/dbaasSettingsMysql'
import { dbaasSettingsValkey } from './modules/dbaasSettingsValkey'
import { dbaasSettingsThanos } from './modules/dbaasSettingsThanos'
import { dbaasSettingsClickhouse } from './modules/dbaasSettingsClickhouse'
import { dbaasIntegrationTypes } from './modules/dbaasIntegrationTypes'
import { envImpact } from './modules/envImpact'
import { instance } from './modules/instance'
import { operation } from './modules/operation'
import { iamOrganizationPolicy } from './modules/iamOrganizationPolicy'
import { dbaasServiceLogs } from './modules/dbaasServiceLogs'
import { template } from './modules/template'
import { user } from './modules/user'
import { dbaasExternalEndpointDatadog } from './modules/dbaasExternalEndpointDatadog'
import { sosBucketsUsage } from './modules/sosBucketsUsage'
import { sshKey } from './modules/sshKey'
import { dbaasServiceMetrics } from './modules/dbaasServiceMetrics'
import { dbaasTaskMigrationCheck } from './modules/dbaasTaskMigrationCheck'
import { console } from './modules/console'
import { dbaasIntegration } from './modules/dbaasIntegration'
import { dbaasIntegrationSettings } from './modules/dbaasIntegrationSettings'
import { dbaasSettingsPg } from './modules/dbaasSettingsPg'
import { dbaasExternalEndpoints } from './modules/dbaasExternalEndpoints'
import { dbaasMigrationStatus } from './modules/dbaasMigrationStatus'
import { dbaasSettingsKafka } from './modules/dbaasSettingsKafka'
import { iamOrganizationPolicyReset } from './modules/iamOrganizationPolicyReset'
import { dbaasSettingsOpensearch } from './modules/dbaasSettingsOpensearch'
import { dbaasExternalEndpoint } from './modules/dbaasExternalEndpoint'
import { dbaasTask } from './modules/dbaasTask'
import { sos } from './modules/sos'
import { sksClusterVersion } from './modules/sksClusterVersion'

export const app = new Elysia()
  .use(loadBalancer)
  .use(dbaasExternalEndpointOpensearch)
  .use(dbaasOpensearch)
  .use(dbaasValkey)
  .use(reverseDns)
  .use(antiAffinityGroup)
  .use(usageReport)
  .use(event)
  .use(securityGroup)
  .use(dbaasGrafana)
  .use(kmsKey)
  .use(dbaasPostgres)
  .use(dbaasMysql)
  .use(ai)
  .use(iamRole)
  .use(vpc)
  .use(dbaasThanos)
  .use(dbaasExternalEndpointElasticsearch)
  .use(dbaasServiceType)
  .use(instanceType)
  .use(dbaasClickhouse)
  .use(sksTemplate)
  .use(dbaasService)
  .use(elasticIp)
  .use(zone)
  .use(instancePool)
  .use(dbaasExternalEndpointRsyslog)
  .use(sksClusterKubeconfig)
  .use(dnsDomain)
  .use(dbaasCaCertificate)
  .use(dbaasSettingsGrafana)
  .use(environmentalImpact)
  .use(deployTarget)
  .use(liveBalance)
  .use(dbaasKafka)
  .use(sksCluster)
  .use(blockStorageSnapshot)
  .use(dbaasExternalIntegrations)
  .use(dbaasExternalIntegration)
  .use(dbaasExternalEndpointTypes)
  .use(privateNetwork)
  .use(organization)
  .use(quota)
  .use(sksClusterDeprecatedResources)
  .use(blockStorage)
  .use(dbaasExternalEndpointPrometheus)
  .use(apiKey)
  .use(dbaasExternalIntegrationSettingsDatadog)
  .use(snapshot)
  .use(dbaasSettingsMysql)
  .use(dbaasSettingsValkey)
  .use(dbaasSettingsThanos)
  .use(dbaasSettingsClickhouse)
  .use(dbaasIntegrationTypes)
  .use(envImpact)
  .use(instance)
  .use(operation)
  .use(iamOrganizationPolicy)
  .use(dbaasServiceLogs)
  .use(template)
  .use(user)
  .use(dbaasExternalEndpointDatadog)
  .use(sosBucketsUsage)
  .use(sshKey)
  .use(dbaasServiceMetrics)
  .use(dbaasTaskMigrationCheck)
  .use(console)
  .use(dbaasIntegration)
  .use(dbaasIntegrationSettings)
  .use(dbaasSettingsPg)
  .use(dbaasExternalEndpoints)
  .use(dbaasMigrationStatus)
  .use(dbaasSettingsKafka)
  .use(iamOrganizationPolicyReset)
  .use(dbaasSettingsOpensearch)
  .use(dbaasExternalEndpoint)
  .use(dbaasTask)
  .use(sos)
  .use(sksClusterVersion)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
