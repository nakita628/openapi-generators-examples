import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActingUserSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'The email address of the user when the user performed the action.' })
      .exactOptional(),
    imageUrl: z
      .string()
      .meta({
        description:
          'A profile image URL for the user. May not be present if the user has changed their email address or deleted their account.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains metadata about the user who performed an action, such as creating a release or finalizing a version.',
  })

export type ActingUser = z.infer<typeof ActingUserSchema>

export const CertDnsChallengeSchema = z
  .object({
    domainName: z
      .string()
      .meta({ description: 'The domain name upon which the DNS challenge must be satisfied.' })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'The value that must be present as a TXT record on the domain name to satisfy the challenge.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a DNS certificate challenge.' })

export type CertDnsChallenge = z.infer<typeof CertDnsChallengeSchema>

export const CertHttpChallengeSchema = z
  .object({
    path: z
      .string()
      .meta({
        description:
          'The URL path on which to serve the specified token to satisfy the certificate challenge.',
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'The token to serve at the specified URL path to satisfy the certificate challenge.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an HTTP certificate challenge.' })

export type CertHttpChallenge = z.infer<typeof CertHttpChallengeSchema>

export const HeaderSchema = z
  .object({
    glob: z
      .string()
      .meta({
        description:
          'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
      })
      .exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'Required. The additional headers to add to the response.' })
      .exactOptional(),
    regex: z
      .string()
      .meta({
        description:
          'The user-supplied RE2 regular expression to match against the request URL path.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A [`Header`](https://firebase.google.com/docs/hosting/full-config#headers) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to apply the specified custom response headers.',
  })

export type Header = z.infer<typeof HeaderSchema>

export const I18nConfigSchema = z
  .object({
    root: z
      .string()
      .meta({
        description:
          'Required. The user-supplied path where country and language specific content will be looked for within the public directory.',
      })
      .exactOptional(),
  })
  .meta({ description: 'If provided, i18n rewrites are enabled.' })

export type I18nConfig = z.infer<typeof I18nConfigSchema>

export const RedirectSchema = z
  .object({
    glob: z
      .string()
      .meta({
        description:
          'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Required. The value to put in the HTTP location header of the response. The location can contain capture group values from the pattern using a `:` prefix to identify the segment and an optional `*` to capture the rest of the URL. For example: "glob": "/:capture*", "statusCode": 301, "location": "https://example.com/foo/:capture"',
      })
      .exactOptional(),
    regex: z
      .string()
      .meta({
        description:
          'The user-supplied RE2 regular expression to match against the request URL path.',
      })
      .exactOptional(),
    statusCode: z
      .int32()
      .meta({
        description:
          'Required. The status HTTP code to return in the response. It must be a valid 3xx status code.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A [`Redirect`](https://firebase.google.com/docs/hosting/full-config#redirects) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond with a redirect to the specified destination path.',
  })

export type Redirect = z.infer<typeof RedirectSchema>

export const CloudRunRewriteSchema = z
  .object({
    region: z
      .string()
      .meta({
        description:
          'Optional. User-provided region where the Cloud Run service is hosted. Defaults to `us-central1` if not supplied.',
      })
      .exactOptional(),
    serviceId: z
      .string()
      .meta({ description: 'Required. User-defined ID of the Cloud Run service.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A configured rewrite that directs requests to a Cloud Run service. If the Cloud Run service does not exist when setting or updating your Firebase Hosting configuration, then the request fails. Any errors from the Cloud Run service are passed to the end user (for example, if you delete a service, any requests directed to that service receive a `404` error).',
  })

export type CloudRunRewrite = z.infer<typeof CloudRunRewriteSchema>

export const RewriteSchema = z
  .object({
    dynamicLinks: z
      .boolean()
      .meta({ description: 'The request will be forwarded to Firebase Dynamic Links.' })
      .exactOptional(),
    function: z
      .string()
      .meta({
        description:
          'The function to proxy requests to. Must match the exported function name exactly.',
      })
      .exactOptional(),
    functionRegion: z
      .string()
      .meta({
        description:
          'Optional. Specify a Cloud region for rewritten Functions invocations. If not provided, defaults to us-central1.',
      })
      .exactOptional(),
    glob: z
      .string()
      .meta({
        description:
          'The user-supplied [glob](https://firebase.google.com/docs/hosting/full-config#glob_pattern_matching) to match against the request URL path.',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'The URL path to rewrite the request to.' })
      .exactOptional(),
    regex: z
      .string()
      .meta({
        description:
          'The user-supplied RE2 regular expression to match against the request URL path.',
      })
      .exactOptional(),
    run: CloudRunRewriteSchema.meta({
      description: 'The request will be forwarded to Cloud Run.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A [`Rewrite`](https://firebase.google.com/docs/hosting/full-config#rewrites) specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond as if the service were given the specified destination URL.',
  })

export type Rewrite = z.infer<typeof RewriteSchema>

export const ServingConfigSchema = z
  .object({
    appAssociation: z
      .enum(['AUTO', 'NONE'])
      .meta({ description: 'How to handle well known App Association files.' })
      .exactOptional(),
    cleanUrls: z
      .boolean()
      .meta({ description: 'Defines whether to drop the file extension from uploaded files.' })
      .exactOptional(),
    headers: z
      .array(HeaderSchema)
      .meta({
        description:
          'An array of objects, where each object specifies a URL pattern that, if matched to the request URL path, triggers Hosting to apply the specified custom response headers.',
      })
      .exactOptional(),
    i18n: I18nConfigSchema.meta({
      description: 'Optional. Defines i18n rewrite behavior.',
    }).exactOptional(),
    redirects: z
      .array(RedirectSchema)
      .meta({
        description:
          'An array of objects (called redirect rules), where each rule specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond with a redirect to the specified destination path.',
      })
      .exactOptional(),
    rewrites: z
      .array(RewriteSchema)
      .meta({
        description:
          'An array of objects (called rewrite rules), where each rule specifies a URL pattern that, if matched to the request URL path, triggers Hosting to respond as if the service were given the specified destination URL.',
      })
      .exactOptional(),
    trailingSlashBehavior: z
      .enum(['TRAILING_SLASH_BEHAVIOR_UNSPECIFIED', 'ADD', 'REMOVE'])
      .meta({ description: 'Defines how to handle a trailing slash in the URL path.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for how incoming requests to a site should be routed and processed before serving content. The URL request paths are matched against the specified URL patterns in the configuration, then Hosting applies the applicable configuration according to a specific [priority order](https://firebase.google.com/docs/hosting/full-config#hosting_priority_order).',
  })

export type ServingConfig = z.infer<typeof ServingConfigSchema>

export const VersionSchema = z
  .object({
    config: ServingConfigSchema.meta({
      description:
        'The configuration for the behavior of the site. This configuration exists in the [`firebase.json`](https://firebase.google.com/docs/cli/#the_firebasejson_file) file.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time at which the version was created.' })
      .exactOptional(),
    createUser: ActingUserSchema.meta({
      description: 'Output only. Identifies the user who created the version.',
    }).exactOptional(),
    deleteTime: z
      .string()
      .meta({ description: 'Output only. The time at which the version was `DELETED`.' })
      .exactOptional(),
    deleteUser: ActingUserSchema.meta({
      description: 'Output only. Identifies the user who `DELETED` the version.',
    }).exactOptional(),
    fileCount: z
      .string()
      .meta({
        description:
          'Output only. The total number of files associated with the version. This value is calculated after a version is `FINALIZED`.',
      })
      .exactOptional(),
    finalizeTime: z
      .string()
      .meta({ description: 'Output only. The time at which the version was `FINALIZED`.' })
      .exactOptional(),
    finalizeUser: ActingUserSchema.meta({
      description: 'Output only. Identifies the user who `FINALIZED` the version.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'The labels used for extra metadata and/or filtering.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The fully-qualified resource name for the version, in the format: sites/ SITE_ID/versions/VERSION_ID This name is provided in the response body when you call [`CreateVersion`](sites.versions/create).',
      })
      .exactOptional(),
    status: z
      .enum([
        'VERSION_STATUS_UNSPECIFIED',
        'CREATED',
        'FINALIZED',
        'DELETED',
        'ABANDONED',
        'EXPIRED',
        'CLONING',
      ])
      .meta({
        description:
          'The deploy status of the version. For a successful deploy, call [`CreateVersion`](sites.versions/create) to make a new version (`CREATED` status), [upload all desired files](sites.versions/populateFiles) to the version, then [update](sites.versions/patch) the version to the `FINALIZED` status. Note that if you leave the version in the `CREATED` state for more than 12 hours, the system will automatically mark the version as `ABANDONED`. You can also change the status of a version to `DELETED` by calling [`DeleteVersion`](sites.versions/delete).',
      })
      .exactOptional(),
    versionBytes: z
      .string()
      .meta({
        description:
          'Output only. The total stored bytesize of the version. This value is calculated after a version is `FINALIZED`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A `Version` is a configuration and a collection of static files which determine how a site is displayed.',
  })

export type Version = z.infer<typeof VersionSchema>

export const ReleaseSchema = z
  .object({
    message: z
      .string()
      .meta({
        description:
          'The deploy description when the release was created. The value can be up to 512 characters.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The unique identifier for the release, in either of the following formats: - sites/SITE_ID/releases/RELEASE_ID - sites/SITE_ID/channels/CHANNEL_ID/releases/RELEASE_ID This name is provided in the response body when you call [`releases.create`](sites.releases/create) or [`channels.releases.create`](sites.channels.releases/create).',
      })
      .exactOptional(),
    releaseTime: z
      .string()
      .meta({ description: 'Output only. The time at which the version is set to be public.' })
      .exactOptional(),
    releaseUser: ActingUserSchema.meta({
      description: 'Output only. Identifies the user who created the release.',
    }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'DEPLOY', 'ROLLBACK', 'SITE_DISABLE'])
      .meta({
        description:
          'Explains the reason for the release. Specify a value for this field only when creating a `SITE_DISABLE` type release.',
      })
      .exactOptional(),
    version: VersionSchema.meta({
      description: 'Output only. The configuration and content that was released.',
    }).exactOptional(),
  })
  .meta({
    description:
      ' A `Release` is a particular [collection of configurations and files](sites.versions) that is set to be public at a particular time.',
  })

export type Release = z.infer<typeof ReleaseSchema>

export const ChannelSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the channel was created.',
        readOnly: true,
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          "The time at which the channel will be automatically deleted. If null, the channel will not be automatically deleted. This field is present in the output whether it's set directly or via the `ttl` field.",
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Text labels used for extra metadata and/or filtering.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The fully-qualified resource name for the channel, in the format: sites/ SITE_ID/channels/CHANNEL_ID',
      })
      .exactOptional(),
    release: ReleaseSchema.meta({
      description: 'Output only. The current release for the channel, if any.',
      readOnly: true,
    }).exactOptional(),
    retainedReleaseCount: z
      .int32()
      .meta({
        description:
          'The number of previous releases to retain on the channel for rollback or other purposes. Must be a number between 1-100. Defaults to 10 for new channels.',
      })
      .exactOptional(),
    ttl: z
      .string()
      .meta({
        description:
          'Input only. A time-to-live for this channel. Sets `expire_time` to the provided duration past the time of the request.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the channel was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          "Output only. The URL at which the content of this channel's current release can be viewed. This URL is a Firebase-provided subdomain of `web.app`. The content of this channel's current release can also be viewed at the Firebase-provided subdomain of `firebaseapp.com`. If this channel is the `live` channel for the Hosting site, then the content of this channel's current release can also be viewed at any connected custom domains.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A `Channel` represents a stream of releases for a site. All sites have a default `live` channel that serves content to the Firebase-provided subdomains and any connected custom domains.',
  })

export type Channel = z.infer<typeof ChannelSchema>

export const PathFilterSchema = z
  .object({
    regexes: z
      .array(z.string())
      .meta({ description: 'An array of RegEx values by which to filter.' })
      .exactOptional(),
  })
  .meta({ description: 'A representation of filter path.' })

export type PathFilter = z.infer<typeof PathFilterSchema>

export const CloneVersionRequestSchema = z.object({
  exclude: PathFilterSchema.meta({
    description:
      'If provided, only paths that do not match any of the RegEx values in this list will be included in the new version.',
  }).exactOptional(),
  finalize: z
    .boolean()
    .meta({
      description:
        'If true, the call to `CloneVersion` immediately finalizes the version after cloning is complete. If false, the cloned version will have a status of `CREATED`. Use [`UpdateVersion`](patch) to set the status of the version to `FINALIZED`.',
    })
    .exactOptional(),
  include: PathFilterSchema.meta({
    description:
      'If provided, only paths that match one or more RegEx values in this list will be included in the new version.',
  }).exactOptional(),
  sourceVersion: z
    .string()
    .meta({
      description:
        'Required. The unique identifier for the version to be cloned, in the format: sites/SITE_ID/versions/VERSION_ID',
    })
    .exactOptional(),
})

export type CloneVersionRequest = z.infer<typeof CloneVersionRequestSchema>

export const DomainRedirectSchema = z
  .object({
    domainName: z
      .string()
      .meta({ description: 'Required. The domain name to redirect to.' })
      .exactOptional(),
    type: z
      .enum(['REDIRECT_TYPE_UNSPECIFIED', 'MOVED_PERMANENTLY'])
      .meta({ description: 'Required. The redirect status code.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the behavior of a domain-level redirect. Domain redirects preserve the path of the redirect but replace the requested domain with the one specified in the redirect configuration.',
  })

export type DomainRedirect = z.infer<typeof DomainRedirectSchema>

export const DomainProvisioningSchema = z
  .object({
    certChallengeDiscoveredTxt: z
      .array(z.string())
      .meta({
        description:
          'The TXT records (for the certificate challenge) that were found at the last DNS fetch.',
      })
      .exactOptional(),
    certChallengeDns: CertDnsChallengeSchema.meta({
      description: 'The DNS challenge for generating a certificate.',
    }).exactOptional(),
    certChallengeHttp: CertHttpChallengeSchema.meta({
      description: 'The HTTP challenge for generating a certificate.',
    }).exactOptional(),
    certStatus: z
      .enum([
        'CERT_STATUS_UNSPECIFIED',
        'CERT_PENDING',
        'CERT_MISSING',
        'CERT_PROCESSING',
        'CERT_PROPAGATING',
        'CERT_ACTIVE',
        'CERT_ERROR',
      ])
      .meta({
        description:
          'The certificate provisioning status; updated when Firebase Hosting provisions an SSL certificate for the domain.',
      })
      .exactOptional(),
    discoveredIps: z
      .array(z.string())
      .meta({ description: 'The IPs found at the last DNS fetch.' })
      .exactOptional(),
    dnsFetchTime: z
      .string()
      .meta({ description: 'The time at which the last DNS fetch occurred.' })
      .exactOptional(),
    dnsStatus: z
      .enum([
        'DNS_STATUS_UNSPECIFIED',
        'DNS_PENDING',
        'DNS_MISSING',
        'DNS_PARTIAL_MATCH',
        'DNS_MATCH',
        'DNS_EXTRANEOUS_MATCH',
      ])
      .meta({ description: 'The DNS record match status as of the last DNS fetch.' })
      .exactOptional(),
    expectedIps: z
      .array(z.string())
      .meta({ description: 'The list of IPs to which the domain is expected to resolve.' })
      .exactOptional(),
  })
  .meta({ description: 'The current certificate provisioning status information for a domain.' })

export type DomainProvisioning = z.infer<typeof DomainProvisioningSchema>

export const DomainSchema = z
  .object({
    domainName: z
      .string()
      .meta({ description: 'Required. The domain name of the association.' })
      .exactOptional(),
    domainRedirect: DomainRedirectSchema.meta({
      description: 'If set, the domain should redirect with the provided parameters.',
    }).exactOptional(),
    provisioning: DomainProvisioningSchema.meta({
      description:
        'Output only. Information about the provisioning of certificates and the health of the DNS resolution for the domain.',
    }).exactOptional(),
    site: z
      .string()
      .meta({ description: 'Required. The site name of the association.' })
      .exactOptional(),
    status: z
      .enum([
        'DOMAIN_STATUS_UNSPECIFIED',
        'DOMAIN_CHANGE_PENDING',
        'DOMAIN_ACTIVE',
        'DOMAIN_VERIFICATION_REQUIRED',
        'DOMAIN_VERIFICATION_LOST',
      ])
      .meta({ description: 'Output only. Additional status of the domain association.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time at which the domain was last updated.' })
      .exactOptional(),
  })
  .meta({ description: 'The intended behavior and status information of a domain.' })

export type Domain = z.infer<typeof DomainSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const ListChannelsResponseSchema = z.object({
  channels: z.array(ChannelSchema).meta({ description: 'The list of channels.' }).exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListChannels`. Page tokens are short-lived and should not be stored.',
    })
    .exactOptional(),
})

export type ListChannelsResponse = z.infer<typeof ListChannelsResponseSchema>

export const ListDomainsResponseSchema = z
  .object({
    domains: z
      .array(DomainSchema)
      .meta({ description: 'The list of domains, if any exist.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The pagination token, if more results exist.' })
      .exactOptional(),
  })
  .meta({ description: 'The response to listing Domains.' })

export type ListDomainsResponse = z.infer<typeof ListDomainsResponseSchema>

export const ListReleasesResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListReleases`. Page tokens are short-lived and should not be stored.',
    })
    .exactOptional(),
  releases: z
    .array(ReleaseSchema)
    .meta({
      description: 'The list of hashes of files that still need to be uploaded, if any exist.',
    })
    .exactOptional(),
})

export type ListReleasesResponse = z.infer<typeof ListReleasesResponseSchema>

export const SiteSchema = z
  .object({
    appId: z
      .string()
      .meta({
        description:
          'Optional. The [ID of a Web App](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.webApps#WebApp.FIELDS.app_id) associated with the Hosting site.',
      })
      .exactOptional(),
    defaultUrl: z
      .string()
      .meta({ description: 'Output only. The default URL for the Hosting site.', readOnly: true })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional. User-specified labels for the Hosting site.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Output only. The fully-qualified resource name of the Hosting site, in the format: projects/PROJECT_IDENTIFIER/sites/SITE_ID PROJECT_IDENTIFIER: the Firebase project's [`ProjectNumber`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510).",
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'DEFAULT_SITE', 'USER_SITE'])
      .meta({
        description:
          'Output only. The type of Hosting site. Every Firebase project has a `DEFAULT_SITE`, which is created when Hosting is provisioned for the project. All additional sites are `USER_SITE`.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A `Site` represents a Firebase Hosting site.' })

export type Site = z.infer<typeof SiteSchema>

export const ListSitesResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListSites`. Page tokens are short-lived and should not be stored.',
    })
    .exactOptional(),
  sites: z
    .array(SiteSchema)
    .meta({ description: 'A list of Site objects associated with the specified Firebase project.' })
    .exactOptional(),
})

export type ListSitesResponse = z.infer<typeof ListSitesResponseSchema>

export const VersionFileSchema = z
  .object({
    hash: z.string().meta({ description: 'The SHA256 content hash of the file.' }).exactOptional(),
    path: z
      .string()
      .meta({ description: "The URI at which the file's content should display." })
      .exactOptional(),
    status: z
      .enum(['STATUS_UNSPECIFIED', 'EXPECTED', 'ACTIVE'])
      .meta({
        description:
          'Output only. The current status of a particular file in the specified version. The value will be either `pending upload` or `uploaded`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A static content file that is part of a version.' })

export type VersionFile = z.infer<typeof VersionFileSchema>

export const ListVersionFilesResponseSchema = z.object({
  files: z
    .array(VersionFileSchema)
    .meta({
      description: ' The list of paths to the hashes of the files in the specified version.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListVersionFiles`. Page tokens are short-lived and should not be stored.',
    })
    .exactOptional(),
})

export type ListVersionFilesResponse = z.infer<typeof ListVersionFilesResponseSchema>

export const ListVersionsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'The pagination token, if more results exist beyond the ones in this response. Include this token in your next call to `ListVersions`. Page tokens are short-lived and should not be stored.',
    })
    .exactOptional(),
  versions: z
    .array(VersionSchema)
    .meta({ description: 'The list of versions, if any exist.' })
    .exactOptional(),
})

export type ListVersionsResponse = z.infer<typeof ListVersionsResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const PopulateVersionFilesRequestSchema = z.object({
  files: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A set of file paths to the hashes corresponding to assets that should be added to the version. A file path to an empty hash will remove the path from the version. Calculate a hash by Gzipping the file then taking the SHA256 hash of the newly compressed file.',
    })
    .exactOptional(),
})

