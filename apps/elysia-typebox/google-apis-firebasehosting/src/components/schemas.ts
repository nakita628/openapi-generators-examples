import { t } from 'elysia'

export const ActingUserSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description: 'The email address of the user when the user performed the action.',
      }),
    ),
    imageUrl: t.Optional(
      t.String({
        description:
          'A profile image URL for the user. May not be present if the user has changed their email address or deleted their account.',
      }),
    ),
  },
  {
    description:
      'Contains metadata about the user who performed an action, such as creating a release or finalizing a version.',
  },
)

export const CertDnsChallengeSchema = t.Object(
  {
    domainName: t.Optional(
      t.String({ description: 'The domain name upon which the DNS challenge must be satisfied.' }),
    ),
    token: t.Optional(
      t.String({
        description:
          'The value that must be present as a TXT record on the domain name to satisfy the challenge.',
      }),
    ),
  },
  { description: 'Represents a DNS certificate challenge.' },
)

export const CertHttpChallengeSchema = t.Object(
  {
    path: t.Optional(
      t.String({
        description:
          'The URL path on which to serve the specified token to satisfy the certificate challenge.',
      }),
    ),
    token: t.Optional(
      t.String({
        description:
          'The token to serve at the specified URL path to satisfy the certificate challenge.',
      }),
    ),
  },
  { description: 'Represents an HTTP certificate challenge.' },
)

export const HeaderSchema = t.Object(
  {
    glob: t.Optional(
      t.String({
        description:
          'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
      }),
    ),
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Required. The additional headers to add to the response.',
      }),
    ),
    regex: t.Optional(
      t.String({
        description:
          'The user-supplied RE2 regular expression to match against the request URL path.',
      }),
    ),
  },
  {
    description:
      'A [`Header`](https://firebase.google.com/docs/hosting/full-config#headers) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to apply the specified custom response headers.',
  },
)

export const I18nConfigSchema = t.Object(
  {
    root: t.Optional(
      t.String({
        description:
          'Required. The user-supplied path where country and language specific content will be looked for within the public directory.',
      }),
    ),
  },
  { description: 'If provided, i18n rewrites are enabled.' },
)

export const RedirectSchema = t.Object(
  {
    glob: t.Optional(
      t.String({
        description:
          'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Required. The value to put in the HTTP location header of the response. The location can contain capture group values from the pattern using a `:` prefix to identify the segment and an optional `*` to capture the rest of the URL. For example: "glob": "/:capture*", "statusCode": 301, "location": "https://example.com/foo/:capture"',
      }),
    ),
    regex: t.Optional(
      t.String({
        description:
          'The user-supplied RE2 regular expression to match against the request URL path.',
      }),
    ),
    statusCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The status HTTP code to return in the response. It must be a valid 3xx status code.',
      }),
    ),
  },
  {
    description:
      'A [`Redirect`](https://firebase.google.com/docs/hosting/full-config#redirects) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond with a redirect to the specified destination path.',
  },
)

export const CloudRunRewriteSchema = t.Object(
  {
    region: t.Optional(
      t.String({
        description:
          'Optional. User-provided region where the Cloud Run service is hosted. Defaults to `us-central1` if not supplied.',
      }),
    ),
    serviceId: t.Optional(
      t.String({ description: 'Required. User-defined ID of the Cloud Run service.' }),
    ),
  },
  {
    description:
      'A configured rewrite that directs requests to a Cloud Run service. If the Cloud Run service does not exist when setting or updating your Firebase Hosting configuration, then the request fails. Any errors from the Cloud Run service are passed to the end user (for example, if you delete a service, any requests directed to that service receive a `404` error).',
  },
)

