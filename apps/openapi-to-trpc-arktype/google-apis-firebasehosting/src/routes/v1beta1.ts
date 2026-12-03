import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActingUserSchema,
  ChannelSchema,
  DomainProvisioningSchema,
  DomainRedirectSchema,
  DomainSchema,
  EmptySchema,
  ListChannelsResponseSchema,
  ListDomainsResponseSchema,
  ListReleasesResponseSchema,
  ListSitesResponseSchema,
  ListVersionFilesResponseSchema,
  ListVersionsResponseSchema,
  OperationSchema,
  PathFilterSchema,
  PopulateVersionFilesResponseSchema,
  ReleaseSchema,
  ServingConfigSchema,
  SiteSchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(VersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'domainName?': type('string').describe('Required. The domain name of the association.'),
        'domainRedirect?': DomainRedirectSchema.describe(
          'If set, the domain should redirect with the provided parameters.',
        ),
        'provisioning?': DomainProvisioningSchema.describe(
          'Output only. Information about the provisioning of certificates and the health of the DNS resolution for the domain.',
        ),
        'site?': type('string').describe('Required. The site name of the association.'),
        'status?': type(
          "'DOMAIN_STATUS_UNSPECIFIED' | 'DOMAIN_CHANGE_PENDING' | 'DOMAIN_ACTIVE' | 'DOMAIN_VERIFICATION_REQUIRED' | 'DOMAIN_VERIFICATION_LOST'",
        ).describe('Output only. Additional status of the domain association.'),
        'updateTime?': type('string').describe(
          'Output only. The time at which the domain was last updated.',
        ),
      }),
    )
    .output(DomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'config?': ServingConfigSchema.describe(
          'The configuration for the behavior of the site. This configuration exists in the [`firebase.json`](https://firebase.google.com/docs/cli/#the_firebasejson_file) file.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time at which the version was created.',
        ),
        'createUser?': ActingUserSchema.describe(
          'Output only. Identifies the user who created the version.',
        ),
        'deleteTime?': type('string').describe(
          'Output only. The time at which the version was `DELETED`.',
        ),
        'deleteUser?': ActingUserSchema.describe(
          'Output only. Identifies the user who `DELETED` the version.',
        ),
        'fileCount?': type('string').describe(
          'Output only. The total number of files associated with the version. This value is calculated after a version is `FINALIZED`.',
        ),
        'finalizeTime?': type('string').describe(
          'Output only. The time at which the version was `FINALIZED`.',
        ),
        'finalizeUser?': ActingUserSchema.describe(
          'Output only. Identifies the user who `FINALIZED` the version.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'The labels used for extra metadata and/or filtering.',
        ),
        'status?': type(
          "'VERSION_STATUS_UNSPECIFIED' | 'CREATED' | 'FINALIZED' | 'DELETED' | 'ABANDONED' | 'EXPIRED' | 'CLONING'",
        ).describe(
          'The deploy status of the version. For a successful deploy, call [`CreateVersion`](sites.versions/create) to make a new version (`CREATED` status), [upload all desired files](sites.versions/populateFiles) to the version, then [update](sites.versions/patch) the version to the `FINALIZED` status. Note that if you leave the version in the `CREATED` state for more than 12 hours, the system will automatically mark the version as `ABANDONED`. You can also change the status of a version to `DELETED` by calling [`DeleteVersion`](sites.versions/delete).',
        ),
        'versionBytes?': type('string').describe(
          'Output only. The total stored bytesize of the version. This value is calculated after a version is `FINALIZED`.',
        ),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentChannels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentChannels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'channelId?': 'string',
        'createTime?': type('string').describe(
          'Output only. The time at which the channel was created.',
        ),
        'expireTime?': type('string').describe(
          "The time at which the channel will be automatically deleted. If null, the channel will not be automatically deleted. This field is present in the output whether it's set directly or via the `ttl` field.",
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Text labels used for extra metadata and/or filtering.',
        ),
        'name?': type('string').describe(
          'The fully-qualified resource name for the channel, in the format: sites/ SITE_ID/channels/CHANNEL_ID',
        ),
        'release?': ReleaseSchema.describe(
          'Output only. The current release for the channel, if any.',
        ),
        'retainedReleaseCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of previous releases to retain on the channel for rollback or other purposes. Must be a number between 1-100. Defaults to 10 for new channels.',
        ),
        'ttl?': type('string').describe(
          'Input only. A time-to-live for this channel. Sets `expire_time` to the provided duration past the time of the request.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The time at which the channel was last updated.',
        ),
        'url?': type('string').describe(
          "Output only. The URL at which the content of this channel's current release can be viewed. This URL is a Firebase-provided subdomain of `web.app`. The content of this channel's current release can also be viewed at the Firebase-provided subdomain of `firebaseapp.com`. If this channel is the `live` channel for the Hosting site, then the content of this channel's current release can also be viewed at any connected custom domains.",
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentDomains: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListDomainsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentDomains: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'domainName?': type('string').describe('Required. The domain name of the association.'),
        'domainRedirect?': DomainRedirectSchema.describe(
          'If set, the domain should redirect with the provided parameters.',
        ),
        'provisioning?': DomainProvisioningSchema.describe(
          'Output only. Information about the provisioning of certificates and the health of the DNS resolution for the domain.',
        ),
        'site?': type('string').describe('Required. The site name of the association.'),
        'status?': type(
          "'DOMAIN_STATUS_UNSPECIFIED' | 'DOMAIN_CHANGE_PENDING' | 'DOMAIN_ACTIVE' | 'DOMAIN_VERIFICATION_REQUIRED' | 'DOMAIN_VERIFICATION_LOST'",
        ).describe('Output only. Additional status of the domain association.'),
        'updateTime?': type('string').describe(
          'Output only. The time at which the domain was last updated.',
        ),
      }),
    )
    .output(DomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentFiles: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'status?': "'STATUS_UNSPECIFIED' | 'EXPECTED' | 'ACTIVE'",
      }),
    )
    .output(ListVersionFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentReleases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListReleasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentReleases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'versionName?': 'string',
        'message?': type('string').describe(
          'The deploy description when the release was created. The value can be up to 512 characters.',
        ),
        'name?': type('string').describe(
          'Output only. The unique identifier for the release, in either of the following formats: - sites/SITE_ID/releases/RELEASE_ID - sites/SITE_ID/channels/CHANNEL_ID/releases/RELEASE_ID This name is provided in the response body when you call [`releases.create`](sites.releases/create) or [`channels.releases.create`](sites.channels.releases/create).',
        ),
        'releaseTime?': type('string').describe(
          'Output only. The time at which the version is set to be public.',
        ),
        'releaseUser?': ActingUserSchema.describe(
          'Output only. Identifies the user who created the release.',
        ),
        'type?': type("'TYPE_UNSPECIFIED' | 'DEPLOY' | 'ROLLBACK' | 'SITE_DISABLE'").describe(
          'Explains the reason for the release. Specify a value for this field only when creating a `SITE_DISABLE` type release.',
        ),
        'version?': VersionSchema.describe(
          'Output only. The configuration and content that was released.',
        ),
      }),
    )
    .output(ReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentSites: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListSitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentSites: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'siteId?': 'string',
        'appId?': type('string').describe(
          'Optional. The [ID of a Web App](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.webApps#WebApp.FIELDS.app_id) associated with the Hosting site.',
        ),
        'defaultUrl?': type('string').describe(
          'Output only. The default URL for the Hosting site.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. User-specified labels for the Hosting site.',
        ),
        'name?': type('string').describe(
          "Output only. The fully-qualified resource name of the Hosting site, in the format: projects/PROJECT_IDENTIFIER/sites/SITE_ID PROJECT_IDENTIFIER: the Firebase project's [`ProjectNumber`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510).",
        ),
        'type?': type("'TYPE_UNSPECIFIED' | 'DEFAULT_SITE' | 'USER_SITE'").describe(
          'Output only. The type of Hosting site. Every Firebase project has a `DEFAULT_SITE`, which is created when Hosting is provisioned for the project. All additional sites are `USER_SITE`.',
        ),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentVersions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentVersions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'sizeBytes?': 'string',
        'versionId?': 'string',
        'config?': ServingConfigSchema.describe(
          'The configuration for the behavior of the site. This configuration exists in the [`firebase.json`](https://firebase.google.com/docs/cli/#the_firebasejson_file) file.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time at which the version was created.',
        ),
        'createUser?': ActingUserSchema.describe(
          'Output only. Identifies the user who created the version.',
        ),
        'deleteTime?': type('string').describe(
          'Output only. The time at which the version was `DELETED`.',
        ),
        'deleteUser?': ActingUserSchema.describe(
          'Output only. Identifies the user who `DELETED` the version.',
        ),
        'fileCount?': type('string').describe(
          'Output only. The total number of files associated with the version. This value is calculated after a version is `FINALIZED`.',
        ),
        'finalizeTime?': type('string').describe(
          'Output only. The time at which the version was `FINALIZED`.',
        ),
        'finalizeUser?': ActingUserSchema.describe(
          'Output only. Identifies the user who `FINALIZED` the version.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'The labels used for extra metadata and/or filtering.',
        ),
        'name?': type('string').describe(
          'The fully-qualified resource name for the version, in the format: sites/ SITE_ID/versions/VERSION_ID This name is provided in the response body when you call [`CreateVersion`](sites.versions/create).',
        ),
        'status?': type(
          "'VERSION_STATUS_UNSPECIFIED' | 'CREATED' | 'FINALIZED' | 'DELETED' | 'ABANDONED' | 'EXPIRED' | 'CLONING'",
        ).describe(
          'The deploy status of the version. For a successful deploy, call [`CreateVersion`](sites.versions/create) to make a new version (`CREATED` status), [upload all desired files](sites.versions/populateFiles) to the version, then [update](sites.versions/patch) the version to the `FINALIZED` status. Note that if you leave the version in the `CREATED` state for more than 12 hours, the system will automatically mark the version as `ABANDONED`. You can also change the status of a version to `DELETED` by calling [`DeleteVersion`](sites.versions/delete).',
        ),
        'versionBytes?': type('string').describe(
          'Output only. The total stored bytesize of the version. This value is calculated after a version is `FINALIZED`.',
        ),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentVersionsClone: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'exclude?': PathFilterSchema.describe(
          'If provided, only paths that do not match any of the RegEx values in this list will be included in the new version.',
        ),
        'finalize?': type('boolean').describe(
          'If true, the call to `CloneVersion` immediately finalizes the version after cloning is complete. If false, the cloned version will have a status of `CREATED`. Use [`UpdateVersion`](patch) to set the status of the version to `FINALIZED`.',
        ),
        'include?': PathFilterSchema.describe(
          'If provided, only paths that match one or more RegEx values in this list will be included in the new version.',
        ),
        'sourceVersion?': type('string').describe(
          'Required. The unique identifier for the version to be cloned, in the format: sites/SITE_ID/versions/VERSION_ID',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentPopulateFiles: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'files?': type({ '[string]': 'string' }).describe(
          'A set of file paths to the hashes corresponding to assets that should be added to the version. A file path to an empty hash will remove the path from the version. Calculate a hash by Gzipping the file then taking the SHA256 hash of the newly compressed file.',
        ),
      }),
    )
    .output(PopulateVersionFilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
