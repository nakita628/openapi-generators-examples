import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActingUserSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('The email address of the user when the user performed the action.'),
      ),
      imageUrl: v.pipe(
        v.string(),
        v.description(
          'A profile image URL for the user. May not be present if the user has changed their email address or deleted their account.',
        ),
      ),
    }),
  ),
  v.description(
    'Contains metadata about the user who performed an action, such as creating a release or finalizing a version.',
  ),
)

export type ActingUser = v.InferOutput<typeof ActingUserSchema>

export const CertDnsChallengeSchema = v.pipe(
  v.partial(
    v.object({
      domainName: v.pipe(
        v.string(),
        v.description('The domain name upon which the DNS challenge must be satisfied.'),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          'The value that must be present as a TXT record on the domain name to satisfy the challenge.',
        ),
      ),
    }),
  ),
  v.description('Represents a DNS certificate challenge.'),
)

export type CertDnsChallenge = v.InferOutput<typeof CertDnsChallengeSchema>

export const CertHttpChallengeSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(
        v.string(),
        v.description(
          'The URL path on which to serve the specified token to satisfy the certificate challenge.',
        ),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          'The token to serve at the specified URL path to satisfy the certificate challenge.',
        ),
      ),
    }),
  ),
  v.description('Represents an HTTP certificate challenge.'),
)

export type CertHttpChallenge = v.InferOutput<typeof CertHttpChallengeSchema>

export const HeaderSchema = v.pipe(
  v.partial(
    v.object({
      glob: v.pipe(
        v.string(),
        v.description(
          'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
        ),
      ),
      headers: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Required. The additional headers to add to the response.'),
      ),
      regex: v.pipe(
        v.string(),
        v.description(
          'The user-supplied RE2 regular expression to match against the request URL path.',
        ),
      ),
    }),
  ),
  v.description(
    'A [`Header`](https://firebase.google.com/docs/hosting/full-config#headers) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to apply the specified custom response headers.',
  ),
)

export type Header = v.InferOutput<typeof HeaderSchema>

export const I18nConfigSchema = v.pipe(
  v.partial(
    v.object({
      root: v.pipe(
        v.string(),
        v.description(
          'Required. The user-supplied path where country and language specific content will be looked for within the public directory.',
        ),
      ),
    }),
  ),
  v.description('If provided, i18n rewrites are enabled.'),
)

export type I18nConfig = v.InferOutput<typeof I18nConfigSchema>

export const RedirectSchema = v.pipe(
  v.partial(
    v.object({
      glob: v.pipe(
        v.string(),
        v.description(
          'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Required. The value to put in the HTTP location header of the response. The location can contain capture group values from the pattern using a `:` prefix to identify the segment and an optional `*` to capture the rest of the URL. For example: "glob": "/:capture*", "statusCode": 301, "location": "https://example.com/foo/:capture"',
        ),
      ),
      regex: v.pipe(
        v.string(),
        v.description(
          'The user-supplied RE2 regular expression to match against the request URL path.',
        ),
      ),
      statusCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The status HTTP code to return in the response. It must be a valid 3xx status code.',
        ),
      ),
    }),
  ),
  v.description(
    'A [`Redirect`](https://firebase.google.com/docs/hosting/full-config#redirects) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond with a redirect to the specified destination path.',
  ),
)

export type Redirect = v.InferOutput<typeof RedirectSchema>

export const CloudRunRewriteSchema = v.pipe(
  v.partial(
    v.object({
      region: v.pipe(
        v.string(),
        v.description(
          'Optional. User-provided region where the Cloud Run service is hosted. Defaults to `us-central1` if not supplied.',
        ),
      ),
      serviceId: v.pipe(
        v.string(),
        v.description('Required. User-defined ID of the Cloud Run service.'),
      ),
    }),
  ),
  v.description(
    'A configured rewrite that directs requests to a Cloud Run service. If the Cloud Run service does not exist when setting or updating your Firebase Hosting configuration, then the request fails. Any errors from the Cloud Run service are passed to the end user (for example, if you delete a service, any requests directed to that service receive a `404` error).',
  ),
)