export const RewriteSchema = t.Object(
  {
    dynamicLinks: t.Optional(
      t.Boolean({ description: 'The request will be forwarded to Firebase Dynamic Links.' }),
    ),
    function: t.Optional(
      t.String({
        description:
          'The function to proxy requests to. Must match the exported function name exactly.',
      }),
    ),
    functionRegion: t.Optional(
      t.String({
        description:
          'Optional. Specify a Cloud region for rewritten Functions invocations. If not provided, defaults to us-central1.',
      }),
    ),
    glob: t.Optional(
      t.String({
        description:
          'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
      }),
    ),
    path: t.Optional(t.String({ description: 'The URL path to rewrite the request to.' })),
    regex: t.Optional(
      t.String({
        description:
          'The user-supplied RE2 regular expression to match against the request URL path.',
      }),
    ),
    run: t.Optional(CloudRunRewriteSchema),
  },
  {
    description:
      'A [`Rewrite`](https://firebase.google.com/docs/hosting/full-config#rewrites) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond as if the service were given the specified destination URL.',
  },
)

export const ServingConfigSchema = t.Object(
  {
    appAssociation: t.Optional(
      t.UnionEnum(['AUTO', 'NONE'], {
        description: 'How to handle well known App Association files.',
        default: undefined,
      }),
    ),
    cleanUrls: t.Optional(
      t.Boolean({ description: 'Defines whether to drop the file extension from uploaded files.' }),
    ),
    headers: t.Optional(
      t.Array(HeaderSchema, {
        description:
          'An array of objects, where each object specifies a URL pattern that, if matched to the request URL path, triggers Hosting to apply the specified custom response headers.',
      }),
    ),
    i18n: t.Optional(I18nConfigSchema),
    redirects: t.Optional(
      t.Array(RedirectSchema, {
        description:
          'An array of objects (called redirect rules), where each rule specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond with a redirect to the specified destination path.',
      }),
    ),
    rewrites: t.Optional(
      t.Array(RewriteSchema, {
        description:
          'An array of objects (called rewrite rules), where each rule specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond as if the service were given the specified destination URL.',
      }),
    ),
    trailingSlashBehavior: t.Optional(
      t.UnionEnum(['TRAILING_SLASH_BEHAVIOR_UNSPECIFIED', 'ADD', 'REMOVE'], {
        description: 'Defines how to handle a trailing slash in the URL path.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The configuration for how incoming requests to a site should be routed and processed before serving content. The URL request paths are matched against the specified URL patterns in the configuration, then Hosting applies the applicable configuration according to a specific [priority order](https://firebase.google.com/docs/hosting/full-config#hosting_priority_order).',
  },
)

export const VersionSchema = t.Object(
  {
    config: t.Optional(ServingConfigSchema),
    createTime: t.Optional(
      t.String({ description: 'Output only. The time at which the version was created.' }),
    ),
    createUser: t.Optional(ActingUserSchema),
    deleteTime: t.Optional(
      t.String({ description: 'Output only. The time at which the version was `DELETED`.' }),
    ),
    deleteUser: t.Optional(ActingUserSchema),
    fileCount: t.Optional(
      t.String({
        description:
          'Output only. The total number of files associated with the version. This value is calculated after a version is `FINALIZED`.',
      }),
    ),
    finalizeTime: t.Optional(
      t.String({ description: 'Output only. The time at which the version was `FINALIZED`.' }),
    ),
    finalizeUser: t.Optional(ActingUserSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The labels used for extra metadata and/or filtering.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The fully-qualified resource name for the version, in the format: sites/ SITE_ID/versions/VERSION_ID This name is provided in the response body when you call [`CreateVersion`](sites.versions/create).',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'VERSION_STATUS_UNSPECIFIED',
          'CREATED',
          'FINALIZED',
          'DELETED',
          'ABANDONED',
          'EXPIRED',
          'CLONING',
        ],
        {
          description:
            'The deploy status of the version. For a successful deploy, call [`CreateVersion`](sites.versions/create) to make a new version (`CREATED` status), [upload all desired files](sites.versions/populateFiles) to the version, then [update](sites.versions/patch) the version to the `FINALIZED` status. Note that if you leave the version in the `CREATED` state for more than 12 hours, the system will automatically mark the version as `ABANDONED`. You can also change the status of a version to `DELETED` by calling [`DeleteVersion`](sites.versions/delete).',
          default: undefined,
        },
      ),
    ),
    versionBytes: t.Optional(
      t.String({
        description:
          'Output only. The total stored bytesize of the version. This value is calculated after a version is `FINALIZED`.',
      }),
    ),
  },
  {
    description:
      'A `Version` is a configuration and a collection of static files which determine how a site is displayed.',
  },
)

export const ReleaseSchema = t.Object(
  {
    message: t.Optional(
      t.String({
        description:
          'The deploy description when the release was created. The value can be up to 512 characters.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Output only. The unique identifier for the release, in either of the following formats: - sites/SITE_ID/releases/RELEASE_ID - sites/SITE_ID/channels/CHANNEL_ID/releases/RELEASE_ID This name is provided in the response body when you call [`releases.create`](sites.releases/create) or [`channels.releases.create`](sites.channels.releases/create).',
      }),
    ),
    releaseTime: t.Optional(
      t.String({ description: 'Output only. The time at which the version is set to be public.' }),
    ),
    releaseUser: t.Optional(ActingUserSchema),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'DEPLOY', 'ROLLBACK', 'SITE_DISABLE'], {
        description:
          'Explains the reason for the release. Specify a value for this field only when creating a `SITE_DISABLE` type release.',
        default: undefined,
      }),
    ),
    version: t.Optional(VersionSchema),
  },
  {
    description:
      ' A `Release` is a particular [collection of configurations and files](sites.versions) that is set to be public at a particular time.',
  },
)

