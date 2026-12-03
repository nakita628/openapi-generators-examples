import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ActingUserSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the user when the user performed the action.',
    }),
  ),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A profile image URL for the user. May not be present if the user has changed their email address or deleted their account.',
    }),
  ),
}).annotate({
  description:
    'Contains metadata about the user who performed an action, such as creating a release or finalizing a version.',
})

export type ActingUser = Schema.Schema.Type<typeof ActingUserSchema>

export const CertDnsChallengeSchema = Schema.Struct({
  domainName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The domain name upon which the DNS challenge must be satisfied.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value that must be present as a TXT record on the domain name to satisfy the challenge.',
    }),
  ),
}).annotate({ description: 'Represents a DNS certificate challenge.' })

export type CertDnsChallenge = Schema.Schema.Type<typeof CertDnsChallengeSchema>

export const CertHttpChallengeSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL path on which to serve the specified token to satisfy the certificate challenge.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token to serve at the specified URL path to satisfy the certificate challenge.',
    }),
  ),
}).annotate({ description: 'Represents an HTTP certificate challenge.' })

export type CertHttpChallenge = Schema.Schema.Type<typeof CertHttpChallengeSchema>

export const HeaderSchema = Schema.Struct({
  glob: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Required. The additional headers to add to the response.',
    }),
  ),
  regex: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-supplied RE2 regular expression to match against the request URL path.',
    }),
  ),
}).annotate({
  description:
    'A [`Header`](https://firebase.google.com/docs/hosting/full-config#headers) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to apply the specified custom response headers.',
})

export type Header = Schema.Schema.Type<typeof HeaderSchema>

export const I18nConfigSchema = Schema.Struct({
  root: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The user-supplied path where country and language specific content will be looked for within the public directory.',
    }),
  ),
}).annotate({ description: 'If provided, i18n rewrites are enabled.' })

export type I18nConfig = Schema.Schema.Type<typeof I18nConfigSchema>

export const RedirectSchema = Schema.Struct({
  glob: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The value to put in the HTTP location header of the response. The location can contain capture group values from the pattern using a `:` prefix to identify the segment and an optional `*` to capture the rest of the URL. For example: "glob": "/:capture*", "statusCode": 301, "location": "https://example.com/foo/:capture"',
    }),
  ),
  regex: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-supplied RE2 regular expression to match against the request URL path.',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The status HTTP code to return in the response. It must be a valid 3xx status code.',
    }),
  ),
}).annotate({
  description:
    'A [`Redirect`](https://firebase.google.com/docs/hosting/full-config#redirects) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond with a redirect to the specified destination path.',
})

export type Redirect = Schema.Schema.Type<typeof RedirectSchema>

export const CloudRunRewriteSchema = Schema.Struct({
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. User-provided region where the Cloud Run service is hosted. Defaults to `us-central1` if not supplied.',
    }),
  ),
  serviceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. User-defined ID of the Cloud Run service.' }),
  ),
}).annotate({
  description:
    'A configured rewrite that directs requests to a Cloud Run service. If the Cloud Run service does not exist when setting or updating your Firebase Hosting configuration, then the request fails. Any errors from the Cloud Run service are passed to the end user (for example, if you delete a service, any requests directed to that service receive a `404` error).',
})

export type CloudRunRewrite = Schema.Schema.Type<typeof CloudRunRewriteSchema>

export const RewriteSchema = Schema.Struct({
  dynamicLinks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The request will be forwarded to Firebase Dynamic Links.',
    }),
  ),
  function: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The function to proxy requests to. Must match the exported function name exactly.',
    }),
  ),
  functionRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specify a Cloud region for rewritten Functions invocations. If not provided, defaults to us-central1.',
    }),
  ),
  glob: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL path to rewrite the request to.' }),
  ),
  regex: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-supplied RE2 regular expression to match against the request URL path.',
    }),
  ),
  run: Schema.optionalKey(
    CloudRunRewriteSchema.annotate({ description: 'The request will be forwarded to Cloud Run.' }),
  ),
}).annotate({
  description:
    'A [`Rewrite`](https://firebase.google.com/docs/hosting/full-config#rewrites) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond as if the service were given the specified destination URL.',
})

export type Rewrite = Schema.Schema.Type<typeof RewriteSchema>

