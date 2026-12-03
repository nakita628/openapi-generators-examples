import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActingUserSchema = type({
  'email?': type('string').describe(
    'The email address of the user when the user performed the action.',
  ),
  'imageUrl?': type('string').describe(
    'A profile image URL for the user. May not be present if the user has changed their email address or deleted their account.',
  ),
}).describe(
  'Contains metadata about the user who performed an action, such as creating a release or finalizing a version.',
)

export type ActingUser = typeof ActingUserSchema.infer

export const CertDnsChallengeSchema = type({
  'domainName?': type('string').describe(
    'The domain name upon which the DNS challenge must be satisfied.',
  ),
  'token?': type('string').describe(
    'The value that must be present as a TXT record on the domain name to satisfy the challenge.',
  ),
}).describe('Represents a DNS certificate challenge.')

export type CertDnsChallenge = typeof CertDnsChallengeSchema.infer

export const CertHttpChallengeSchema = type({
  'path?': type('string').describe(
    'The URL path on which to serve the specified token to satisfy the certificate challenge.',
  ),
  'token?': type('string').describe(
    'The token to serve at the specified URL path to satisfy the certificate challenge.',
  ),
}).describe('Represents an HTTP certificate challenge.')

export type CertHttpChallenge = typeof CertHttpChallengeSchema.infer

export const HeaderSchema = type({
  'glob?': type('string').describe(
    'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
  ),
  'headers?': type({ '[string]': 'string' }).describe(
    'Required. The additional headers to add to the response.',
  ),
  'regex?': type('string').describe(
    'The user-supplied RE2 regular expression to match against the request URL path.',
  ),
}).describe(
  'A [`Header`](https://firebase.google.com/docs/hosting/full-config#headers) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to apply the specified custom response headers.',
)

export type Header = typeof HeaderSchema.infer

export const I18nConfigSchema = type({
  'root?': type('string').describe(
    'Required. The user-supplied path where country and language specific content will be looked for within the public directory.',
  ),
}).describe('If provided, i18n rewrites are enabled.')

export type I18nConfig = typeof I18nConfigSchema.infer

export const RedirectSchema = type({
  'glob?': type('string').describe(
    'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
  ),
  'location?': type('string').describe(
    'Required. The value to put in the HTTP location header of the response. The location can contain capture group values from the pattern using a `:` prefix to identify the segment and an optional `*` to capture the rest of the URL. For example: "glob": "/:capture*", "statusCode": 301, "location": "https://example.com/foo/:capture"',
  ),
  'regex?': type('string').describe(
    'The user-supplied RE2 regular expression to match against the request URL path.',
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The status HTTP code to return in the response. It must be a valid 3xx status code.',
  ),
}).describe(
  'A [`Redirect`](https://firebase.google.com/docs/hosting/full-config#redirects) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond with a redirect to the specified destination path.',
)

export type Redirect = typeof RedirectSchema.infer

export const CloudRunRewriteSchema = type({
  'region?': type('string').describe(
    'Optional. User-provided region where the Cloud Run service is hosted. Defaults to `us-central1` if not supplied.',
  ),
  'serviceId?': type('string').describe('Required. User-defined ID of the Cloud Run service.'),
}).describe(
  'A configured rewrite that directs requests to a Cloud Run service. If the Cloud Run service does not exist when setting or updating your Firebase Hosting configuration, then the request fails. Any errors from the Cloud Run service are passed to the end user (for example, if you delete a service, any requests directed to that service receive a `404` error).',
)

export type CloudRunRewrite = typeof CloudRunRewriteSchema.infer

export const RewriteSchema = type({
  'dynamicLinks?': type('boolean').describe(
    'The request will be forwarded to Firebase Dynamic Links.',
  ),
  'function?': type('string').describe(
    'The function to proxy requests to. Must match the exported function name exactly.',
  ),
  'functionRegion?': type('string').describe(
    'Optional. Specify a Cloud region for rewritten Functions invocations. If not provided, defaults to us-central1.',
  ),
  'glob?': type('string').describe(
    'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
  ),
  'path?': type('string').describe('The URL path to rewrite the request to.'),
  'regex?': type('string').describe(
    'The user-supplied RE2 regular expression to match against the request URL path.',
  ),
  'run?': CloudRunRewriteSchema.describe('The request will be forwarded to Cloud Run.'),
}).describe(
  'A [`Rewrite`](https://firebase.google.com/docs/hosting/full-config#rewrites) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond as if the service were given the specified destination URL.',
)