export const ChannelSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the channel was created.',
        readOnly: true,
      }),
    ),
    expireTime: t.Optional(
      t.String({
        description:
          "The time at which the channel will be automatically deleted. If null, the channel will not be automatically deleted. This field is present in the output whether it's set directly or via the `ttl` field.",
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Text labels used for extra metadata and/or filtering.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The fully-qualified resource name for the channel, in the format: sites/ SITE_ID/channels/CHANNEL_ID',
      }),
    ),
    release: t.ReadonlyOptional(ReleaseSchema),
    retainedReleaseCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of previous releases to retain on the channel for rollback or other purposes. Must be a number between 1-100. Defaults to 10 for new channels.',
      }),
    ),
    ttl: t.Optional(
      t.String({
        description:
          'Input only. A time-to-live for this channel. Sets `expire_time` to the provided duration past the time of the request.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the channel was last updated.',
        readOnly: true,
      }),
    ),
    url: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The URL at which the content of this channel's current release can be viewed. This URL is a Firebase-provided subdomain of `web.app`. The content of this channel's current release can also be viewed at the Firebase-provided subdomain of `firebaseapp.com`. If this channel is the `live` channel for the Hosting site, then the content of this channel's current release can also be viewed at any connected custom domains.",
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A `Channel` represents a stream of releases for a site. All sites have a default `live` channel that serves content to the Firebase-provided subdomains and any connected custom domains.',
  },
)

export const PathFilterSchema = t.Object(
  {
    regexes: t.Optional(
      t.Array(t.String(), { description: 'An array of RegEx values by which to filter.' }),
    ),
  },
  { description: 'A representation of filter path.' },
)

export const CloneVersionRequestSchema = t.Object({
  exclude: t.Optional(PathFilterSchema),
  finalize: t.Optional(
    t.Boolean({
      description:
        'If true, the call to `CloneVersion` immediately finalizes the version after cloning is complete. If false, the cloned version will have a status of `CREATED`. Use [`UpdateVersion`](patch) to set the status of the version to `FINALIZED`.',
    }),
  ),
  include: t.Optional(PathFilterSchema),
  sourceVersion: t.Optional(
    t.String({
      description:
        'Required. The unique identifier for the version to be cloned, in the format: sites/SITE_ID/versions/VERSION_ID',
    }),
  ),
})

