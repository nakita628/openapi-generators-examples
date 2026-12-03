import { Hono } from 'hono'
import {
  postV1RepositoryExternalConnectionDomainRepositoryExternalConnectionHandler,
  deleteV1RepositoryExternalConnectionDomainRepositoryExternalConnectionHandler,
  postV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackageHandler,
  getV1DomainDomainHandler,
  postV1DomainDomainHandler,
  deleteV1DomainDomainHandler,
  getV1RepositoryDomainRepositoryHandler,
  putV1RepositoryDomainRepositoryHandler,
  postV1RepositoryDomainRepositoryHandler,
  deleteV1RepositoryDomainRepositoryHandler,
  getV1DomainPermissionsPolicyDomainHandler,
  deleteV1DomainPermissionsPolicyDomainHandler,
  getV1PackageDomainRepositoryFormatPackageHandler,
  postV1PackageDomainRepositoryFormatPackageHandler,
  deleteV1PackageDomainRepositoryFormatPackageHandler,
  postV1PackageVersionsDeleteDomainRepositoryFormatPackageHandler,
  deleteV1RepositoryPermissionsPoliciesDomainRepositoryHandler,
  getV1PackageVersionDomainRepositoryFormatPackageVersionHandler,
  postV1PackageVersionsDisposeDomainRepositoryFormatPackageHandler,
  postV1AuthorizationTokenDomainHandler,
  getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetHandler,
  getV1PackageVersionReadmeDomainRepositoryFormatPackageVersionHandler,
  getV1RepositoryEndpointDomainRepositoryFormatHandler,
  getV1RepositoryPermissionsPolicyDomainRepositoryHandler,
  putV1RepositoryPermissionsPolicyDomainRepositoryHandler,
  postV1DomainsHandler,
  postV1PackageVersionAssetsDomainRepositoryFormatPackageVersionHandler,
  postV1PackageVersionDependenciesDomainRepositoryFormatPackageVersionHandler,
  postV1PackageVersionsDomainRepositoryFormatPackageHandler,
  postV1PackagesDomainRepositoryHandler,
  postV1RepositoriesHandler,
  postV1DomainRepositoriesDomainHandler,
  postV1TagsResourceArnHandler,
  postV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256Handler,
  putV1DomainPermissionsPolicyHandler,
  postV1TagResourceArnHandler,
  postV1UntagResourceArnHandler,
  postV1PackageVersionsUpdateStatusDomainRepositoryFormatPackageHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/repository/external-connection#domain&repository&external-connection',
    postV1RepositoryExternalConnectionDomainRepositoryExternalConnectionHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/repository/external-connection#domain&repository&external-connection',
    deleteV1RepositoryExternalConnectionDomainRepositoryExternalConnectionHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/package/versions/copy#domain&source-repository&destination-repository&format&package',
    postV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackageHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/domain#domain',
    getV1DomainDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domain#domain',
    postV1DomainDomainHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/domain#domain',
    deleteV1DomainDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/repository#domain&repository',
    getV1RepositoryDomainRepositoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/repository#domain&repository',
    putV1RepositoryDomainRepositoryHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/repository#domain&repository',
    postV1RepositoryDomainRepositoryHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/repository#domain&repository',
    deleteV1RepositoryDomainRepositoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/domain/permissions/policy#domain',
    getV1DomainPermissionsPolicyDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/domain/permissions/policy#domain',
    deleteV1DomainPermissionsPolicyDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/package#domain&repository&format&package',
    getV1PackageDomainRepositoryFormatPackageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/package#domain&repository&format&package',
    postV1PackageDomainRepositoryFormatPackageHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/package#domain&repository&format&package',
    deleteV1PackageDomainRepositoryFormatPackageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/package/versions/delete#domain&repository&format&package',
    postV1PackageVersionsDeleteDomainRepositoryFormatPackageHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/repository/permissions/policies#domain&repository',
    deleteV1RepositoryPermissionsPoliciesDomainRepositoryHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/package/version#domain&repository&format&package&version',
    getV1PackageVersionDomainRepositoryFormatPackageVersionHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/package/versions/dispose#domain&repository&format&package',
    postV1PackageVersionsDisposeDomainRepositoryFormatPackageHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/authorization-token#domain',
    postV1AuthorizationTokenDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/package/version/asset#domain&repository&format&package&version&asset',
    getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/package/version/readme#domain&repository&format&package&version',
    getV1PackageVersionReadmeDomainRepositoryFormatPackageVersionHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/repository/endpoint#domain&repository&format',
    getV1RepositoryEndpointDomainRepositoryFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/repository/permissions/policy#domain&repository',
    getV1RepositoryPermissionsPolicyDomainRepositoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/repository/permissions/policy#domain&repository',
    putV1RepositoryPermissionsPolicyDomainRepositoryHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/domains',
    postV1DomainsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/package/version/assets#domain&repository&format&package&version',
    postV1PackageVersionAssetsDomainRepositoryFormatPackageVersionHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/package/version/dependencies#domain&repository&format&package&version',
    postV1PackageVersionDependenciesDomainRepositoryFormatPackageVersionHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/package/versions#domain&repository&format&package',
    postV1PackageVersionsDomainRepositoryFormatPackageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/packages#domain&repository',
    postV1PackagesDomainRepositoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/repositories',
    postV1RepositoriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/domain/repositories#domain',
    postV1DomainRepositoriesDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tags#resourceArn',
    postV1TagsResourceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/package/version/publish#domain&repository&format&package&version&asset&x-amz-content-sha256',
    postV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256Handler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/domain/permissions/policy',
    putV1DomainPermissionsPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tag#resourceArn',
    postV1TagResourceArnHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/untag#resourceArn',
    postV1UntagResourceArnHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/package/versions/update_status#domain&repository&format&package',
    postV1PackageVersionsUpdateStatusDomainRepositoryFormatPackageHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
