import { Hono } from 'hono'
import {
  post20130401KeysigningkeyHostedZoneIdNameActivateHandler,
  post20130401HostedzoneIdAssociatevpcHandler,
  get20130401CidrcollectionCidrCollectionIdHandler,
  post20130401CidrcollectionCidrCollectionIdHandler,
  delete20130401CidrcollectionCidrCollectionIdHandler,
  post20130401HostedzoneIdRrsetIndexHandler,
  get20130401TagsResourceTypeResourceIdHandler,
  post20130401TagsResourceTypeResourceIdHandler,
  get20130401CidrcollectionHandler,
  post20130401CidrcollectionHandler,
  get20130401HealthcheckHandler,
  post20130401HealthcheckHandler,
  get20130401HostedzoneHandler,
  post20130401HostedzoneHandler,
  post20130401KeysigningkeyHandler,
  get20130401QueryloggingconfigHandler,
  post20130401QueryloggingconfigHandler,
  get20130401DelegationsetHandler,
  post20130401DelegationsetHandler,
  post20130401TrafficpolicyHandler,
  post20130401TrafficpolicyinstanceHandler,
  post20130401TrafficpolicyIdHandler,
  get20130401HostedzoneIdAuthorizevpcassociationHandler,
  post20130401HostedzoneIdAuthorizevpcassociationHandler,
  post20130401KeysigningkeyHostedZoneIdNameDeactivateHandler,
  get20130401HealthcheckHealthCheckIdHandler,
  post20130401HealthcheckHealthCheckIdHandler,
  delete20130401HealthcheckHealthCheckIdHandler,
  get20130401HostedzoneIdHandler,
  post20130401HostedzoneIdHandler,
  delete20130401HostedzoneIdHandler,
  delete20130401KeysigningkeyHostedZoneIdNameHandler,
  get20130401QueryloggingconfigIdHandler,
  delete20130401QueryloggingconfigIdHandler,
  get20130401DelegationsetIdHandler,
  delete20130401DelegationsetIdHandler,
  get20130401TrafficpolicyIdVersionHandler,
  post20130401TrafficpolicyIdVersionHandler,
  delete20130401TrafficpolicyIdVersionHandler,
  get20130401TrafficpolicyinstanceIdHandler,
  post20130401TrafficpolicyinstanceIdHandler,
  delete20130401TrafficpolicyinstanceIdHandler,
  post20130401HostedzoneIdDeauthorizevpcassociationHandler,
  post20130401HostedzoneIdDisableDnssecHandler,
  post20130401HostedzoneIdDisassociatevpcHandler,
  post20130401HostedzoneIdEnableDnssecHandler,
  get20130401AccountlimitTypeHandler,
  get20130401ChangeIdHandler,
  get20130401CheckeriprangesHandler,
  get20130401HostedzoneIdDnssecHandler,
  get20130401GeolocationHandler,
  get20130401HealthcheckcountHandler,
  get20130401HealthcheckHealthCheckIdLastfailurereasonHandler,
  get20130401HealthcheckHealthCheckIdStatusHandler,
  get20130401HostedzonecountHandler,
  get20130401HostedzonelimitIdTypeHandler,
  get20130401ReusabledelegationsetlimitIdTypeHandler,
  get20130401TrafficpolicyinstancecountHandler,
  get20130401CidrcollectionCidrCollectionIdCidrblocksHandler,
  get20130401GeolocationsHandler,
  get20130401HostedzonesbynameHandler,
  get20130401HostedzonesbyvpcVpcidVpcregionHandler,
  get20130401HostedzoneIdRrsetHandler,
  post20130401TagsResourceTypeHandler,
  get20130401TrafficpoliciesHandler,
  get20130401TrafficpolicyinstancesHandler,
  get20130401TrafficpolicyinstancesHostedzoneIdHandler,
  get20130401TrafficpolicyinstancesTrafficpolicyIdVersionHandler,
  get20130401TrafficpoliciesIdVersionsHandler,
  get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeHandler,
} from '../routes'