export const DomainRedirectSchema = t.Object(
  {
    domainName: t.Optional(t.String({ description: 'Required. The domain name to redirect to.' })),
    type: t.Optional(
      t.UnionEnum(['REDIRECT_TYPE_UNSPECIFIED', 'MOVED_PERMANENTLY'], {
        description: 'Required. The redirect status code.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Defines the behavior of a domain-level redirect. Domain redirects preserve the path of the redirect but replace the requested domain with the one specified in the redirect configuration.',
  },
)

export const DomainProvisioningSchema = t.Object(
  {
    certChallengeDiscoveredTxt: t.Optional(
      t.Array(t.String(), {
        description:
          'The TXT records (for the certificate challenge) that were found at the last DNS fetch.',
      }),
    ),
    certChallengeDns: t.Optional(CertDnsChallengeSchema),
    certChallengeHttp: t.Optional(CertHttpChallengeSchema),
    certStatus: t.Optional(
      t.UnionEnum(
        [
          'CERT_STATUS_UNSPECIFIED',
          'CERT_PENDING',
          'CERT_MISSING',
          'CERT_PROCESSING',
          'CERT_PROPAGATING',
          'CERT_ACTIVE',
          'CERT_ERROR',
        ],
        {
          description:
            'The certificate provisioning status; updated when Firebase Hosting provisions an SSL certificate for the domain.',
          default: undefined,
        },
      ),
    ),
    discoveredIps: t.Optional(
      t.Array(t.String(), { description: 'The IPs found at the last DNS fetch.' }),
    ),
    dnsFetchTime: t.Optional(
      t.String({ description: 'The time at which the last DNS fetch occurred.' }),
    ),
    dnsStatus: t.Optional(
      t.UnionEnum(
        [
          'DNS_STATUS_UNSPECIFIED',
          'DNS_PENDING',
          'DNS_MISSING',
          'DNS_PARTIAL_MATCH',
          'DNS_MATCH',
          'DNS_EXTRANEOUS_MATCH',
        ],
        {
          description: 'The DNS record match status as of the last DNS fetch.',
          default: undefined,
        },
      ),
    ),
    expectedIps: t.Optional(
      t.Array(t.String(), {
        description: 'The list of IPs to which the domain is expected to resolve.',
      }),
    ),
  },
  { description: 'The current certificate provisioning status information for a domain.' },
)

export const DomainSchema = t.Object(
  {
    domainName: t.Optional(
      t.String({ description: 'Required. The domain name of the association.' }),
    ),
    domainRedirect: t.Optional(DomainRedirectSchema),
    provisioning: t.Optional(DomainProvisioningSchema),
    site: t.Optional(t.String({ description: 'Required. The site name of the association.' })),
    status: t.Optional(
      t.UnionEnum(
        [
          'DOMAIN_STATUS_UNSPECIFIED',
          'DOMAIN_CHANGE_PENDING',
          'DOMAIN_ACTIVE',
          'DOMAIN_VERIFICATION_REQUIRED',
          'DOMAIN_VERIFICATION_LOST',
        ],
        {
          description: 'Output only. Additional status of the domain association.',
          default: undefined,
        },
      ),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Output only. The time at which the domain was last updated.' }),
    ),
  },
  { description: 'The intended behavior and status information of a domain.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const ListChannelsResponseSchema = t.Object({
  channels: t.Optional(t.Array(ChannelSchema, { description: 'The list of channels.' })),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListChannels`. Page tokens are short-lived and should not be stored.',
    }),
  ),
})

export const ListDomainsResponseSchema = t.Object(
  {
    domains: t.Optional(
      t.Array(DomainSchema, { description: 'The list of domains, if any exist.' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The pagination token, if more results exist.' }),
    ),
  },
  { description: 'The response to listing Domains.' },
)

export const ListReleasesResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListReleases`. Page tokens are short-lived and should not be stored.',
    }),
  ),
  releases: t.Optional(
    t.Array(ReleaseSchema, {
      description: 'The list of hashes of files that still need to be uploaded, if any exist.',
    }),
  ),
})