export const ServingConfigSchema = Schema.Struct({
  appAssociation: Schema.optionalKey(
    Schema.Literals(['AUTO', 'NONE']).annotate({
      description: 'How to handle well known App Association files.',
    }),
  ),
  cleanUrls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines whether to drop the file extension from uploaded files.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(HeaderSchema).annotate({
      description:
        'An array of objects, where each object specifies a URL pattern that, if matched to the request URL path, triggers Hosting to apply the specified custom response headers.',
    }),
  ),
  i18n: Schema.optionalKey(
    I18nConfigSchema.annotate({ description: 'Optional. Defines i18n rewrite behavior.' }),
  ),
  redirects: Schema.optionalKey(
    Schema.Array(RedirectSchema).annotate({
      description:
        'An array of objects (called redirect rules), where each rule specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond with a redirect to the specified destination path.',
    }),
  ),
  rewrites: Schema.optionalKey(
    Schema.Array(RewriteSchema).annotate({
      description:
        'An array of objects (called rewrite rules), where each rule specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond as if the service were given the specified destination URL.',
    }),
  ),
  trailingSlashBehavior: Schema.optionalKey(
    Schema.Literals(['TRAILING_SLASH_BEHAVIOR_UNSPECIFIED', 'ADD', 'REMOVE']).annotate({
      description: 'Defines how to handle a trailing slash in the URL path.',
    }),
  ),
}).annotate({
  description:
    'The configuration for how incoming requests to a site should be routed and processed before serving content. The URL request paths are matched against the specified URL patterns in the configuration, then Hosting applies the applicable configuration according to a specific [priority order](https://firebase.google.com/docs/hosting/full-config#hosting_priority_order).',
})

export type ServingConfig = Schema.Schema.Type<typeof ServingConfigSchema>

export const VersionSchema = Schema.Struct({
  config: Schema.optionalKey(
    ServingConfigSchema.annotate({
      description:
        'The configuration for the behavior of the site. This configuration exists in the [`firebase.json`](https://firebase.google.com/docs/cli/#the_firebasejson_file) file.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the version was created.',
    }),
  ),
  createUser: Schema.optionalKey(
    ActingUserSchema.annotate({
      description: 'Output only. Identifies the user who created the version.',
    }),
  ),
  deleteTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the version was `DELETED`.',
    }),
  ),
  deleteUser: Schema.optionalKey(
    ActingUserSchema.annotate({
      description: 'Output only. Identifies the user who `DELETED` the version.',
    }),
  ),
  fileCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The total number of files associated with the version. This value is calculated after a version is `FINALIZED`.',
    }),
  ),
  finalizeTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the version was `FINALIZED`.',
    }),
  ),
  finalizeUser: Schema.optionalKey(
    ActingUserSchema.annotate({
      description: 'Output only. Identifies the user who `FINALIZED` the version.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The labels used for extra metadata and/or filtering.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully-qualified resource name for the version, in the format: sites/ SITE_ID/versions/VERSION_ID This name is provided in the response body when you call [`CreateVersion`](sites.versions/create).',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'VERSION_STATUS_UNSPECIFIED',
      'CREATED',
      'FINALIZED',
      'DELETED',
      'ABANDONED',
      'EXPIRED',
      'CLONING',
    ]).annotate({
      description:
        'The deploy status of the version. For a successful deploy, call [`CreateVersion`](sites.versions/create) to make a new version (`CREATED` status), [upload all desired files](sites.versions/populateFiles) to the version, then [update](sites.versions/patch) the version to the `FINALIZED` status. Note that if you leave the version in the `CREATED` state for more than 12 hours, the system will automatically mark the version as `ABANDONED`. You can also change the status of a version to `DELETED` by calling [`DeleteVersion`](sites.versions/delete).',
    }),
  ),
  versionBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The total stored bytesize of the version. This value is calculated after a version is `FINALIZED`.',
    }),
  ),
}).annotate({
  description:
    'A `Version` is a configuration and a collection of static files which determine how a site is displayed.',
})

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const ReleaseSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The deploy description when the release was created. The value can be up to 512 characters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique identifier for the release, in either of the following formats: - sites/SITE_ID/releases/RELEASE_ID - sites/SITE_ID/channels/CHANNEL_ID/releases/RELEASE_ID This name is provided in the response body when you call [`releases.create`](sites.releases/create) or [`channels.releases.create`](sites.channels.releases/create).',
    }),
  ),
  releaseTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the version is set to be public.',
    }),
  ),
  releaseUser: Schema.optionalKey(
    ActingUserSchema.annotate({
      description: 'Output only. Identifies the user who created the release.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'DEPLOY', 'ROLLBACK', 'SITE_DISABLE']).annotate({
      description:
        'Explains the reason for the release. Specify a value for this field only when creating a `SITE_DISABLE` type release.',
    }),
  ),
  version: Schema.optionalKey(
    VersionSchema.annotate({
      description: 'Output only. The configuration and content that was released.',
    }),
  ),
}).annotate({
  description:
    ' A `Release` is a particular [collection of configurations and files](sites.versions) that is set to be public at a particular time.',
})

