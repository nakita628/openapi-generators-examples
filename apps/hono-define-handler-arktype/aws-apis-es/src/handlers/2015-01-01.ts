import { Hono } from 'hono'
import {
  put20150101EsCcsInboundConnectionConnectionIdAcceptHandler,
  post20150101TagsHandler,
  post20150101PackagesAssociatePackageIDDomainNameHandler,
  post20150101EsDomainDomainNameAuthorizeVpcEndpointAccessHandler,
  post20150101EsServiceSoftwareUpdateCancelHandler,
  post20150101EsDomainHandler,
  post20150101EsCcsOutboundConnectionHandler,
  post20150101PackagesHandler,
  get20150101EsVpcEndpointsHandler,
  post20150101EsVpcEndpointsHandler,
  get20150101EsDomainDomainNameHandler,
  delete20150101EsDomainDomainNameHandler,
  delete20150101EsRoleHandler,
  delete20150101EsCcsInboundConnectionConnectionIdHandler,
  delete20150101EsCcsOutboundConnectionConnectionIdHandler,
  delete20150101PackagesPackageIDHandler,
  delete20150101EsVpcEndpointsVpcEndpointIdHandler,
  get20150101EsDomainDomainNameAutoTunesHandler,
  get20150101EsDomainDomainNameProgressHandler,
  get20150101EsDomainDomainNameConfigHandler,
  post20150101EsDomainDomainNameConfigHandler,
  post20150101EsDomainInfoHandler,
  get20150101EsInstanceTypeLimitsElasticsearchVersionInstanceTypeHandler,
  post20150101EsCcsInboundConnectionSearchHandler,
  post20150101EsCcsOutboundConnectionSearchHandler,
  post20150101PackagesDescribeHandler,
  get20150101EsReservedInstanceOfferingsHandler,
  get20150101EsReservedInstancesHandler,
  post20150101EsVpcEndpointsDescribeHandler,
  post20150101PackagesDissociatePackageIDDomainNameHandler,
  get20150101EsCompatibleVersionsHandler,
  get20150101PackagesPackageIDHistoryHandler,
  get20150101EsUpgradeDomainDomainNameHistoryHandler,
  get20150101EsUpgradeDomainDomainNameStatusHandler,
  get20150101DomainHandler,
  get20150101PackagesPackageIDDomainsHandler,
  get20150101EsInstanceTypesElasticsearchVersionHandler,
  get20150101EsVersionsHandler,
  get20150101DomainDomainNamePackagesHandler,
  get20150101TagsArnHandler,
  get20150101EsDomainDomainNameListVpcEndpointAccessHandler,
  get20150101EsDomainDomainNameVpcEndpointsHandler,
  post20150101EsPurchaseReservedInstanceOfferingHandler,
  put20150101EsCcsInboundConnectionConnectionIdRejectHandler,
  post20150101TagsRemovalHandler,
  post20150101EsDomainDomainNameRevokeVpcEndpointAccessHandler,
  post20150101EsServiceSoftwareUpdateStartHandler,
  post20150101PackagesUpdateHandler,
  post20150101EsVpcEndpointsUpdateHandler,
  post20150101EsUpgradeDomainHandler,
} from '../routes'

export const _20150101Handler = new Hono()
  .put(
    '/2015-01-01/es/ccs/inboundConnection/:ConnectionId/accept',
    put20150101EsCcsInboundConnectionConnectionIdAcceptHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/tags',
    post20150101TagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/packages/associate/:PackageID/:DomainName',
    post20150101PackagesAssociatePackageIDDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/authorizeVpcEndpointAccess',
    post20150101EsDomainDomainNameAuthorizeVpcEndpointAccessHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2015-01-01/es/serviceSoftwareUpdate/cancel',
    post20150101EsServiceSoftwareUpdateCancelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/es/domain',
    post20150101EsDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/es/ccs/outboundConnection',
    post20150101EsCcsOutboundConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/packages',
    post20150101PackagesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/es/vpcEndpoints',
    get20150101EsVpcEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/es/vpcEndpoints',
    post20150101EsVpcEndpointsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/es/domain/:DomainName',
    get20150101EsDomainDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-01-01/es/domain/:DomainName',
    delete20150101EsDomainDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-01-01/es/role',
    delete20150101EsRoleHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-01-01/es/ccs/inboundConnection/:ConnectionId',
    delete20150101EsCcsInboundConnectionConnectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-01-01/es/ccs/outboundConnection/:ConnectionId',
    delete20150101EsCcsOutboundConnectionConnectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-01-01/packages/:PackageID',
    delete20150101PackagesPackageIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-01-01/es/vpcEndpoints/:VpcEndpointId',
    delete20150101EsVpcEndpointsVpcEndpointIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/autoTunes',
    get20150101EsDomainDomainNameAutoTunesHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/progress',
    get20150101EsDomainDomainNameProgressHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/config',
    get20150101EsDomainDomainNameConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/config',
    post20150101EsDomainDomainNameConfigHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/es/domain-info',
    post20150101EsDomainInfoHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/es/instanceTypeLimits/:ElasticsearchVersion/:InstanceType',
    get20150101EsInstanceTypeLimitsElasticsearchVersionInstanceTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2015-01-01/es/ccs/inboundConnection/search',
    post20150101EsCcsInboundConnectionSearchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/es/ccs/outboundConnection/search',
    post20150101EsCcsOutboundConnectionSearchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/packages/describe',
    post20150101PackagesDescribeHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/es/reservedInstanceOfferings',
    get20150101EsReservedInstanceOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/es/reservedInstances',
    get20150101EsReservedInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/es/vpcEndpoints/describe',
    post20150101EsVpcEndpointsDescribeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/packages/dissociate/:PackageID/:DomainName',
    post20150101PackagesDissociatePackageIDDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/es/compatibleVersions',
    get20150101EsCompatibleVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/packages/:PackageID/history',
    get20150101PackagesPackageIDHistoryHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/es/upgradeDomain/:DomainName/history',
    get20150101EsUpgradeDomainDomainNameHistoryHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/es/upgradeDomain/:DomainName/status',
    get20150101EsUpgradeDomainDomainNameStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/domain',
    get20150101DomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/packages/:PackageID/domains',
    get20150101PackagesPackageIDDomainsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/es/instanceTypes/:ElasticsearchVersion',
    get20150101EsInstanceTypesElasticsearchVersionHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2015-01-01/es/versions',
    get20150101EsVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/domain/:DomainName/packages',
    get20150101DomainDomainNamePackagesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/tags/#arn',
    get20150101TagsArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/listVpcEndpointAccess',
    get20150101EsDomainDomainNameListVpcEndpointAccessHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/vpcEndpoints',
    get20150101EsDomainDomainNameVpcEndpointsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/es/purchaseReservedInstanceOffering',
    post20150101EsPurchaseReservedInstanceOfferingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2015-01-01/es/ccs/inboundConnection/:ConnectionId/reject',
    put20150101EsCcsInboundConnectionConnectionIdRejectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/tags-removal',
    post20150101TagsRemovalHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/revokeVpcEndpointAccess',
    post20150101EsDomainDomainNameRevokeVpcEndpointAccessHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2015-01-01/es/serviceSoftwareUpdate/start',
    post20150101EsServiceSoftwareUpdateStartHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/packages/update',
    post20150101PackagesUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/es/vpcEndpoints/update',
    post20150101EsVpcEndpointsUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-01-01/es/upgradeDomain',
    post20150101EsUpgradeDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