export type Rewrite = typeof RewriteSchema.infer

export const ServingConfigSchema = type({
  'appAssociation?': type("'AUTO' | 'NONE'").describe(
    'How to handle well known App Association files.',
  ),
  'cleanUrls?': type('boolean').describe(
    'Defines whether to drop the file extension from uploaded files.',
  ),
  'headers?': type(HeaderSchema)
    .array()
    .describe(
      'An array of objects, where each object specifies a URL pattern that, if matched to the request URL path, triggers Hosting to apply the specified custom response headers.',
    ),
  'i18n?': I18nConfigSchema.describe('Optional. Defines i18n rewrite behavior.'),
  'redirects?': type(RedirectSchema)
    .array()
    .describe(
      'An array of objects (called redirect rules), where each rule specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond with a redirect to the specified destination path.',
    ),
  'rewrites?': type(RewriteSchema)
    .array()
    .describe(
      'An array of objects (called rewrite rules), where each rule specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond as if the service were given the specified destination URL.',
    ),
  'trailingSlashBehavior?': type(
    "'TRAILING_SLASH_BEHAVIOR_UNSPECIFIED' | 'ADD' | 'REMOVE'",
  ).describe('Defines how to handle a trailing slash in the URL path.'),
}).describe(
  'The configuration for how incoming requests to a site should be routed and processed before serving content. The URL request paths are matched against the specified URL patterns in the configuration, then Hosting applies the applicable configuration according to a specific [priority order](https://firebase.google.com/docs/hosting/full-config#hosting_priority_order).',
)

export type ServingConfig = typeof ServingConfigSchema.infer

export const VersionSchema = type({
  'config?': ServingConfigSchema.describe(
    'The configuration for the behavior of the site. This configuration exists in the [`firebase.json`](https://firebase.google.com/docs/cli/#the_firebasejson_file) file.',
  ),
  'createTime?': type('string').describe('Output only. The time at which the version was created.'),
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
}).describe(
  'A `Version` is a configuration and a collection of static files which determine how a site is displayed.',
)

export type Version = typeof VersionSchema.infer

export const ReleaseSchema = type({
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
}).describe(
  ' A `Release` is a particular [collection of configurations and files](sites.versions) that is set to be public at a particular time.',
)

export type Release = typeof ReleaseSchema.infer

export const ChannelSchema = type({
  'createTime?': type('string').describe('Output only. The time at which the channel was created.'),
  'expireTime?': type('string').describe(
    "The time at which the channel will be automatically deleted. If null, the channel will not be automatically deleted. This field is present in the output whether it's set directly or via the `ttl` field.",
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Text labels used for extra metadata and/or filtering.',
  ),
  'name?': type('string').describe(
    'The fully-qualified resource name for the channel, in the format: sites/ SITE_ID/channels/CHANNEL_ID',
  ),
  'release?': ReleaseSchema.describe('Output only. The current release for the channel, if any.'),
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
}).describe(
  'A `Channel` represents a stream of releases for a site. All sites have a default `live` channel that serves content to the Firebase-provided subdomains and any connected custom domains.',
)

export type Channel = typeof ChannelSchema.infer

export const PathFilterSchema = type({
  'regexes?': type('string[]').describe('An array of RegEx values by which to filter.'),
}).describe('A representation of filter path.')

export type PathFilter = typeof PathFilterSchema.infer

export const CloneVersionRequestSchema = type({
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
})

export type CloneVersionRequest = typeof CloneVersionRequestSchema.infer

export const DomainRedirectSchema = type({
  'domainName?': type('string').describe('Required. The domain name to redirect to.'),
  'type?': type("'REDIRECT_TYPE_UNSPECIFIED' | 'MOVED_PERMANENTLY'").describe(
    'Required. The redirect status code.',
  ),
}).describe(
  'Defines the behavior of a domain-level redirect. Domain redirects preserve the path of the redirect but replace the requested domain with the one specified in the redirect configuration.',
)

export type DomainRedirect = typeof DomainRedirectSchema.infer