export type CloudRunRewrite = v.InferOutput<typeof CloudRunRewriteSchema>

export const RewriteSchema = v.pipe(
  v.partial(
    v.object({
      dynamicLinks: v.pipe(
        v.boolean(),
        v.description('The request will be forwarded to Firebase Dynamic Links.'),
      ),
      function: v.pipe(
        v.string(),
        v.description(
          'The function to proxy requests to. Must match the exported function name exactly.',
        ),
      ),
      functionRegion: v.pipe(
        v.string(),
        v.description(
          'Optional. Specify a Cloud region for rewritten Functions invocations. If not provided, defaults to us-central1.',
        ),
      ),
      glob: v.pipe(
        v.string(),
        v.description(
          'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
        ),
      ),
      path: v.pipe(v.string(), v.description('The URL path to rewrite the request to.')),
      regex: v.pipe(
        v.string(),
        v.description(
          'The user-supplied RE2 regular expression to match against the request URL path.',
        ),
      ),
      run: v.pipe(
        CloudRunRewriteSchema,
        v.description('The request will be forwarded to Cloud Run.'),
      ),
    }),
  ),
  v.description(
    'A [`Rewrite`](https://firebase.google.com/docs/hosting/full-config#rewrites) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond as if the service were given the specified destination URL.',
  ),
)

export type Rewrite = v.InferOutput<typeof RewriteSchema>

export const ServingConfigSchema = v.pipe(
  v.partial(
    v.object({
      appAssociation: v.pipe(
        v.picklist(['AUTO', 'NONE']),
        v.description('How to handle well known App Association files.'),
      ),
      cleanUrls: v.pipe(
        v.boolean(),
        v.description('Defines whether to drop the file extension from uploaded files.'),
      ),
      headers: v.pipe(
        v.array(HeaderSchema),
        v.description(
          'An array of objects, where each object specifies a URL pattern that, if matched to the request URL path, triggers Hosting to apply the specified custom response headers.',
        ),
      ),
      i18n: v.pipe(I18nConfigSchema, v.description('Optional. Defines i18n rewrite behavior.')),
      redirects: v.pipe(
        v.array(RedirectSchema),
        v.description(
          'An array of objects (called redirect rules), where each rule specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond with a redirect to the specified destination path.',
        ),
      ),
      rewrites: v.pipe(
        v.array(RewriteSchema),
        v.description(
          'An array of objects (called rewrite rules), where each rule specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond as if the service were given the specified destination URL.',
        ),
      ),
      trailingSlashBehavior: v.pipe(
        v.picklist(['TRAILING_SLASH_BEHAVIOR_UNSPECIFIED', 'ADD', 'REMOVE']),
        v.description('Defines how to handle a trailing slash in the URL path.'),
      ),
    }),
  ),
  v.description(
    'The configuration for how incoming requests to a site should be routed and processed before serving content. The URL request paths are matched against the specified URL patterns in the configuration, then Hosting applies the applicable configuration according to a specific [priority order](https://firebase.google.com/docs/hosting/full-config#hosting_priority_order).',
  ),
)

export type ServingConfig = v.InferOutput<typeof ServingConfigSchema>