export type Release = Schema.Schema.Type<typeof ReleaseSchema>

export const ChannelSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the channel was created.',
      readOnly: true,
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time at which the channel will be automatically deleted. If null, the channel will not be automatically deleted. This field is present in the output whether it's set directly or via the `ttl` field.",
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Text labels used for extra metadata and/or filtering.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully-qualified resource name for the channel, in the format: sites/ SITE_ID/channels/CHANNEL_ID',
    }),
  ),
  release: Schema.optionalKey(
    ReleaseSchema.annotate({
      description: 'Output only. The current release for the channel, if any.',
      readOnly: true,
    }),
  ),
  retainedReleaseCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of previous releases to retain on the channel for rollback or other purposes. Must be a number between 1-100. Defaults to 10 for new channels.',
    }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. A time-to-live for this channel. Sets `expire_time` to the provided duration past the time of the request.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the channel was last updated.',
      readOnly: true,
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The URL at which the content of this channel's current release can be viewed. This URL is a Firebase-provided subdomain of `web.app`. The content of this channel's current release can also be viewed at the Firebase-provided subdomain of `firebaseapp.com`. If this channel is the `live` channel for the Hosting site, then the content of this channel's current release can also be viewed at any connected custom domains.",
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A `Channel` represents a stream of releases for a site. All sites have a default `live` channel that serves content to the Firebase-provided subdomains and any connected custom domains.',
})

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const PathFilterSchema = Schema.Struct({
  regexes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of RegEx values by which to filter.',
    }),
  ),
}).annotate({ description: 'A representation of filter path.' })

export type PathFilter = Schema.Schema.Type<typeof PathFilterSchema>

export const CloneVersionRequestSchema = Schema.Struct({
  exclude: Schema.optionalKey(
    PathFilterSchema.annotate({
      description:
        'If provided, only paths that do not match any of the RegEx values in this list will be included in the new version.',
    }),
  ),
  finalize: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the call to `CloneVersion` immediately finalizes the version after cloning is complete. If false, the cloned version will have a status of `CREATED`. Use [`UpdateVersion`](patch) to set the status of the version to `FINALIZED`.',
    }),
  ),
  include: Schema.optionalKey(
    PathFilterSchema.annotate({
      description:
        'If provided, only paths that match one or more RegEx values in this list will be included in the new version.',
    }),
  ),
  sourceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The unique identifier for the version to be cloned, in the format: sites/SITE_ID/versions/VERSION_ID',
    }),
  ),
})

export type CloneVersionRequest = Schema.Schema.Type<typeof CloneVersionRequestSchema>

export const DomainRedirectSchema = Schema.Struct({
  domainName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The domain name to redirect to.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['REDIRECT_TYPE_UNSPECIFIED', 'MOVED_PERMANENTLY']).annotate({
      description: 'Required. The redirect status code.',
    }),
  ),
}).annotate({
  description:
    'Defines the behavior of a domain-level redirect. Domain redirects preserve the path of the redirect but replace the requested domain with the one specified in the redirect configuration.',
})

export type DomainRedirect = Schema.Schema.Type<typeof DomainRedirectSchema>