export const DomainProvisioningSchema = type({
  'certChallengeDiscoveredTxt?': type('string[]').describe(
    'The TXT records (for the certificate challenge) that were found at the last DNS fetch.',
  ),
  'certChallengeDns?': CertDnsChallengeSchema.describe(
    'The DNS challenge for generating a certificate.',
  ),
  'certChallengeHttp?': CertHttpChallengeSchema.describe(
    'The HTTP challenge for generating a certificate.',
  ),
  'certStatus?': type(
    "'CERT_STATUS_UNSPECIFIED' | 'CERT_PENDING' | 'CERT_MISSING' | 'CERT_PROCESSING' | 'CERT_PROPAGATING' | 'CERT_ACTIVE' | 'CERT_ERROR'",
  ).describe(
    'The certificate provisioning status; updated when Firebase Hosting provisions an SSL certificate for the domain.',
  ),
  'discoveredIps?': type('string[]').describe('The IPs found at the last DNS fetch.'),
  'dnsFetchTime?': type('string').describe('The time at which the last DNS fetch occurred.'),
  'dnsStatus?': type(
    "'DNS_STATUS_UNSPECIFIED' | 'DNS_PENDING' | 'DNS_MISSING' | 'DNS_PARTIAL_MATCH' | 'DNS_MATCH' | 'DNS_EXTRANEOUS_MATCH'",
  ).describe('The DNS record match status as of the last DNS fetch.'),
  'expectedIps?': type('string[]').describe(
    'The list of IPs to which the domain is expected to resolve.',
  ),
}).describe('The current certificate provisioning status information for a domain.')

export type DomainProvisioning = typeof DomainProvisioningSchema.infer

export const DomainSchema = type({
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
}).describe('The intended behavior and status information of a domain.')

export type Domain = typeof DomainSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const ListChannelsResponseSchema = type({
  'channels?': type(ChannelSchema).array().describe('The list of channels.'),
  'nextPageToken?': type('string').describe(
    'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListChannels`. Page tokens are short-lived and should not be stored.',
  ),
})

export type ListChannelsResponse = typeof ListChannelsResponseSchema.infer

export const ListDomainsResponseSchema = type({
  'domains?': type(DomainSchema).array().describe('The list of domains, if any exist.'),
  'nextPageToken?': type('string').describe('The pagination token, if more results exist.'),
}).describe('The response to listing Domains.')

export type ListDomainsResponse = typeof ListDomainsResponseSchema.infer

export const ListReleasesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListReleases`. Page tokens are short-lived and should not be stored.',
  ),
  'releases?': type(ReleaseSchema)
    .array()
    .describe('The list of hashes of files that still need to be uploaded, if any exist.'),
})

export type ListReleasesResponse = typeof ListReleasesResponseSchema.infer

export const SiteSchema = type({
  'appId?': type('string').describe(
    'Optional. The [ID of a Web App](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.webApps#WebApp.FIELDS.app_id) associated with the Hosting site.',
  ),
  'defaultUrl?': type('string').describe('Output only. The default URL for the Hosting site.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. User-specified labels for the Hosting site.',
  ),
  'name?': type('string').describe(
    "Output only. The fully-qualified resource name of the Hosting site, in the format: projects/PROJECT_IDENTIFIER/sites/SITE_ID PROJECT_IDENTIFIER: the Firebase project's [`ProjectNumber`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510).",
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'DEFAULT_SITE' | 'USER_SITE'").describe(
    'Output only. The type of Hosting site. Every Firebase project has a `DEFAULT_SITE`, which is created when Hosting is provisioned for the project. All additional sites are `USER_SITE`.',
  ),
}).describe('A `Site` represents a Firebase Hosting site.')

export type Site = typeof SiteSchema.infer

export const ListSitesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListSites`. Page tokens are short-lived and should not be stored.',
  ),
  'sites?': type(SiteSchema)
    .array()
    .describe('A list of Site objects associated with the specified Firebase project.'),
})

export type ListSitesResponse = typeof ListSitesResponseSchema.infer

export const VersionFileSchema = type({
  'hash?': type('string').describe('The SHA256 content hash of the file.'),
  'path?': type('string').describe("The URI at which the file's content should display."),
  'status?': type("'STATUS_UNSPECIFIED' | 'EXPECTED' | 'ACTIVE'").describe(
    'Output only. The current status of a particular file in the specified version. The value will be either `pending upload` or `uploaded`.',
  ),
}).describe('A static content file that is part of a version.')

export type VersionFile = typeof VersionFileSchema.infer

export const ListVersionFilesResponseSchema = type({
  'files?': type(VersionFileSchema)
    .array()
    .describe(' The list of paths to the hashes of the files in the specified version.'),
  'nextPageToken?': type('string').describe(
    'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListVersionFiles`. Page tokens are short-lived and should not be stored.',
  ),
})