export const VersionSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(
        ServingConfigSchema,
        v.description(
          'The configuration for the behavior of the site. This configuration exists in the [`firebase.json`](https://firebase.google.com/docs/cli/#the_firebasejson_file) file.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the version was created.'),
      ),
      createUser: v.pipe(
        ActingUserSchema,
        v.description('Output only. Identifies the user who created the version.'),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the version was `DELETED`.'),
      ),
      deleteUser: v.pipe(
        ActingUserSchema,
        v.description('Output only. Identifies the user who `DELETED` the version.'),
      ),
      fileCount: v.pipe(
        v.string(),
        v.description(
          'Output only. The total number of files associated with the version. This value is calculated after a version is `FINALIZED`.',
        ),
      ),
      finalizeTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the version was `FINALIZED`.'),
      ),
      finalizeUser: v.pipe(
        ActingUserSchema,
        v.description('Output only. Identifies the user who `FINALIZED` the version.'),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The labels used for extra metadata and/or filtering.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The fully-qualified resource name for the version, in the format: sites/ SITE_ID/versions/VERSION_ID This name is provided in the response body when you call [`CreateVersion`](sites.versions/create).',
        ),
      ),
      status: v.pipe(
        v.picklist([
          'VERSION_STATUS_UNSPECIFIED',
          'CREATED',
          'FINALIZED',
          'DELETED',
          'ABANDONED',
          'EXPIRED',
          'CLONING',
        ]),
        v.description(
          'The deploy status of the version. For a successful deploy, call [`CreateVersion`](sites.versions/create) to make a new version (`CREATED` status), [upload all desired files](sites.versions/populateFiles) to the version, then [update](sites.versions/patch) the version to the `FINALIZED` status. Note that if you leave the version in the `CREATED` state for more than 12 hours, the system will automatically mark the version as `ABANDONED`. You can also change the status of a version to `DELETED` by calling [`DeleteVersion`](sites.versions/delete).',
        ),
      ),
      versionBytes: v.pipe(
        v.string(),
        v.description(
          'Output only. The total stored bytesize of the version. This value is calculated after a version is `FINALIZED`.',
        ),
      ),
    }),
  ),
  v.description(
    'A `Version` is a configuration and a collection of static files which determine how a site is displayed.',
  ),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const ReleaseSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description(
          'The deploy description when the release was created. The value can be up to 512 characters.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique identifier for the release, in either of the following formats: - sites/SITE_ID/releases/RELEASE_ID - sites/SITE_ID/channels/CHANNEL_ID/releases/RELEASE_ID This name is provided in the response body when you call [`releases.create`](sites.releases/create) or [`channels.releases.create`](sites.channels.releases/create).',
        ),
      ),
      releaseTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the version is set to be public.'),
      ),
      releaseUser: v.pipe(
        ActingUserSchema,
        v.description('Output only. Identifies the user who created the release.'),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'DEPLOY', 'ROLLBACK', 'SITE_DISABLE']),
        v.description(
          'Explains the reason for the release. Specify a value for this field only when creating a `SITE_DISABLE` type release.',
        ),
      ),
      version: v.pipe(
        VersionSchema,
        v.description('Output only. The configuration and content that was released.'),
      ),
    }),
  ),
  v.description(
    ' A `Release` is a particular [collection of configurations and files](sites.versions) that is set to be public at a particular time.',
  ),
)

export type Release = v.InferOutput<typeof ReleaseSchema>

