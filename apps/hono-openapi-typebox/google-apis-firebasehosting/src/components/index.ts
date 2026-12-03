import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ActingUserSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: 'The email address of the user when the user performed the action.',
      }),
    ),
    imageUrl: Type.Optional(
      Type.String({
        description:
          'A profile image URL for the user. May not be present if the user has changed their email address or deleted their account.',
      }),
    ),
  },
  {
    ref: 'ActingUser',
    description:
      'Contains metadata about the user who performed an action, such as creating a release or finalizing a version.',
  },
)

export type ActingUser = Static<typeof ActingUserSchema>

export const CertDnsChallengeSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.String({
        description: 'The domain name upon which the DNS challenge must be satisfied.',
      }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'The value that must be present as a TXT record on the domain name to satisfy the challenge.',
      }),
    ),
  },
  { ref: 'CertDnsChallenge', description: 'Represents a DNS certificate challenge.' },
)

export type CertDnsChallenge = Static<typeof CertDnsChallengeSchema>

export const CertHttpChallengeSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          'The URL path on which to serve the specified token to satisfy the certificate challenge.',
      }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'The token to serve at the specified URL path to satisfy the certificate challenge.',
      }),
    ),
  },
  { ref: 'CertHttpChallenge', description: 'Represents an HTTP certificate challenge.' },
)

export type CertHttpChallenge = Static<typeof CertHttpChallengeSchema>

export const HeaderSchema = Type.Object(
  {
    glob: Type.Optional(
      Type.String({
        description:
          'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
      }),
    ),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Required. The additional headers to add to the response.',
      }),
    ),
    regex: Type.Optional(
      Type.String({
        description:
          'The user-supplied RE2 regular expression to match against the request URL path.',
      }),
    ),
  },
  {
    ref: 'Header',
    description:
      'A [`Header`](https://firebase.google.com/docs/hosting/full-config#headers) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to apply the specified custom response headers.',
  },
)

export type Header = Static<typeof HeaderSchema>

export const I18nConfigSchema = Type.Object(
  {
    root: Type.Optional(
      Type.String({
        description:
          'Required. The user-supplied path where country and language specific content will be looked for within the public directory.',
      }),
    ),
  },
  { ref: 'I18nConfig', description: 'If provided, i18n rewrites are enabled.' },
)

export type I18nConfig = Static<typeof I18nConfigSchema>

export const RedirectSchema = Type.Object(
  {
    glob: Type.Optional(
      Type.String({
        description:
          'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Required. The value to put in the HTTP location header of the response. The location can contain capture group values from the pattern using a `:` prefix to identify the segment and an optional `*` to capture the rest of the URL. For example: "glob": "/:capture*", "statusCode": 301, "location": "https://example.com/foo/:capture"',
      }),
    ),
    regex: Type.Optional(
      Type.String({
        description:
          'The user-supplied RE2 regular expression to match against the request URL path.',
      }),
    ),
    statusCode: Type.Optional(
      Type.Integer({
        description:
          'Required. The status HTTP code to return in the response. It must be a valid 3xx status code.',
      }),
    ),
  },
  {
    ref: 'Redirect',
    description:
      'A [`Redirect`](https://firebase.google.com/docs/hosting/full-config#redirects) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond with a redirect to the specified destination path.',
  },
)

export type Redirect = Static<typeof RedirectSchema>

export const CloudRunRewriteSchema = Type.Object(
  {
    region: Type.Optional(
      Type.String({
        description:
          'Optional. User-provided region where the Cloud Run service is hosted. Defaults to `us-central1` if not supplied.',
      }),
    ),
    serviceId: Type.Optional(
      Type.String({ description: 'Required. User-defined ID of the Cloud Run service.' }),
    ),
  },
  {
    ref: 'CloudRunRewrite',
    description:
      'A configured rewrite that directs requests to a Cloud Run service. If the Cloud Run service does not exist when setting or updating your Firebase Hosting configuration, then the request fails. Any errors from the Cloud Run service are passed to the end user (for example, if you delete a service, any requests directed to that service receive a `404` error).',
  },
)

export type CloudRunRewrite = Static<typeof CloudRunRewriteSchema>