export type ListVersionFilesResponse = typeof ListVersionFilesResponseSchema.infer

export const ListVersionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListVersions`. Page tokens are short-lived and should not be stored.',
  ),
  'versions?': type(VersionSchema).array().describe('The list of versions, if any exist.'),
})

export type ListVersionsResponse = typeof ListVersionsResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const PopulateVersionFilesRequestSchema = type({
  'files?': type({ '[string]': 'string' }).describe(
    'A set of file paths to the hashes corresponding to assets that should be added to the version. A file path to an empty hash will remove the path from the version. Calculate a hash by Gzipping the file then taking the SHA256 hash of the newly compressed file.',
  ),
})

export type PopulateVersionFilesRequest = typeof PopulateVersionFilesRequestSchema.infer

export const PopulateVersionFilesResponseSchema = type({
  'uploadRequiredHashes?': type('string[]').describe(
    'The content hashes of the specified files that need to be uploaded to the specified URL.',
  ),
  'uploadUrl?': type('string').describe(
    'The URL to which the files should be uploaded, in the format: "https://upload-firebasehosting.googleapis.com/upload/sites/SITE_ID /versions/VERSION_ID/files" Perform a multipart `POST` of the Gzipped file contents to the URL using a forward slash and the hash of the file appended to the end.',
  ),
})

export type PopulateVersionFilesResponse = typeof PopulateVersionFilesResponseSchema.infer

export const SiteConfigSchema = type({
  'cloudLoggingEnabled?': type('boolean').describe(
    'Whether or not web requests made by site visitors are logged via Cloud Logging.',
  ),
  'maxVersions?': type('string').describe(
    'The number of FINALIZED versions that will be held for a site before automatic deletion. When a new version is deployed, content for versions in storage in excess of this number will be deleted, and will no longer be billed for storage usage. Oldest versions will be deleted first; sites are created with an unlimited number of max_versions by default.',
  ),
}).describe(
  'A `SiteConfig` contains metadata associated with a specific site that controls Firebase Hosting serving behavior',
)

export type SiteConfig = typeof SiteConfigSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
        'https://www.googleapis.com/auth/firebase.readonly':
          'View all your Firebase data and settings',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
        'https://www.googleapis.com/auth/firebase.readonly':
          'View all your Firebase data and settings',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': VersionSchema['~standard'] },
})

export const putV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DomainSchema['~standard'] },
  response: { '~standard': DomainSchema['~standard'] },
})

export const deleteV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': VersionSchema['~standard'] },
  response: { '~standard': VersionSchema['~standard'] },
})

export const getV1beta1ParentChannelsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListChannelsResponseSchema['~standard'] },
})

export const postV1beta1ParentChannelsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'channelId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChannelSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const getV1beta1ParentDomainsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDomainsResponseSchema['~standard'] },
})

export const postV1beta1ParentDomainsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DomainSchema['~standard'] },
  response: { '~standard': DomainSchema['~standard'] },
})

export const getV1beta1ParentFilesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'status?': "'STATUS_UNSPECIFIED' | 'EXPECTED' | 'ACTIVE'",
    })['~standard'],
  },
  response: { '~standard': ListVersionFilesResponseSchema['~standard'] },
})

export const getV1beta1ParentReleasesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReleasesResponseSchema['~standard'] },
})

export const postV1beta1ParentReleasesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'versionName?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReleaseSchema['~standard'] },
  response: { '~standard': ReleaseSchema['~standard'] },
})

export const getV1beta1ParentSitesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSitesResponseSchema['~standard'] },
})

export const postV1beta1ParentSitesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'siteId?': 'string',
    })['~standard'],
  },
  json: { '~standard': SiteSchema['~standard'] },
  response: { '~standard': SiteSchema['~standard'] },
})

export const getV1beta1ParentVersionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListVersionsResponseSchema['~standard'] },
})

export const postV1beta1ParentVersionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'sizeBytes?': 'string',
      'versionId?': 'string',
    })['~standard'],
  },
  json: { '~standard': VersionSchema['~standard'] },
  response: { '~standard': VersionSchema['~standard'] },
})

export const postV1beta1ParentVersionsCloneHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CloneVersionRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1ParentPopulateFilesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PopulateVersionFilesRequestSchema['~standard'] },
  response: { '~standard': PopulateVersionFilesResponseSchema['~standard'] },
})