export const ChannelSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the channel was created.'),
        v.metadata({ readOnly: true }),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          "The time at which the channel will be automatically deleted. If null, the channel will not be automatically deleted. This field is present in the output whether it's set directly or via the `ttl` field.",
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Text labels used for extra metadata and/or filtering.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The fully-qualified resource name for the channel, in the format: sites/ SITE_ID/channels/CHANNEL_ID',
        ),
      ),
      release: v.pipe(
        ReleaseSchema,
        v.description('Output only. The current release for the channel, if any.'),
        v.metadata({ readOnly: true }),
      ),
      retainedReleaseCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of previous releases to retain on the channel for rollback or other purposes. Must be a number between 1-100. Defaults to 10 for new channels.',
        ),
      ),
      ttl: v.pipe(
        v.string(),
        v.description(
          'Input only. A time-to-live for this channel. Sets `expire_time` to the provided duration past the time of the request.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the channel was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          "Output only. The URL at which the content of this channel's current release can be viewed. This URL is a Firebase-provided subdomain of `web.app`. The content of this channel's current release can also be viewed at the Firebase-provided subdomain of `firebaseapp.com`. If this channel is the `live` channel for the Hosting site, then the content of this channel's current release can also be viewed at any connected custom domains.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A `Channel` represents a stream of releases for a site. All sites have a default `live` channel that serves content to the Firebase-provided subdomains and any connected custom domains.',
  ),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const PathFilterSchema = v.pipe(
  v.partial(
    v.object({
      regexes: v.pipe(
        v.array(v.string()),
        v.description('An array of RegEx values by which to filter.'),
      ),
    }),
  ),
  v.description('A representation of filter path.'),
)

export type PathFilter = v.InferOutput<typeof PathFilterSchema>

export const CloneVersionRequestSchema = v.partial(
  v.object({
    exclude: v.pipe(
      PathFilterSchema,
      v.description(
        'If provided, only paths that do not match any of the RegEx values in this list will be included in the new version.',
      ),
    ),
    finalize: v.pipe(
      v.boolean(),
      v.description(
        'If true, the call to `CloneVersion` immediately finalizes the version after cloning is complete. If false, the cloned version will have a status of `CREATED`. Use [`UpdateVersion`](patch) to set the status of the version to `FINALIZED`.',
      ),
    ),
    include: v.pipe(
      PathFilterSchema,
      v.description(
        'If provided, only paths that match one or more RegEx values in this list will be included in the new version.',
      ),
    ),
    sourceVersion: v.pipe(
      v.string(),
      v.description(
        'Required. The unique identifier for the version to be cloned, in the format: sites/SITE_ID/versions/VERSION_ID',
      ),
    ),
  }),
)

export type CloneVersionRequest = v.InferOutput<typeof CloneVersionRequestSchema>

export const DomainRedirectSchema = v.pipe(
  v.partial(
    v.object({
      domainName: v.pipe(v.string(), v.description('Required. The domain name to redirect to.')),
      type: v.pipe(
        v.picklist(['REDIRECT_TYPE_UNSPECIFIED', 'MOVED_PERMANENTLY']),
        v.description('Required. The redirect status code.'),
      ),
    }),
  ),
  v.description(
    'Defines the behavior of a domain-level redirect. Domain redirects preserve the path of the redirect but replace the requested domain with the one specified in the redirect configuration.',
  ),
)

export type DomainRedirect = v.InferOutput<typeof DomainRedirectSchema>

export const DomainProvisioningSchema = v.pipe(
  v.partial(
    v.object({
      certChallengeDiscoveredTxt: v.pipe(
        v.array(v.string()),
        v.description(
          'The TXT records (for the certificate challenge) that were found at the last DNS fetch.',
        ),
      ),
      certChallengeDns: v.pipe(
        CertDnsChallengeSchema,
        v.description('The DNS challenge for generating a certificate.'),
      ),
      certChallengeHttp: v.pipe(
        CertHttpChallengeSchema,
        v.description('The HTTP challenge for generating a certificate.'),
      ),
      certStatus: v.pipe(
        v.picklist([
          'CERT_STATUS_UNSPECIFIED',
          'CERT_PENDING',
          'CERT_MISSING',
          'CERT_PROCESSING',
          'CERT_PROPAGATING',
          'CERT_ACTIVE',
          'CERT_ERROR',
        ]),
        v.description(
          'The certificate provisioning status; updated when Firebase Hosting provisions an SSL certificate for the domain.',
        ),
      ),
      discoveredIps: v.pipe(
        v.array(v.string()),
        v.description('The IPs found at the last DNS fetch.'),
      ),
      dnsFetchTime: v.pipe(
        v.string(),
        v.description('The time at which the last DNS fetch occurred.'),
      ),
      dnsStatus: v.pipe(
        v.picklist([
          'DNS_STATUS_UNSPECIFIED',
          'DNS_PENDING',
          'DNS_MISSING',
          'DNS_PARTIAL_MATCH',
          'DNS_MATCH',
          'DNS_EXTRANEOUS_MATCH',
        ]),
        v.description('The DNS record match status as of the last DNS fetch.'),
      ),
      expectedIps: v.pipe(
        v.array(v.string()),
        v.description('The list of IPs to which the domain is expected to resolve.'),
      ),
    }),
  ),
  v.description('The current certificate provisioning status information for a domain.'),
)

export type DomainProvisioning = v.InferOutput<typeof DomainProvisioningSchema>

export const DomainSchema = v.pipe(
  v.partial(
    v.object({
      domainName: v.pipe(
        v.string(),
        v.description('Required. The domain name of the association.'),
      ),
      domainRedirect: v.pipe(
        DomainRedirectSchema,
        v.description('If set, the domain should redirect with the provided parameters.'),
      ),
      provisioning: v.pipe(
        DomainProvisioningSchema,
        v.description(
          'Output only. Information about the provisioning of certificates and the health of the DNS resolution for the domain.',
        ),
      ),
      site: v.pipe(v.string(), v.description('Required. The site name of the association.')),
      status: v.pipe(
        v.picklist([
          'DOMAIN_STATUS_UNSPECIFIED',
          'DOMAIN_CHANGE_PENDING',
          'DOMAIN_ACTIVE',
          'DOMAIN_VERIFICATION_REQUIRED',
          'DOMAIN_VERIFICATION_LOST',
        ]),
        v.description('Output only. Additional status of the domain association.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the domain was last updated.'),
      ),
    }),
  ),
  v.description('The intended behavior and status information of a domain.'),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const ListChannelsResponseSchema = v.partial(
  v.object({
    channels: v.pipe(v.array(ChannelSchema), v.description('The list of channels.')),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListChannels`. Page tokens are short-lived and should not be stored.',
      ),
    ),
  }),
)

export type ListChannelsResponse = v.InferOutput<typeof ListChannelsResponseSchema>

export const ListDomainsResponseSchema = v.pipe(
  v.partial(
    v.object({
      domains: v.pipe(v.array(DomainSchema), v.description('The list of domains, if any exist.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The pagination token, if more results exist.'),
      ),
    }),
  ),
  v.description('The response to listing Domains.'),
)

export type ListDomainsResponse = v.InferOutput<typeof ListDomainsResponseSchema>

export const ListReleasesResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListReleases`. Page tokens are short-lived and should not be stored.',
      ),
    ),
    releases: v.pipe(
      v.array(ReleaseSchema),
      v.description('The list of hashes of files that still need to be uploaded, if any exist.'),
    ),
  }),
)