export const RewriteSchema = Type.Object(
  {
    dynamicLinks: Type.Optional(
      Type.Boolean({ description: 'The request will be forwarded to Firebase Dynamic Links.' }),
    ),
    function: Type.Optional(
      Type.String({
        description:
          'The function to proxy requests to. Must match the exported function name exactly.',
      }),
    ),
    functionRegion: Type.Optional(
      Type.String({
        description:
          'Optional. Specify a Cloud region for rewritten Functions invocations. If not provided, defaults to us-central1.',
      }),
    ),
    glob: Type.Optional(
      Type.String({
        description:
          'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
      }),
    ),
    path: Type.Optional(Type.String({ description: 'The URL path to rewrite the request to.' })),
    regex: Type.Optional(
      Type.String({
        description:
          'The user-supplied RE2 regular expression to match against the request URL path.',
      }),
    ),
    run: Type.Optional(CloudRunRewriteSchema),
  },
  {
    ref: 'Rewrite',
    description:
      'A [`Rewrite`](https://firebase.google.com/docs/hosting/full-config#rewrites) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond as if the service were given the specified destination URL.',
  },
)

export type Rewrite = Static<typeof RewriteSchema>

export const ServingConfigSchema = Type.Object(
  {
    appAssociation: Type.Optional(
      Type.Union([Type.Literal('AUTO'), Type.Literal('NONE')], {
        description: 'How to handle well known App Association files.',
      }),
    ),
    cleanUrls: Type.Optional(
      Type.Boolean({
        description: 'Defines whether to drop the file extension from uploaded files.',
      }),
    ),
    headers: Type.Optional(
      Type.Array(HeaderSchema, {
        description:
          'An array of objects, where each object specifies a URL pattern that, if matched to the request URL path, triggers Hosting to apply the specified custom response headers.',
      }),
    ),
    i18n: Type.Optional(I18nConfigSchema),
    redirects: Type.Optional(
      Type.Array(RedirectSchema, {
        description:
          'An array of objects (called redirect rules), where each rule specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond with a redirect to the specified destination path.',
      }),
    ),
    rewrites: Type.Optional(
      Type.Array(RewriteSchema, {
        description:
          'An array of objects (called rewrite rules), where each rule specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond as if the service were given the specified destination URL.',
      }),
    ),
    trailingSlashBehavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRAILING_SLASH_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('ADD'),
          Type.Literal('REMOVE'),
        ],
        { description: 'Defines how to handle a trailing slash in the URL path.' },
      ),
    ),
  },
  {
    ref: 'ServingConfig',
    description:
      'The configuration for how incoming requests to a site should be routed and processed before serving content. The URL request paths are matched against the specified URL patterns in the configuration, then Hosting applies the applicable configuration according to a specific [priority order](https://firebase.google.com/docs/hosting/full-config#hosting_priority_order).',
  },
)

export type ServingConfig = Static<typeof ServingConfigSchema>

export const VersionSchema = Type.Object(
  {
    config: Type.Optional(ServingConfigSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time at which the version was created.' }),
    ),
    createUser: Type.Optional(ActingUserSchema),
    deleteTime: Type.Optional(
      Type.String({ description: 'Output only. The time at which the version was `DELETED`.' }),
    ),
    deleteUser: Type.Optional(ActingUserSchema),
    fileCount: Type.Optional(
      Type.String({
        description:
          'Output only. The total number of files associated with the version. This value is calculated after a version is `FINALIZED`.',
      }),
    ),
    finalizeTime: Type.Optional(
      Type.String({ description: 'Output only. The time at which the version was `FINALIZED`.' }),
    ),
    finalizeUser: Type.Optional(ActingUserSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The labels used for extra metadata and/or filtering.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The fully-qualified resource name for the version, in the format: sites/ SITE_ID/versions/VERSION_ID This name is provided in the response body when you call [`CreateVersion`](sites.versions/create).',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERSION_STATUS_UNSPECIFIED'),
          Type.Literal('CREATED'),
          Type.Literal('FINALIZED'),
          Type.Literal('DELETED'),
          Type.Literal('ABANDONED'),
          Type.Literal('EXPIRED'),
          Type.Literal('CLONING'),
        ],
        {
          description:
            'The deploy status of the version. For a successful deploy, call [`CreateVersion`](sites.versions/create) to make a new version (`CREATED` status), [upload all desired files](sites.versions/populateFiles) to the version, then [update](sites.versions/patch) the version to the `FINALIZED` status. Note that if you leave the version in the `CREATED` state for more than 12 hours, the system will automatically mark the version as `ABANDONED`. You can also change the status of a version to `DELETED` by calling [`DeleteVersion`](sites.versions/delete).',
        },
      ),
    ),
    versionBytes: Type.Optional(
      Type.String({
        description:
          'Output only. The total stored bytesize of the version. This value is calculated after a version is `FINALIZED`.',
      }),
    ),
  },
  {
    ref: 'Version',
    description:
      'A `Version` is a configuration and a collection of static files which determine how a site is displayed.',
  },
)