export const _20130401Handler = new Hono()
  .post(
    '/2013-04-01/keysigningkey/:HostedZoneId/:Name/activate',
    post20130401KeysigningkeyHostedZoneIdNameActivateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/hostedzone/:Id/associatevpc',
    post20130401HostedzoneIdAssociatevpcHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/cidrcollection/:CidrCollectionId',
    get20130401CidrcollectionCidrCollectionIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/cidrcollection/:CidrCollectionId',
    post20130401CidrcollectionCidrCollectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2013-04-01/cidrcollection/:CidrCollectionId',
    delete20130401CidrcollectionCidrCollectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/hostedzone/:Id/rrset/',
    post20130401HostedzoneIdRrsetIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/tags/:ResourceType/:ResourceId',
    get20130401TagsResourceTypeResourceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/tags/:ResourceType/:ResourceId',
    post20130401TagsResourceTypeResourceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/cidrcollection',
    get20130401CidrcollectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/cidrcollection',
    post20130401CidrcollectionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/healthcheck',
    get20130401HealthcheckHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/healthcheck',
    post20130401HealthcheckHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/hostedzone',
    get20130401HostedzoneHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/hostedzone',
    post20130401HostedzoneHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/keysigningkey',
    post20130401KeysigningkeyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/queryloggingconfig',
    get20130401QueryloggingconfigHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/queryloggingconfig',
    post20130401QueryloggingconfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/delegationset',
    get20130401DelegationsetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/delegationset',
    post20130401DelegationsetHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/trafficpolicy',
    post20130401TrafficpolicyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/trafficpolicyinstance',
    post20130401TrafficpolicyinstanceHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/trafficpolicy/:Id',
    post20130401TrafficpolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/hostedzone/:Id/authorizevpcassociation',
    get20130401HostedzoneIdAuthorizevpcassociationHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2013-04-01/hostedzone/:Id/authorizevpcassociation',
    post20130401HostedzoneIdAuthorizevpcassociationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/keysigningkey/:HostedZoneId/:Name/deactivate',
    post20130401KeysigningkeyHostedZoneIdNameDeactivateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/healthcheck/:HealthCheckId',
    get20130401HealthcheckHealthCheckIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/healthcheck/:HealthCheckId',
    post20130401HealthcheckHealthCheckIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2013-04-01/healthcheck/:HealthCheckId',
    delete20130401HealthcheckHealthCheckIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/hostedzone/:Id',
    get20130401HostedzoneIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/hostedzone/:Id',
    post20130401HostedzoneIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2013-04-01/hostedzone/:Id',
    delete20130401HostedzoneIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2013-04-01/keysigningkey/:HostedZoneId/:Name',
    delete20130401KeysigningkeyHostedZoneIdNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/queryloggingconfig/:Id',
    get20130401QueryloggingconfigIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2013-04-01/queryloggingconfig/:Id',
    delete20130401QueryloggingconfigIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/delegationset/:Id',
    get20130401DelegationsetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2013-04-01/delegationset/:Id',
    delete20130401DelegationsetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/trafficpolicy/:Id/:Version',
    get20130401TrafficpolicyIdVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/trafficpolicy/:Id/:Version',
    post20130401TrafficpolicyIdVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2013-04-01/trafficpolicy/:Id/:Version',
    delete20130401TrafficpolicyIdVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/trafficpolicyinstance/:Id',
    get20130401TrafficpolicyinstanceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/trafficpolicyinstance/:Id',
    post20130401TrafficpolicyinstanceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2013-04-01/trafficpolicyinstance/:Id',
    delete20130401TrafficpolicyinstanceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/hostedzone/:Id/deauthorizevpcassociation',
    post20130401HostedzoneIdDeauthorizevpcassociationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/hostedzone/:Id/disable-dnssec',
    post20130401HostedzoneIdDisableDnssecHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/hostedzone/:Id/disassociatevpc',
    post20130401HostedzoneIdDisassociatevpcHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/hostedzone/:Id/enable-dnssec',
    post20130401HostedzoneIdEnableDnssecHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/accountlimit/:Type',
    get20130401AccountlimitTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/change/:Id',
    get20130401ChangeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/checkeripranges',
    get20130401CheckeriprangesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/hostedzone/:Id/dnssec',
    get20130401HostedzoneIdDnssecHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/geolocation',
    get20130401GeolocationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/healthcheckcount',
    get20130401HealthcheckcountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/healthcheck/:HealthCheckId/lastfailurereason',
    get20130401HealthcheckHealthCheckIdLastfailurereasonHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/healthcheck/:HealthCheckId/status',
    get20130401HealthcheckHealthCheckIdStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/hostedzonecount',
    get20130401HostedzonecountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/hostedzonelimit/:Id/:Type',
    get20130401HostedzonelimitIdTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/reusabledelegationsetlimit/:Id/:Type',
    get20130401ReusabledelegationsetlimitIdTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/trafficpolicyinstancecount',
    get20130401TrafficpolicyinstancecountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/cidrcollection/:CidrCollectionId/cidrblocks',
    get20130401CidrcollectionCidrCollectionIdCidrblocksHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2013-04-01/geolocations',
    get20130401GeolocationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/hostedzonesbyname',
    get20130401HostedzonesbynameHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/hostedzonesbyvpc#vpcid&vpcregion',
    get20130401HostedzonesbyvpcVpcidVpcregionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/hostedzone/:Id/rrset',
    get20130401HostedzoneIdRrsetHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2013-04-01/tags/:ResourceType',
    post20130401TagsResourceTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/trafficpolicies',
    get20130401TrafficpoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/trafficpolicyinstances',
    get20130401TrafficpolicyinstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/trafficpolicyinstances/hostedzone#id',
    get20130401TrafficpolicyinstancesHostedzoneIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/trafficpolicyinstances/trafficpolicy#id&version',
    get20130401TrafficpolicyinstancesTrafficpolicyIdVersionHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2013-04-01/trafficpolicies/:Id/versions',
    get20130401TrafficpoliciesIdVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2013-04-01/testdnsanswer#hostedzoneid&recordname&recordtype',
    get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