export const SiteSchema = t.Object(
  {
    appId: t.Optional(
      t.String({
        description:
          'Optional. The [ID of a Web App](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.webApps#WebApp.FIELDS.app_id) associated with the Hosting site.',
      }),
    ),
    defaultUrl: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The default URL for the Hosting site.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. User-specified labels for the Hosting site.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The fully-qualified resource name of the Hosting site, in the format: projects/PROJECT_IDENTIFIER/sites/SITE_ID PROJECT_IDENTIFIER: the Firebase project's [`ProjectNumber`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510).",
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'DEFAULT_SITE', 'USER_SITE'], {
        description:
          'Output only. The type of Hosting site. Every Firebase project has a `DEFAULT_SITE`, which is created when Hosting is provisioned for the project. All additional sites are `USER_SITE`.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'A `Site` represents a Firebase Hosting site.' },
)

export const ListSitesResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListSites`. Page tokens are short-lived and should not be stored.',
    }),
  ),
  sites: t.Optional(
    t.Array(SiteSchema, {
      description: 'A list of Site objects associated with the specified Firebase project.',
    }),
  ),
})

export const VersionFileSchema = t.Object(
  {
    hash: t.Optional(t.String({ description: 'The SHA256 content hash of the file.' })),
    path: t.Optional(
      t.String({ description: "The URI at which the file's content should display." }),
    ),
    status: t.Optional(
      t.UnionEnum(['STATUS_UNSPECIFIED', 'EXPECTED', 'ACTIVE'], {
        description:
          'Output only. The current status of a particular file in the specified version. The value will be either `pending upload` or `uploaded`.',
        default: undefined,
      }),
    ),
  },
  { description: 'A static content file that is part of a version.' },
)

export const ListVersionFilesResponseSchema = t.Object({
  files: t.Optional(
    t.Array(VersionFileSchema, {
      description: ' The list of paths to the hashes of the files in the specified version.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListVersionFiles`. Page tokens are short-lived and should not be stored.',
    }),
  ),
})

export const ListVersionsResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListVersions`. Page tokens are short-lived and should not be stored.',
    }),
  ),
  versions: t.Optional(
    t.Array(VersionSchema, { description: 'The list of versions, if any exist.' }),
  ),
})

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const PopulateVersionFilesRequestSchema = t.Object({
  files: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'A set of file paths to the hashes corresponding to assets that should be added to the version. A file path to an empty hash will remove the path from the version. Calculate a hash by Gzipping the file then taking the SHA256 hash of the newly compressed file.',
    }),
  ),
})

export const PopulateVersionFilesResponseSchema = t.Object({
  uploadRequiredHashes: t.Optional(
    t.Array(t.String(), {
      description:
        'The content hashes of the specified files that need to be uploaded to the specified URL.',
    }),
  ),
  uploadUrl: t.Optional(
    t.String({
      description:
        'The URL to which the files should be uploaded, in the format: "https://upload-firebasehosting.googleapis.com/upload/sites/SITE_ID /versions/VERSION_ID/files" Perform a multipart `POST` of the Gzipped file contents to the URL using a forward slash and the hash of the file appended to the end.',
    }),
  ),
})

export const SiteConfigSchema = t.Object(
  {
    cloudLoggingEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether or not web requests made by site visitors are logged via Cloud Logging.',
      }),
    ),
    maxVersions: t.Optional(
      t.String({
        description:
          'The number of FINALIZED versions that will be held for a site before automatic deletion. When a new version is deployed, content for versions in storage in excess of this number will be deleted, and will no longer be billed for storage usage. Oldest versions will be deleted first; sites are created with an unlimited number of max_versions by default.',
      }),
    ),
  },
  {
    description:
      'A `SiteConfig` contains metadata associated with a specific site that controls Firebase Hosting serving behavior',
  },
)