export type Version = Static<typeof VersionSchema>

export const ReleaseSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description:
          'The deploy description when the release was created. The value can be up to 512 characters.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The unique identifier for the release, in either of the following formats: - sites/SITE_ID/releases/RELEASE_ID - sites/SITE_ID/channels/CHANNEL_ID/releases/RELEASE_ID This name is provided in the response body when you call [`releases.create`](sites.releases/create) or [`channels.releases.create`](sites.channels.releases/create).',
      }),
    ),
    releaseTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the version is set to be public.',
      }),
    ),
    releaseUser: Type.Optional(ActingUserSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('DEPLOY'),
          Type.Literal('ROLLBACK'),
          Type.Literal('SITE_DISABLE'),
        ],
        {
          description:
            'Explains the reason for the release. Specify a value for this field only when creating a `SITE_DISABLE` type release.',
        },
      ),
    ),
    version: Type.Optional(VersionSchema),
  },
  {
    ref: 'Release',
    description:
      ' A `Release` is a particular [collection of configurations and files](sites.versions) that is set to be public at a particular time.',
  },
)

export type Release = Static<typeof ReleaseSchema>

export const ChannelSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the channel was created.',
        readOnly: true,
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          "The time at which the channel will be automatically deleted. If null, the channel will not be automatically deleted. This field is present in the output whether it's set directly or via the `ttl` field.",
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Text labels used for extra metadata and/or filtering.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The fully-qualified resource name for the channel, in the format: sites/ SITE_ID/channels/CHANNEL_ID',
      }),
    ),
    release: Type.Optional(ReleaseSchema),
    retainedReleaseCount: Type.Optional(
      Type.Integer({
        description:
          'The number of previous releases to retain on the channel for rollback or other purposes. Must be a number between 1-100. Defaults to 10 for new channels.',
      }),
    ),
    ttl: Type.Optional(
      Type.String({
        description:
          'Input only. A time-to-live for this channel. Sets `expire_time` to the provided duration past the time of the request.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the channel was last updated.',
        readOnly: true,
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          "Output only. The URL at which the content of this channel's current release can be viewed. This URL is a Firebase-provided subdomain of `web.app`. The content of this channel's current release can also be viewed at the Firebase-provided subdomain of `firebaseapp.com`. If this channel is the `live` channel for the Hosting site, then the content of this channel's current release can also be viewed at any connected custom domains.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Channel',
    description:
      'A `Channel` represents a stream of releases for a site. All sites have a default `live` channel that serves content to the Firebase-provided subdomains and any connected custom domains.',
  },
)

export type Channel = Static<typeof ChannelSchema>

export const PathFilterSchema = Type.Object(
  {
    regexes: Type.Optional(
      Type.Array(Type.String(), { description: 'An array of RegEx values by which to filter.' }),
    ),
  },
  { ref: 'PathFilter', description: 'A representation of filter path.' },
)

export type PathFilter = Static<typeof PathFilterSchema>

export const CloneVersionRequestSchema = Type.Object(
  {
    exclude: Type.Optional(PathFilterSchema),
    finalize: Type.Optional(
      Type.Boolean({
        description:
          'If true, the call to `CloneVersion` immediately finalizes the version after cloning is complete. If false, the cloned version will have a status of `CREATED`. Use [`UpdateVersion`](patch) to set the status of the version to `FINALIZED`.',
      }),
    ),
    include: Type.Optional(PathFilterSchema),
    sourceVersion: Type.Optional(
      Type.String({
        description:
          'Required. The unique identifier for the version to be cloned, in the format: sites/SITE_ID/versions/VERSION_ID',
      }),
    ),
  },
  { ref: 'CloneVersionRequest' },
)

export type CloneVersionRequest = Static<typeof CloneVersionRequestSchema>

export const DomainRedirectSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.String({ description: 'Required. The domain name to redirect to.' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('REDIRECT_TYPE_UNSPECIFIED'), Type.Literal('MOVED_PERMANENTLY')], {
        description: 'Required. The redirect status code.',
      }),
    ),
  },
  {
    ref: 'DomainRedirect',
    description:
      'Defines the behavior of a domain-level redirect. Domain redirects preserve the path of the redirect but replace the requested domain with the one specified in the redirect configuration.',
  },
)