export type PopulateVersionFilesRequest = z.infer<typeof PopulateVersionFilesRequestSchema>

export const PopulateVersionFilesResponseSchema = z.object({
  uploadRequiredHashes: z
    .array(z.string())
    .meta({
      description:
        'The content hashes of the specified files that need to be uploaded to the specified URL.',
    })
    .exactOptional(),
  uploadUrl: z
    .string()
    .meta({
      description:
        'The URL to which the files should be uploaded, in the format: "https://upload-firebasehosting.googleapis.com/upload/sites/SITE_ID /versions/VERSION_ID/files" Perform a multipart `POST` of the Gzipped file contents to the URL using a forward slash and the hash of the file appended to the end.',
    })
    .exactOptional(),
})

export type PopulateVersionFilesResponse = z.infer<typeof PopulateVersionFilesResponseSchema>

export const SiteConfigSchema = z
  .object({
    cloudLoggingEnabled: z
      .boolean()
      .meta({
        description:
          'Whether or not web requests made by site visitors are logged via Cloud Logging.',
      })
      .exactOptional(),
    maxVersions: z
      .string()
      .meta({
        description:
          'The number of FINALIZED versions that will be held for a site before automatic deletion. When a new version is deployed, content for versions in storage in excess of this number will be deleted, and will no longer be billed for storage usage. Oldest versions will be deleted first; sites are created with an unlimited number of max_versions by default.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A `SiteConfig` contains metadata associated with a specific site that controls Firebase Hosting serving behavior',
  })

export type SiteConfig = z.infer<typeof SiteConfigSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: VersionSchema,
})

