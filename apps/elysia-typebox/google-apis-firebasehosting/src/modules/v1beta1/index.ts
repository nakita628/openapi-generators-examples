import { Elysia } from 'elysia'
import {
  ActingUserSchema,
  CertDnsChallengeSchema,
  CertHttpChallengeSchema,
  ChannelSchema,
  CloneVersionRequestSchema,
  CloudRunRewriteSchema,
  DomainSchema,
  DomainProvisioningSchema,
  DomainRedirectSchema,
  EmptySchema,
  HeaderSchema,
  I18nConfigSchema,
  ListChannelsResponseSchema,
  ListDomainsResponseSchema,
  ListReleasesResponseSchema,
  ListSitesResponseSchema,
  ListVersionFilesResponseSchema,
  ListVersionsResponseSchema,
  OperationSchema,
  PathFilterSchema,
  RedirectSchema,
  ReleaseSchema,
  RewriteSchema,
  ServingConfigSchema,
  SiteSchema,
  StatusSchema,
  VersionSchema,
  VersionFileSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    ActingUser: ActingUserSchema,
    CertDnsChallenge: CertDnsChallengeSchema,
    CertHttpChallenge: CertHttpChallengeSchema,
    Channel: ChannelSchema,
    CloneVersionRequest: CloneVersionRequestSchema,
    CloudRunRewrite: CloudRunRewriteSchema,
    Domain: DomainSchema,
    DomainProvisioning: DomainProvisioningSchema,
    DomainRedirect: DomainRedirectSchema,
    Empty: EmptySchema,
    Header: HeaderSchema,
    I18nConfig: I18nConfigSchema,
    ListChannelsResponse: ListChannelsResponseSchema,
    ListDomainsResponse: ListDomainsResponseSchema,
    ListReleasesResponse: ListReleasesResponseSchema,
    ListSitesResponse: ListSitesResponseSchema,
    ListVersionFilesResponse: ListVersionFilesResponseSchema,
    ListVersionsResponse: ListVersionsResponseSchema,
    Operation: OperationSchema,
    PathFilter: PathFilterSchema,
    Redirect: RedirectSchema,
    Release: ReleaseSchema,
    Rewrite: RewriteSchema,
    ServingConfig: ServingConfigSchema,
    Site: SiteSchema,
    Status: StatusSchema,
    Version: VersionSchema,
    VersionFile: VersionFileSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesVersionsGetParams,
    query: V1beta1Model.firebasehostingSitesVersionsGetQuery,
    response: { 200: 'Version' },
    detail: {
      tags: ['sites'],
      description:
        'Get the specified version that has been created for the specified site. This can include versions that were created for the default `live` channel or for any active preview channels for the specified site.',
      operationId: 'firebasehosting.sites.versions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .put('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesDomainsUpdateParams,
    query: V1beta1Model.firebasehostingSitesDomainsUpdateQuery,
    body: 'Domain',
    response: { 200: 'Domain' },
    detail: {
      tags: ['sites'],
      description:
        'Updates the specified domain mapping, creating the mapping as if it does not exist.',
      operationId: 'firebasehosting.sites.domains.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesVersionsDeleteParams,
    query: V1beta1Model.firebasehostingSitesVersionsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['sites'],
      description: 'Deletes the specified version.',
      operationId: 'firebasehosting.sites.versions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesVersionsPatchParams,
    query: V1beta1Model.firebasehostingSitesVersionsPatchQuery,
    body: 'Version',
    response: { 200: 'Version' },
    detail: {
      tags: ['sites'],
      description:
        ' Updates the specified metadata for the specified version. This method will fail with `FAILED_PRECONDITION` in the event of an invalid state transition. The supported [state](../sites.versions#versionstatus) transitions for a version are from `CREATED` to `FINALIZED`. Use [`DeleteVersion`](delete) to set the status of a version to `DELETED`.',
      operationId: 'firebasehosting.sites.versions.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesChannelsListParams,
    query: V1beta1Model.firebasehostingSitesChannelsListQuery,
    response: { 200: 'ListChannelsResponse' },
    detail: {
      tags: ['sites'],
      description:
        'Lists the channels for the specified site. All sites have a default `live` channel.',
      operationId: 'firebasehosting.sites.channels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/channels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesChannelsCreateParams,
    query: V1beta1Model.firebasehostingSitesChannelsCreateQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['sites'],
      description: 'Creates a new channel in the specified site.',
      operationId: 'firebasehosting.sites.channels.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/domains', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesDomainsListParams,
    query: V1beta1Model.firebasehostingSitesDomainsListQuery,
    response: { 200: 'ListDomainsResponse' },
    detail: {
      tags: ['sites'],
      description: 'Lists the domains for the specified site.',
      operationId: 'firebasehosting.sites.domains.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/domains', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesDomainsCreateParams,
    query: V1beta1Model.firebasehostingSitesDomainsCreateQuery,
    body: 'Domain',
    response: { 200: 'Domain' },
    detail: {
      tags: ['sites'],
      description: 'Creates a domain mapping on the specified site.',
      operationId: 'firebasehosting.sites.domains.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesVersionsFilesListParams,
    query: V1beta1Model.firebasehostingSitesVersionsFilesListQuery,
    response: { 200: 'ListVersionFilesResponse' },
    detail: {
      tags: ['sites'],
      description: 'Lists the remaining files to be uploaded for the specified version.',
      operationId: 'firebasehosting.sites.versions.files.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/releases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesReleasesListParams,
    query: V1beta1Model.firebasehostingSitesReleasesListQuery,
    response: { 200: 'ListReleasesResponse' },
    detail: {
      tags: ['sites'],
      description:
        'Lists the releases that have been created for the specified site or channel. When used to list releases for a site, this list includes releases for both the default `live` channel and any active preview channels for the specified site.',
      operationId: 'firebasehosting.sites.releases.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/releases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesReleasesCreateParams,
    query: V1beta1Model.firebasehostingSitesReleasesCreateQuery,
    body: 'Release',
    response: { 200: 'Release' },
    detail: {
      tags: ['sites'],
      description:
        'Creates a new release, which makes the content of the specified version actively display on the appropriate URL(s).',
      operationId: 'firebasehosting.sites.releases.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/sites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingProjectsSitesListParams,
    query: V1beta1Model.firebasehostingProjectsSitesListQuery,
    response: { 200: 'ListSitesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists each Hosting Site associated with the specified parent Firebase project.',
      operationId: 'firebasehosting.projects.sites.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/sites', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingProjectsSitesCreateParams,
    query: V1beta1Model.firebasehostingProjectsSitesCreateQuery,
    body: 'Site',
    response: { 200: 'Site' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new Hosting Site in the specified parent Firebase project. Note that Hosting sites can take several minutes to propagate through Firebase systems.',
      operationId: 'firebasehosting.projects.sites.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesVersionsListParams,
    query: V1beta1Model.firebasehostingSitesVersionsListQuery,
    response: { 200: 'ListVersionsResponse' },
    detail: {
      tags: ['sites'],
      description:
        'Lists the versions that have been created for the specified site. This list includes versions for both the default `live` channel and any active preview channels for the specified site.',
      operationId: 'firebasehosting.sites.versions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/versions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesVersionsCreateParams,
    query: V1beta1Model.firebasehostingSitesVersionsCreateQuery,
    body: 'Version',
    response: { 200: 'Version' },
    detail: {
      tags: ['sites'],
      description: 'Creates a new version for the specified site.',
      operationId: 'firebasehosting.sites.versions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/versions:clone', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.firebasehostingSitesVersionsCloneParams,
    query: V1beta1Model.firebasehostingSitesVersionsCloneQuery,
    body: 'CloneVersionRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['sites'],
      description:
        'Creates a new version on the specified target site using the content of the specified version.',
      operationId: 'firebasehosting.sites.versions.clone',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