export type DomainRedirect = Static<typeof DomainRedirectSchema>

export const DomainProvisioningSchema = Type.Object(
  {
    certChallengeDiscoveredTxt: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The TXT records (for the certificate challenge) that were found at the last DNS fetch.',
      }),
    ),
    certChallengeDns: Type.Optional(CertDnsChallengeSchema),
    certChallengeHttp: Type.Optional(CertHttpChallengeSchema),
    certStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('CERT_STATUS_UNSPECIFIED'),
          Type.Literal('CERT_PENDING'),
          Type.Literal('CERT_MISSING'),
          Type.Literal('CERT_PROCESSING'),
          Type.Literal('CERT_PROPAGATING'),
          Type.Literal('CERT_ACTIVE'),
          Type.Literal('CERT_ERROR'),
        ],
        {
          description:
            'The certificate provisioning status; updated when Firebase Hosting provisions an SSL certificate for the domain.',
        },
      ),
    ),
    discoveredIps: Type.Optional(
      Type.Array(Type.String(), { description: 'The IPs found at the last DNS fetch.' }),
    ),
    dnsFetchTime: Type.Optional(
      Type.String({ description: 'The time at which the last DNS fetch occurred.' }),
    ),
    dnsStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('DNS_STATUS_UNSPECIFIED'),
          Type.Literal('DNS_PENDING'),
          Type.Literal('DNS_MISSING'),
          Type.Literal('DNS_PARTIAL_MATCH'),
          Type.Literal('DNS_MATCH'),
          Type.Literal('DNS_EXTRANEOUS_MATCH'),
        ],
        { description: 'The DNS record match status as of the last DNS fetch.' },
      ),
    ),
    expectedIps: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of IPs to which the domain is expected to resolve.',
      }),
    ),
  },
  {
    ref: 'DomainProvisioning',
    description: 'The current certificate provisioning status information for a domain.',
  },
)

export type DomainProvisioning = Static<typeof DomainProvisioningSchema>

export const DomainSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.String({ description: 'Required. The domain name of the association.' }),
    ),
    domainRedirect: Type.Optional(DomainRedirectSchema),
    provisioning: Type.Optional(DomainProvisioningSchema),
    site: Type.Optional(
      Type.String({ description: 'Required. The site name of the association.' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('DOMAIN_STATUS_UNSPECIFIED'),
          Type.Literal('DOMAIN_CHANGE_PENDING'),
          Type.Literal('DOMAIN_ACTIVE'),
          Type.Literal('DOMAIN_VERIFICATION_REQUIRED'),
          Type.Literal('DOMAIN_VERIFICATION_LOST'),
        ],
        { description: 'Output only. Additional status of the domain association.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The time at which the domain was last updated.' }),
    ),
  },
  { ref: 'Domain', description: 'The intended behavior and status information of a domain.' },
)

export type Domain = Static<typeof DomainSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ListChannelsResponseSchema = Type.Object(
  {
    channels: Type.Optional(Type.Array(ChannelSchema, { description: 'The list of channels.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListChannels`. Page tokens are short-lived and should not be stored.',
      }),
    ),
  },
  { ref: 'ListChannelsResponse' },
)

export type ListChannelsResponse = Static<typeof ListChannelsResponseSchema>

export const ListDomainsResponseSchema = Type.Object(
  {
    domains: Type.Optional(
      Type.Array(DomainSchema, { description: 'The list of domains, if any exist.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The pagination token, if more results exist.' }),
    ),
  },
  { ref: 'ListDomainsResponse', description: 'The response to listing Domains.' },
)

export type ListDomainsResponse = Static<typeof ListDomainsResponseSchema>