export type ListReleasesResponse = v.InferOutput<typeof ListReleasesResponseSchema>

export const SiteSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.pipe(
        v.string(),
        v.description(
          'Optional. The [ID of a Web App](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.webApps#WebApp.FIELDS.app_id) associated with the Hosting site.',
        ),
      ),
      defaultUrl: v.pipe(
        v.string(),
        v.description('Output only. The default URL for the Hosting site.'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. User-specified labels for the Hosting site.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "Output only. The fully-qualified resource name of the Hosting site, in the format: projects/PROJECT_IDENTIFIER/sites/SITE_ID PROJECT_IDENTIFIER: the Firebase project's [`ProjectNumber`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510).",
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'DEFAULT_SITE', 'USER_SITE']),
        v.description(
          'Output only. The type of Hosting site. Every Firebase project has a `DEFAULT_SITE`, which is created when Hosting is provisioned for the project. All additional sites are `USER_SITE`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A `Site` represents a Firebase Hosting site.'),
)

export type Site = v.InferOutput<typeof SiteSchema>

export const ListSitesResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListSites`. Page tokens are short-lived and should not be stored.',
      ),
    ),
    sites: v.pipe(
      v.array(SiteSchema),
      v.description('A list of Site objects associated with the specified Firebase project.'),
    ),
  }),
)

export type ListSitesResponse = v.InferOutput<typeof ListSitesResponseSchema>

export const VersionFileSchema = v.pipe(
  v.partial(
    v.object({
      hash: v.pipe(v.string(), v.description('The SHA256 content hash of the file.')),
      path: v.pipe(
        v.string(),
        v.description("The URI at which the file's content should display."),
      ),
      status: v.pipe(
        v.picklist(['STATUS_UNSPECIFIED', 'EXPECTED', 'ACTIVE']),
        v.description(
          'Output only. The current status of a particular file in the specified version. The value will be either `pending upload` or `uploaded`.',
        ),
      ),
    }),
  ),
  v.description('A static content file that is part of a version.'),
)

export type VersionFile = v.InferOutput<typeof VersionFileSchema>

export const ListVersionFilesResponseSchema = v.partial(
  v.object({
    files: v.pipe(
      v.array(VersionFileSchema),
      v.description(' The list of paths to the hashes of the files in the specified version.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListVersionFiles`. Page tokens are short-lived and should not be stored.',
      ),
    ),
  }),
)