export const DomainProvisioningSchema = Schema.Struct({
  certChallengeDiscoveredTxt: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The TXT records (for the certificate challenge) that were found at the last DNS fetch.',
    }),
  ),
  certChallengeDns: Schema.optionalKey(
    CertDnsChallengeSchema.annotate({
      description: 'The DNS challenge for generating a certificate.',
    }),
  ),
  certChallengeHttp: Schema.optionalKey(
    CertHttpChallengeSchema.annotate({
      description: 'The HTTP challenge for generating a certificate.',
    }),
  ),
  certStatus: Schema.optionalKey(
    Schema.Literals([
      'CERT_STATUS_UNSPECIFIED',
      'CERT_PENDING',
      'CERT_MISSING',
      'CERT_PROCESSING',
      'CERT_PROPAGATING',
      'CERT_ACTIVE',
      'CERT_ERROR',
    ]).annotate({
      description:
        'The certificate provisioning status; updated when Firebase Hosting provisions an SSL certificate for the domain.',
    }),
  ),
  discoveredIps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The IPs found at the last DNS fetch.' }),
  ),
  dnsFetchTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the last DNS fetch occurred.' }),
  ),
  dnsStatus: Schema.optionalKey(
    Schema.Literals([
      'DNS_STATUS_UNSPECIFIED',
      'DNS_PENDING',
      'DNS_MISSING',
      'DNS_PARTIAL_MATCH',
      'DNS_MATCH',
      'DNS_EXTRANEOUS_MATCH',
    ]).annotate({ description: 'The DNS record match status as of the last DNS fetch.' }),
  ),
  expectedIps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of IPs to which the domain is expected to resolve.',
    }),
  ),
}).annotate({
  description: 'The current certificate provisioning status information for a domain.',
})

export type DomainProvisioning = Schema.Schema.Type<typeof DomainProvisioningSchema>

export const DomainSchema = Schema.Struct({
  domainName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The domain name of the association.' }),
  ),
  domainRedirect: Schema.optionalKey(
    DomainRedirectSchema.annotate({
      description: 'If set, the domain should redirect with the provided parameters.',
    }),
  ),
  provisioning: Schema.optionalKey(
    DomainProvisioningSchema.annotate({
      description:
        'Output only. Information about the provisioning of certificates and the health of the DNS resolution for the domain.',
    }),
  ),
  site: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The site name of the association.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'DOMAIN_STATUS_UNSPECIFIED',
      'DOMAIN_CHANGE_PENDING',
      'DOMAIN_ACTIVE',
      'DOMAIN_VERIFICATION_REQUIRED',
      'DOMAIN_VERIFICATION_LOST',
    ]).annotate({ description: 'Output only. Additional status of the domain association.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the domain was last updated.',
    }),
  ),
}).annotate({ description: 'The intended behavior and status information of a domain.' })

export type Domain = Schema.Schema.Type<typeof DomainSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ListChannelsResponseSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.Array(ChannelSchema).annotate({ description: 'The list of channels.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListChannels`. Page tokens are short-lived and should not be stored.',
    }),
  ),
})

export type ListChannelsResponse = Schema.Schema.Type<typeof ListChannelsResponseSchema>

export const ListDomainsResponseSchema = Schema.Struct({
  domains: Schema.optionalKey(
    Schema.Array(DomainSchema).annotate({ description: 'The list of domains, if any exist.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pagination token, if more results exist.' }),
  ),
}).annotate({ description: 'The response to listing Domains.' })

export type ListDomainsResponse = Schema.Schema.Type<typeof ListDomainsResponseSchema>

export const ListReleasesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListReleases`. Page tokens are short-lived and should not be stored.',
    }),
  ),
  releases: Schema.optionalKey(
    Schema.Array(ReleaseSchema).annotate({
      description: 'The list of hashes of files that still need to be uploaded, if any exist.',
    }),
  ),
})

export type ListReleasesResponse = Schema.Schema.Type<typeof ListReleasesResponseSchema>

export const SiteSchema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The [ID of a Web App](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.webApps#WebApp.FIELDS.app_id) associated with the Hosting site.',
    }),
  ),
  defaultUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The default URL for the Hosting site.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. User-specified labels for the Hosting site.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The fully-qualified resource name of the Hosting site, in the format: projects/PROJECT_IDENTIFIER/sites/SITE_ID PROJECT_IDENTIFIER: the Firebase project's [`ProjectNumber`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510).",
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'DEFAULT_SITE', 'USER_SITE']).annotate({
      description:
        'Output only. The type of Hosting site. Every Firebase project has a `DEFAULT_SITE`, which is created when Hosting is provisioned for the project. All additional sites are `USER_SITE`.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A `Site` represents a Firebase Hosting site.' })

export type Site = Schema.Schema.Type<typeof SiteSchema>

export const ListSitesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListSites`. Page tokens are short-lived and should not be stored.',
    }),
  ),
  sites: Schema.optionalKey(
    Schema.Array(SiteSchema).annotate({
      description: 'A list of Site objects associated with the specified Firebase project.',
    }),
  ),
})

export type ListSitesResponse = Schema.Schema.Type<typeof ListSitesResponseSchema>