export const putV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DomainSchema,
  response: DomainSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: VersionSchema,
  response: VersionSchema,
})

export const getV1beta1ParentChannelsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListChannelsResponseSchema,
})

export const postV1beta1ParentChannelsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    channelId: z.string().exactOptional(),
  }),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getV1beta1ParentDomainsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDomainsResponseSchema,
})

export const postV1beta1ParentDomainsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DomainSchema,
  response: DomainSchema,
})

export const getV1beta1ParentFilesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    status: z.enum(['STATUS_UNSPECIFIED', 'EXPECTED', 'ACTIVE']).exactOptional(),
  }),
  response: ListVersionFilesResponseSchema,
})

export const getV1beta1ParentReleasesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListReleasesResponseSchema,
})

export const postV1beta1ParentReleasesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    versionName: z.string().exactOptional(),
  }),
  json: ReleaseSchema,
  response: ReleaseSchema,
})

export const getV1beta1ParentSitesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListSitesResponseSchema,
})

export const postV1beta1ParentSitesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    siteId: z.string().exactOptional(),
  }),
  json: SiteSchema,
  response: SiteSchema,
})

export const getV1beta1ParentVersionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListVersionsResponseSchema,
})

export const postV1beta1ParentVersionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    sizeBytes: z.string().exactOptional(),
    versionId: z.string().exactOptional(),
  }),
  json: VersionSchema,
  response: VersionSchema,
})

export const postV1beta1ParentVersionsCloneHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CloneVersionRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ParentPopulateFilesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PopulateVersionFilesRequestSchema,
  response: PopulateVersionFilesResponseSchema,
})