export const ListReleasesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListReleases`. Page tokens are short-lived and should not be stored.',
      }),
    ),
    releases: Type.Optional(
      Type.Array(ReleaseSchema, {
        description: 'The list of hashes of files that still need to be uploaded, if any exist.',
      }),
    ),
  },
  { ref: 'ListReleasesResponse' },
)

export type ListReleasesResponse = Static<typeof ListReleasesResponseSchema>

export const SiteSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({
        description:
          'Optional. The [ID of a Web App](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.webApps#WebApp.FIELDS.app_id) associated with the Hosting site.',
      }),
    ),
    defaultUrl: Type.Optional(
      Type.String({
        description: 'Output only. The default URL for the Hosting site.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. User-specified labels for the Hosting site.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Output only. The fully-qualified resource name of the Hosting site, in the format: projects/PROJECT_IDENTIFIER/sites/SITE_ID PROJECT_IDENTIFIER: the Firebase project's [`ProjectNumber`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510).",
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('DEFAULT_SITE'), Type.Literal('USER_SITE')],
        {
          description:
            'Output only. The type of Hosting site. Every Firebase project has a `DEFAULT_SITE`, which is created when Hosting is provisioned for the project. All additional sites are `USER_SITE`.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'Site', description: 'A `Site` represents a Firebase Hosting site.' },
)

export type Site = Static<typeof SiteSchema>

export const ListSitesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListSites`. Page tokens are short-lived and should not be stored.',
      }),
    ),
    sites: Type.Optional(
      Type.Array(SiteSchema, {
        description: 'A list of Site objects associated with the specified Firebase project.',
      }),
    ),
  },
  { ref: 'ListSitesResponse' },
)

export type ListSitesResponse = Static<typeof ListSitesResponseSchema>

export const VersionFileSchema = Type.Object(
  {
    hash: Type.Optional(Type.String({ description: 'The SHA256 content hash of the file.' })),
    path: Type.Optional(
      Type.String({ description: "The URI at which the file's content should display." }),
    ),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('STATUS_UNSPECIFIED'), Type.Literal('EXPECTED'), Type.Literal('ACTIVE')],
        {
          description:
            'Output only. The current status of a particular file in the specified version. The value will be either `pending upload` or `uploaded`.',
        },
      ),
    ),
  },
  { ref: 'VersionFile', description: 'A static content file that is part of a version.' },
)

export type VersionFile = Static<typeof VersionFileSchema>

export const ListVersionFilesResponseSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(VersionFileSchema, {
        description: ' The list of paths to the hashes of the files in the specified version.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListVersionFiles`. Page tokens are short-lived and should not be stored.',
      }),
    ),
  },
  { ref: 'ListVersionFilesResponse' },
)

export type ListVersionFilesResponse = Static<typeof ListVersionFilesResponseSchema>

export const ListVersionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListVersions`. Page tokens are short-lived and should not be stored.',
      }),
    ),
    versions: Type.Optional(
      Type.Array(VersionSchema, { description: 'The list of versions, if any exist.' }),
    ),
  },
  { ref: 'ListVersionsResponse' },
)

export type ListVersionsResponse = Static<typeof ListVersionsResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const PopulateVersionFilesRequestSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A set of file paths to the hashes corresponding to assets that should be added to the version. A file path to an empty hash will remove the path from the version. Calculate a hash by Gzipping the file then taking the SHA256 hash of the newly compressed file.',
      }),
    ),
  },
  { ref: 'PopulateVersionFilesRequest' },
)

export type PopulateVersionFilesRequest = Static<typeof PopulateVersionFilesRequestSchema>

export const PopulateVersionFilesResponseSchema = Type.Object(
  {
    uploadRequiredHashes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The content hashes of the specified files that need to be uploaded to the specified URL.',
      }),
    ),
    uploadUrl: Type.Optional(
      Type.String({
        description:
          'The URL to which the files should be uploaded, in the format: "https://upload-firebasehosting.googleapis.com/upload/sites/SITE_ID /versions/VERSION_ID/files" Perform a multipart `POST` of the Gzipped file contents to the URL using a forward slash and the hash of the file appended to the end.',
      }),
    ),
  },
  { ref: 'PopulateVersionFilesResponse' },
)

export type PopulateVersionFilesResponse = Static<typeof PopulateVersionFilesResponseSchema>

export const SiteConfigSchema = Type.Object(
  {
    cloudLoggingEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not web requests made by site visitors are logged via Cloud Logging.',
      }),
    ),
    maxVersions: Type.Optional(
      Type.String({
        description:
          'The number of FINALIZED versions that will be held for a site before automatic deletion. When a new version is deployed, content for versions in storage in excess of this number will be deleted, and will no longer be billed for storage usage. Oldest versions will be deleted first; sites are created with an unlimited number of max_versions by default.',
      }),
    ),
  },
  {
    ref: 'SiteConfig',
    description:
      'A `SiteConfig` contains metadata associated with a specific site that controls Firebase Hosting serving behavior',
  },
)

export type SiteConfig = Static<typeof SiteConfigSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