export const VersionFileSchema = Schema.Struct({
  hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SHA256 content hash of the file.' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "The URI at which the file's content should display." }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['STATUS_UNSPECIFIED', 'EXPECTED', 'ACTIVE']).annotate({
      description:
        'Output only. The current status of a particular file in the specified version. The value will be either `pending upload` or `uploaded`.',
    }),
  ),
}).annotate({ description: 'A static content file that is part of a version.' })

export type VersionFile = Schema.Schema.Type<typeof VersionFileSchema>

export const ListVersionFilesResponseSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(VersionFileSchema).annotate({
      description: ' The list of paths to the hashes of the files in the specified version.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListVersionFiles`. Page tokens are short-lived and should not be stored.',
    }),
  ),
})

export type ListVersionFilesResponse = Schema.Schema.Type<typeof ListVersionFilesResponseSchema>

export const ListVersionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListVersions`. Page tokens are short-lived and should not be stored.',
    }),
  ),
  versions: Schema.optionalKey(
    Schema.Array(VersionSchema).annotate({ description: 'The list of versions, if any exist.' }),
  ),
})

export type ListVersionsResponse = Schema.Schema.Type<typeof ListVersionsResponseSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const PopulateVersionFilesRequestSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A set of file paths to the hashes corresponding to assets that should be added to the version. A file path to an empty hash will remove the path from the version. Calculate a hash by Gzipping the file then taking the SHA256 hash of the newly compressed file.',
    }),
  ),
})

export type PopulateVersionFilesRequest = Schema.Schema.Type<
  typeof PopulateVersionFilesRequestSchema
>

export const PopulateVersionFilesResponseSchema = Schema.Struct({
  uploadRequiredHashes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The content hashes of the specified files that need to be uploaded to the specified URL.',
    }),
  ),
  uploadUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL to which the files should be uploaded, in the format: "https://upload-firebasehosting.googleapis.com/upload/sites/SITE_ID /versions/VERSION_ID/files" Perform a multipart `POST` of the Gzipped file contents to the URL using a forward slash and the hash of the file appended to the end.',
    }),
  ),
})

export type PopulateVersionFilesResponse = Schema.Schema.Type<
  typeof PopulateVersionFilesResponseSchema
>

export const SiteConfigSchema = Schema.Struct({
  cloudLoggingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not web requests made by site visitors are logged via Cloud Logging.',
    }),
  ),
  maxVersions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of FINALIZED versions that will be held for a site before automatic deletion. When a new version is deployed, content for versions in storage in excess of this number will be deleted, and will no longer be billed for storage usage. Oldest versions will be deleted first; sites are created with an unlimited number of max_versions by default.',
    }),
  ),
}).annotate({
  description:
    'A `SiteConfig` contains metadata associated with a specific site that controls Firebase Hosting serving behavior',
})

export type SiteConfig = Schema.Schema.Type<typeof SiteConfigSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VersionSchema),
})

export const putV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DomainSchema),
  response: Schema.toStandardSchemaV1(DomainSchema),
})

export const deleteV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VersionSchema),
  response: Schema.toStandardSchemaV1(VersionSchema),
})

export const getV1beta1ParentChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListChannelsResponseSchema),
})

export const postV1beta1ParentChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      channelId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getV1beta1ParentDomainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDomainsResponseSchema),
})

export const postV1beta1ParentDomainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DomainSchema),
  response: Schema.toStandardSchemaV1(DomainSchema),
})

export const getV1beta1ParentFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['STATUS_UNSPECIFIED', 'EXPECTED', 'ACTIVE'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListVersionFilesResponseSchema),
})

export const getV1beta1ParentReleasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListReleasesResponseSchema),
})

export const postV1beta1ParentReleasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      versionName: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReleaseSchema),
  response: Schema.toStandardSchemaV1(ReleaseSchema),
})

export const getV1beta1ParentSitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSitesResponseSchema),
})

export const postV1beta1ParentSitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      siteId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SiteSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const getV1beta1ParentVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListVersionsResponseSchema),
})

export const postV1beta1ParentVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      sizeBytes: Schema.optionalKey(Schema.String),
      versionId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VersionSchema),
  response: Schema.toStandardSchemaV1(VersionSchema),
})

export const postV1beta1ParentVersionsCloneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CloneVersionRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1ParentPopulateFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PopulateVersionFilesRequestSchema),
  response: Schema.toStandardSchemaV1(PopulateVersionFilesResponseSchema),
})