export type ListVersionFilesResponse = v.InferOutput<typeof ListVersionFilesResponseSchema>

export const ListVersionsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListVersions`. Page tokens are short-lived and should not be stored.',
      ),
    ),
    versions: v.pipe(v.array(VersionSchema), v.description('The list of versions, if any exist.')),
  }),
)

export type ListVersionsResponse = v.InferOutput<typeof ListVersionsResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const PopulateVersionFilesRequestSchema = v.partial(
  v.object({
    files: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'A set of file paths to the hashes corresponding to assets that should be added to the version. A file path to an empty hash will remove the path from the version. Calculate a hash by Gzipping the file then taking the SHA256 hash of the newly compressed file.',
      ),
    ),
  }),
)

export type PopulateVersionFilesRequest = v.InferOutput<typeof PopulateVersionFilesRequestSchema>

export const PopulateVersionFilesResponseSchema = v.partial(
  v.object({
    uploadRequiredHashes: v.pipe(
      v.array(v.string()),
      v.description(
        'The content hashes of the specified files that need to be uploaded to the specified URL.',
      ),
    ),
    uploadUrl: v.pipe(
      v.string(),
      v.description(
        'The URL to which the files should be uploaded, in the format: "https://upload-firebasehosting.googleapis.com/upload/sites/SITE_ID /versions/VERSION_ID/files" Perform a multipart `POST` of the Gzipped file contents to the URL using a forward slash and the hash of the file appended to the end.',
      ),
    ),
  }),
)

export type PopulateVersionFilesResponse = v.InferOutput<typeof PopulateVersionFilesResponseSchema>

export const SiteConfigSchema = v.pipe(
  v.partial(
    v.object({
      cloudLoggingEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not web requests made by site visitors are logged via Cloud Logging.',
        ),
      ),
      maxVersions: v.pipe(
        v.string(),
        v.description(
          'The number of FINALIZED versions that will be held for a site before automatic deletion. When a new version is deployed, content for versions in storage in excess of this number will be deleted, and will no longer be billed for storage usage. Oldest versions will be deleted first; sites are created with an unlimited number of max_versions by default.',
        ),
      ),
    }),
  ),
  v.description(
    'A `SiteConfig` contains metadata associated with a specific site that controls Firebase Hosting serving behavior',
  ),
)

export type SiteConfig = v.InferOutput<typeof SiteConfigSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: VersionSchema,
})

export const putV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DomainSchema,
  response: DomainSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: VersionSchema,
  response: VersionSchema,
})

export const getV1beta1ParentChannelsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListChannelsResponseSchema,
})

export const postV1beta1ParentChannelsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      channelId: v.string(),
    }),
  ),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getV1beta1ParentDomainsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListDomainsResponseSchema,
})

export const postV1beta1ParentDomainsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DomainSchema,
  response: DomainSchema,
})

export const getV1beta1ParentFilesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      status: v.picklist(['STATUS_UNSPECIFIED', 'EXPECTED', 'ACTIVE']),
    }),
  ),
  response: ListVersionFilesResponseSchema,
})

export const getV1beta1ParentReleasesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListReleasesResponseSchema,
})

export const postV1beta1ParentReleasesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      versionName: v.string(),
    }),
  ),
  json: ReleaseSchema,
  response: ReleaseSchema,
})

export const getV1beta1ParentSitesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListSitesResponseSchema,
})

export const postV1beta1ParentSitesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      siteId: v.string(),
    }),
  ),
  json: SiteSchema,
  response: SiteSchema,
})

export const getV1beta1ParentVersionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListVersionsResponseSchema,
})

export const postV1beta1ParentVersionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      sizeBytes: v.string(),
      versionId: v.string(),
    }),
  ),
  json: VersionSchema,
  response: VersionSchema,
})

export const postV1beta1ParentVersionsCloneHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CloneVersionRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ParentPopulateFilesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PopulateVersionFilesRequestSchema,
  response: PopulateVersionFilesResponseSchema,
})
