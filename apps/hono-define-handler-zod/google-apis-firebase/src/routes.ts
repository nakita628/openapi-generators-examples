import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddFirebaseRequestSchema = z
  .object({
    locationId: z
      .string()
      .meta({
        description:
          "Deprecated. Instead, to set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the GCP `Project`. The ID of the Project's default GCP resource location. The location must be one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations).",
      })
      .exactOptional(),
  })
  .meta({ description: 'All fields are required.' })

export type AddFirebaseRequest = z.infer<typeof AddFirebaseRequestSchema>

export const AddGoogleAnalyticsRequestSchema = z.object({
  analyticsAccountId: z
    .string()
    .meta({
      description:
        'The ID for the existing [Google Analytics account](http://www.google.com/analytics/) that you want to link with the `FirebaseProject`. Specifying this field will provision a new Google Analytics property in your Google Analytics account and associate the new property with the `FirebaseProject`.',
    })
    .exactOptional(),
  analyticsPropertyId: z
    .string()
    .meta({
      description:
        'The ID for the existing Google Analytics property that you want to associate with the `FirebaseProject`.',
    })
    .exactOptional(),
})

export type AddGoogleAnalyticsRequest = z.infer<typeof AddGoogleAnalyticsRequestSchema>

export const AdminSdkConfigSchema = z.object({
  databaseURL: z
    .string()
    .meta({
      description:
        '**DEPRECATED.** _Instead, find the default Firebase Realtime Database instance name using the [list endpoint](https://firebase.google.com/docs/reference/rest/database/database-management/rest/v1beta/projects.locations.instances/list) within the Firebase Realtime Database REST API. Note that the default instance for the Project might not yet be provisioned, so the return might not contain a default instance._ The default Firebase Realtime Database URL.',
      deprecated: true,
    })
    .exactOptional(),
  locationId: z
    .string()
    .meta({
      description:
        "**DEPRECATED.** _Instead, use product-specific REST APIs to find the location of resources._ The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). This field is omitted if the default GCP resource location has not been finalized yet. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
      deprecated: true,
    })
    .exactOptional(),
  projectId: z
    .string()
    .meta({
      description:
        'Immutable. A user-assigned unique identifier for the `FirebaseProject`. This identifier may appear in URLs or names for some Firebase resources associated with the Project, but it should generally be treated as a convenience alias to reference the Project.',
    })
    .exactOptional(),
  storageBucket: z
    .string()
    .meta({
      description:
        '**DEPRECATED.** _Instead, find the default Cloud Storage for Firebase bucket using the [list endpoint](https://firebase.google.com/docs/reference/rest/storage/rest/v1beta/projects.buckets/list) within the Cloud Storage for Firebase REST API. Note that the default bucket for the Project might not yet be provisioned, so the return might not contain a default bucket._ The default Cloud Storage for Firebase storage bucket name.',
      deprecated: true,
    })
    .exactOptional(),
})

export type AdminSdkConfig = z.infer<typeof AdminSdkConfigSchema>

export const AnalyticsPropertySchema = z
  .object({
    analyticsAccountId: z
      .string()
      .meta({
        description:
          'Output only. The ID of the [Google Analytics account](https://www.google.com/analytics/) for the Google Analytics property associated with the specified FirebaseProject.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The display name of the Google Analytics property associated with the specified `FirebaseProject`.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The globally unique, Google-assigned identifier of the Google Analytics property associated with the specified `FirebaseProject`. If you called [`AddGoogleAnalytics`](../../v1beta1/projects/addGoogleAnalytics) to link the `FirebaseProject` with a Google Analytics account, the value in this `id` field is the same as the ID of the property either specified or provisioned with that call to `AddGoogleAnalytics`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a Google Analytics property' })

export type AnalyticsProperty = z.infer<typeof AnalyticsPropertySchema>

export const StreamMappingSchema = z
  .object({
    app: z
      .string()
      .meta({
        description:
          'The resource name of the Firebase App associated with the Google Analytics data stream, in the format: projects/PROJECT_IDENTIFIER/androidApps/APP_ID or projects/PROJECT_IDENTIFIER/iosApps/APP_ID or projects/PROJECT_IDENTIFIER /webApps/APP_ID Refer to the `FirebaseProject` [`name`](../projects#FirebaseProject.FIELDS.name) field for details about PROJECT_IDENTIFIER values.',
      })
      .exactOptional(),
    measurementId: z
      .string()
      .meta({
        description:
          'Applicable for Firebase Web Apps only. The unique Google-assigned identifier of the Google Analytics web stream associated with the Firebase Web App. Firebase SDKs use this ID to interact with Google Analytics APIs. Learn more about this ID and Google Analytics web streams in the [Analytics documentation](https://support.google.com/analytics/answer/9304153).',
      })
      .exactOptional(),
    streamId: z
      .string()
      .meta({
        description:
          'The unique Google-assigned identifier of the Google Analytics data stream associated with the Firebase App. Learn more about Google Analytics data streams in the [Analytics documentation](https://support.google.com/analytics/answer/9303323).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A mapping of a Firebase App to a Google Analytics data stream' })

export type StreamMapping = z.infer<typeof StreamMappingSchema>

export const AnalyticsDetailsSchema = z.object({
  analyticsProperty: AnalyticsPropertySchema.meta({
    description:
      'The Analytics Property object associated with the specified `FirebaseProject`. This object contains the details of the Google Analytics property associated with the Project.',
  }).exactOptional(),
  streamMappings: z
    .array(StreamMappingSchema)
    .meta({
      description:
        ' - For `AndroidApps` and `IosApps`: a map of `app` to `streamId` for each Firebase App in the specified `FirebaseProject`. Each `app` and `streamId` appears only once. - For `WebApps`: a map of `app` to `streamId` and `measurementId` for each `WebApp` in the specified `FirebaseProject`. Each `app`, `streamId`, and `measurementId` appears only once.',
    })
    .exactOptional(),
})

export type AnalyticsDetails = z.infer<typeof AnalyticsDetailsSchema>

export const AndroidAppSchema = z
  .object({
    apiKeyId: z
      .string()
      .meta({
        description:
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `AndroidApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](../../rest/v1beta1/projects.androidApps/getConfig). If `api_key_id` is not set in requests to [`androidApps.Create`](../../rest/v1beta1/projects.androidApps/create), then Firebase automatically associates an `api_key_id` with the `AndroidApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `AndroidApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.",
      })
      .exactOptional(),
    appId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `AndroidApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The user-assigned display name for the `AndroidApp`.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The resource name of the AndroidApp, in the format: projects/ PROJECT_IDENTIFIER/androidApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.androidApps#AndroidApp.FIELDS.app_id)).",
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({
        description:
          'Immutable. The canonical package name of the Android app as would appear in the Google Play Developer Console.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `AndroidApp`.',
        readOnly: true,
      })
      .exactOptional(),
    sha1Hashes: z
      .array(z.string())
      .meta({ description: 'The SHA1 certificate hashes for the AndroidApp.' })
      .exactOptional(),
    sha256Hashes: z
      .array(z.string())
      .meta({ description: 'The SHA256 certificate hashes for the AndroidApp.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED'])
      .meta({ description: 'Output only. The lifecycle state of the App.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of a Firebase App for Android.' })

export type AndroidApp = z.infer<typeof AndroidAppSchema>

export const AndroidAppConfigSchema = z
  .object({
    configFileContents: z
      .string()
      .meta({ description: 'The contents of the JSON configuration file.' })
      .exactOptional(),
    configFilename: z
      .string()
      .meta({
        description:
          'The filename that the configuration artifact for the `AndroidApp` is typically saved as. For example: `google-services.json`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration metadata of a single Firebase App for Android.' })

export type AndroidAppConfig = z.infer<typeof AndroidAppConfigSchema>

export const DefaultResourcesSchema = z
  .object({
    hostingSite: z
      .string()
      .meta({
        description:
          'Output only. **DEPRECATED.** _Instead, find the default Firebase Hosting site name using the [ListSites](https://firebase.google.com/docs/reference/hosting/rest/v1beta1/projects.sites/list) within the Firebase Hosting REST API. Note that the default site for the Project might not yet be provisioned, so the return might not contain a default site._ The default Firebase Hosting site name, in the format: PROJECT_ID Though rare, your `projectId` might already be used as the name for an existing Hosting site in another project (learn more about creating non-default, [additional sites](https://firebase.google.com/docs/hosting/multisites)). In these cases, your `projectId` is appended with a hyphen then five alphanumeric characters to create your default Hosting site name. For example, if your `projectId` is `myproject123`, your default Hosting site name might be: `myproject123-a5c16`',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({
        description:
          "Output only. **DEPRECATED.** _Instead, use product-specific REST APIs to find the location of resources._ The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). This field is omitted if the default GCP resource location has not been finalized yet. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    realtimeDatabaseInstance: z
      .string()
      .meta({
        description:
          'Output only. **DEPRECATED.** _Instead, find the default Firebase Realtime Database instance name using the [list endpoint](https://firebase.google.com/docs/reference/rest/database/database-management/rest/v1beta/projects.locations.instances/list) within the Firebase Realtime Database REST API. Note that the default instance for the Project might not yet be provisioned, so the return might not contain a default instance._ The default Firebase Realtime Database instance name, in the format: PROJECT_ID Though rare, your `projectId` might already be used as the name for an existing Realtime Database instance in another project (learn more about [database sharding](https://firebase.google.com/docs/database/usage/sharding)). In these cases, your `projectId` is appended with a hyphen then five alphanumeric characters to create your default Realtime Database instance name. For example, if your `projectId` is `myproject123`, your default database instance name might be: `myproject123-a5c16`',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    storageBucket: z
      .string()
      .meta({
        description:
          'Output only. **DEPRECATED.** _Instead, find the default Cloud Storage for Firebase bucket using the [list endpoint](https://firebase.google.com/docs/reference/rest/storage/rest/v1beta/projects.buckets/list) within the Cloud Storage for Firebase REST API. Note that the default bucket for the Project might not yet be provisioned, so the return might not contain a default bucket._ The default Cloud Storage for Firebase storage bucket, in the format: PROJECT_ID.appspot.com',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      '**DEPRECATED.** _Auto-provisioning of these resources is changing, so this object no longer reliably provides information about the resources within the Project. Instead, retrieve information about each resource directly from its resource-specific API._ The default auto-provisioned resources associated with the Project.',
    deprecated: true,
  })

export type DefaultResources = z.infer<typeof DefaultResourcesSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const FinalizeDefaultLocationRequestSchema = z
  .object({
    locationId: z
      .string()
      .meta({
        description:
          "The ID of the Project's default GCP resource location. The location must be one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations).",
      })
      .exactOptional(),
  })
  .meta({ deprecated: true })

export type FinalizeDefaultLocationRequest = z.infer<typeof FinalizeDefaultLocationRequestSchema>

export const FirebaseAppInfoSchema = z
  .object({
    apiKeyId: z
      .string()
      .meta({
        description:
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the App. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's configuration artifact ([`AndroidApp`](../../rest/v1beta1/projects.androidApps/getConfig) | [`IosApp`](../../rest/v1beta1/projects.iosApps/getConfig) | [`WebApp`](../../rest/v1beta1/projects.webApps/getConfig)). If `api_key_id` is not set in requests to create the App ([`AndroidApp`](../../rest/v1beta1/projects.androidApps/create) | [`IosApp`](../../rest/v1beta1/projects.iosApps/create) | [`WebApp`](../../rest/v1beta1/projects.webApps/create)), then Firebase automatically associates an `api_key_id` with the App. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned.",
      })
      .exactOptional(),
    appId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `WebApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The user-assigned display name of the Firebase App.' })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the Firebase App, in the format: projects/PROJECT_ID /iosApps/APP_ID or projects/PROJECT_ID/androidApps/APP_ID or projects/ PROJECT_ID/webApps/APP_ID',
      })
      .exactOptional(),
    namespace: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The platform-specific identifier of the App. *Note:* For most use cases, use `appId`, which is the canonical, globally unique identifier for referencing an App. This string is derived from a native identifier for each platform: `packageName` for an `AndroidApp`, `bundleId` for an `IosApp`, and `webId` for a `WebApp`. Its contents should be treated as opaque, as the native identifier format may change as platforms evolve. This string is only unique within a `FirebaseProject` and its associated Apps.',
        readOnly: true,
      })
      .exactOptional(),
    platform: z
      .enum(['PLATFORM_UNSPECIFIED', 'IOS', 'ANDROID', 'WEB'])
      .meta({ description: 'The platform of the Firebase App.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED'])
      .meta({ description: 'Output only. The lifecycle state of the App.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A high-level summary of an App.' })

export type FirebaseAppInfo = z.infer<typeof FirebaseAppInfoSchema>

export const FirebaseProjectSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          "A set of user-defined annotations for the FirebaseProject. Learn more about annotations in Google's [AIP-128 standard](https://google.aip.dev/128#annotations). These annotations are intended solely for developers and client-side tools. Firebase services will not mutate this annotations set.",
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The user-assigned display name of the Project.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The resource name of the Project, in the format: projects/PROJECT_IDENTIFIER PROJECT_IDENTIFIER: the Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`.",
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. A user-assigned unique identifier for the Project. This identifier may appear in URLs or names for some Firebase resources associated with the Project, but it should generally be treated as a convenience alias to reference the Project.',
        readOnly: true,
      })
      .exactOptional(),
    projectNumber: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The globally unique, Google-assigned canonical identifier for the Project. Use this identifier when configuring integrations and/or making API calls to Firebase or third-party services.',
        readOnly: true,
      })
      .exactOptional(),
    resources: DefaultResourcesSchema.meta({
      description:
        'Output only. **DEPRECATED.** _Auto-provisioning of these resources is changing, so this object no longer reliably provides information about the Project. Instead, retrieve information about each resource directly from its resource-specific API._ The default Firebase resources associated with the Project.',
      deprecated: true,
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED'])
      .meta({ description: 'Output only. The lifecycle state of the Project.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'A `FirebaseProject` is the top-level Firebase entity. It is the container for Firebase Apps, Firebase Hosting sites, storage systems (Firebase Realtime Database, Cloud Firestore, Cloud Storage buckets), and other Firebase and Google Cloud Platform (GCP) resources. You create a `FirebaseProject` by calling AddFirebase and specifying an *existing* [GCP `Project`](https://cloud.google.com/resource-manager/reference/rest/v1/projects). This adds Firebase resources to the existing GCP `Project`. Since a FirebaseProject is actually also a GCP `Project`, a `FirebaseProject` has the same underlying GCP identifiers (`projectNumber` and `projectId`). This allows for easy interop with Google APIs.',
  })

export type FirebaseProject = z.infer<typeof FirebaseProjectSchema>

export const IosAppSchema = z
  .object({
    apiKeyId: z
      .string()
      .meta({
        description:
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `IosApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](../../rest/v1beta1/projects.iosApps/getConfig). If `api_key_id` is not set in requests to [`iosApps.Create`](../../rest/v1beta1/projects.iosApps/create), then Firebase automatically associates an `api_key_id` with the `IosApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `IosApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.",
      })
      .exactOptional(),
    appId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `IosApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        readOnly: true,
      })
      .exactOptional(),
    appStoreId: z
      .string()
      .meta({
        description:
          'The automatically generated Apple ID assigned to the iOS app by Apple in the iOS App Store.',
      })
      .exactOptional(),
    bundleId: z
      .string()
      .meta({
        description:
          'Immutable. The canonical bundle ID of the iOS app as it would appear in the iOS AppStore.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The user-assigned display name for the `IosApp`.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The resource name of the IosApp, in the format: projects/PROJECT_IDENTIFIER /iosApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.iosApps#IosApp.FIELDS.app_id)).",
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `IosApp`.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED'])
      .meta({ description: 'Output only. The lifecycle state of the App.', readOnly: true })
      .exactOptional(),
    teamId: z
      .string()
      .meta({
        description: 'The Apple Developer Team ID associated with the App in the App Store.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a Firebase App for iOS.' })

export type IosApp = z.infer<typeof IosAppSchema>

export const IosAppConfigSchema = z
  .object({
    configFileContents: z
      .string()
      .meta({ description: 'The content of the XML configuration file.' })
      .exactOptional(),
    configFilename: z
      .string()
      .meta({
        description:
          'The filename that the configuration artifact for the `IosApp` is typically saved as. For example: `GoogleService-Info.plist`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration metadata of a single Firebase App for iOS.' })

export type IosAppConfig = z.infer<typeof IosAppConfigSchema>

export const ListAndroidAppsResponseSchema = z.object({
  apps: z
    .array(AndroidAppSchema)
    .meta({
      description: 'List of each `AndroidApp` associated with the specified `FirebaseProject`.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListAndroidApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
    })
    .exactOptional(),
})

export type ListAndroidAppsResponse = z.infer<typeof ListAndroidAppsResponseSchema>

export const LocationSchema = z
  .object({
    features: z
      .array(z.enum(['LOCATION_FEATURE_UNSPECIFIED', 'FIRESTORE', 'DEFAULT_STORAGE', 'FUNCTIONS']))
      .meta({
        description: 'Products and services that are available in the GCP resource location.',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({
        description:
          'The ID of the GCP resource location. It will be one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations#types).',
      })
      .exactOptional(),
    type: z
      .enum(['LOCATION_TYPE_UNSPECIFIED', 'REGIONAL', 'MULTI_REGIONAL'])
      .meta({
        description:
          'Indicates whether the GCP resource location is a [regional or multi-regional location](https://firebase.google.com/docs/projects/locations#types) for data replication.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '**DEPRECATED.** _This Location is no longer used to determine Firebase resource locations. Instead, consult product documentation to determine valid locations for each resource used in your Project._ A GCP resource location that can be selected for a FirebaseProject.',
    deprecated: true,
  })

export type Location = z.infer<typeof LocationSchema>

export const ListAvailableLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({ description: 'One page of results from a call to `ListAvailableLocations`.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results and all available locations have been listed. This token can be used in a subsequent call to `ListAvailableLocations` to find more locations. Page tokens are short-lived and should not be persisted.',
      })
      .exactOptional(),
  })
  .meta({ deprecated: true })

export type ListAvailableLocationsResponse = z.infer<typeof ListAvailableLocationsResponseSchema>

export const ProjectInfoSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'The user-assigned display name of the GCP `Project`, for example: `My App`',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({
        description:
          "The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). Not all Projects will have this field populated. If it is not populated, it means that the Project does not yet have a default GCP resource location. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description:
          'The resource name of the GCP `Project` to which Firebase resources can be added, in the format: projects/PROJECT_IDENTIFIER Refer to the `FirebaseProject` [`name`](../projects#FirebaseProject.FIELDS.name) field for details about PROJECT_IDENTIFIER values.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A reference to a Google Cloud Platform (GCP) `Project`.' })

export type ProjectInfo = z.infer<typeof ProjectInfoSchema>

export const ListAvailableProjectsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent calls to `ListAvailableProjects` to find the next group of Projects. Page tokens are short-lived and should not be persisted.',
    })
    .exactOptional(),
  projectInfo: z
    .array(ProjectInfoSchema)
    .meta({
      description: 'The list of GCP `Projects` which can have Firebase resources added to them.',
    })
    .exactOptional(),
})

export type ListAvailableProjectsResponse = z.infer<typeof ListAvailableProjectsResponseSchema>

export const ListFirebaseProjectsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent calls to `ListFirebaseProjects` to find the next group of Projects. Page tokens are short-lived and should not be persisted.',
    })
    .exactOptional(),
  results: z
    .array(FirebaseProjectSchema)
    .meta({ description: 'One page of the list of Projects that are accessible to the caller.' })
    .exactOptional(),
})

export type ListFirebaseProjectsResponse = z.infer<typeof ListFirebaseProjectsResponseSchema>

export const ListIosAppsResponseSchema = z.object({
  apps: z
    .array(IosAppSchema)
    .meta({ description: 'List of each `IosApp` associated with the specified `FirebaseProject`.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListIosApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
    })
    .exactOptional(),
})

export type ListIosAppsResponse = z.infer<typeof ListIosAppsResponseSchema>

export const ShaCertificateSchema = z
  .object({
    certType: z
      .enum(['SHA_CERTIFICATE_TYPE_UNSPECIFIED', 'SHA_1', 'SHA_256'])
      .meta({ description: 'The type of SHA certificate encoded in the hash.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The resource name of the ShaCertificate for the AndroidApp, in the format: projects/PROJECT_IDENTIFIER/androidApps/APP_ID/sha/SHA_HASH * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.androidApps#AndroidApp.FIELDS.app_id)). * SHA_HASH: the certificate hash for the App (see [`shaHash`](../projects.androidApps.sha#ShaCertificate.FIELDS.sha_hash)).",
      })
      .exactOptional(),
    shaHash: z
      .string()
      .meta({ description: 'The certificate hash for the `AndroidApp`.' })
      .exactOptional(),
  })
  .meta({ description: 'A SHA-1 or SHA-256 certificate associated with the AndroidApp.' })

export type ShaCertificate = z.infer<typeof ShaCertificateSchema>

export const ListShaCertificatesResponseSchema = z.object({
  certificates: z
    .array(ShaCertificateSchema)
    .meta({ description: 'The list of each `ShaCertificate` associated with the `AndroidApp`.' })
    .exactOptional(),
})

export type ListShaCertificatesResponse = z.infer<typeof ListShaCertificatesResponseSchema>

export const WebAppSchema = z
  .object({
    apiKeyId: z
      .string()
      .meta({
        description:
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `WebApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](../../rest/v1beta1/projects.webApps/getConfig). If `api_key_id` is not set in requests to [`webApps.Create`](../../rest/v1beta1/projects.webApps/create), then Firebase automatically associates an `api_key_id` with the `WebApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `WebApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.",
      })
      .exactOptional(),
    appId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `WebApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        readOnly: true,
      })
      .exactOptional(),
    appUrls: z
      .array(z.string())
      .meta({ description: 'The URLs where the `WebApp` is hosted.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The user-assigned display name for the `WebApp`.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The resource name of the WebApp, in the format: projects/PROJECT_IDENTIFIER /webApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.webApps#WebApp.FIELDS.app_id)).",
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `WebApp`.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED'])
      .meta({ description: 'Output only. The lifecycle state of the App.', readOnly: true })
      .exactOptional(),
    webId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. A unique, Firebase-assigned identifier for the `WebApp`. This identifier is only used to populate the `namespace` value for the `WebApp`. For most use cases, use `appId` to identify or reference the App. The `webId` value is only unique within a `FirebaseProject` and its associated Apps.',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a Firebase App for the web.' })

export type WebApp = z.infer<typeof WebAppSchema>

export const ListWebAppsResponseSchema = z.object({
  apps: z
    .array(WebAppSchema)
    .meta({ description: 'List of each `WebApp` associated with the specified `FirebaseProject`.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListWebApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
    })
    .exactOptional(),
})

export type ListWebAppsResponse = z.infer<typeof ListWebAppsResponseSchema>

export const MessageSetSchema = z
  .object({})
  .meta({ description: "This is proto2's version of MessageSet." })

export type MessageSet = z.infer<typeof MessageSetSchema>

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
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const OperationMetadataSchema = z
  .object({})
  .meta({
    description:
      'Describes the progress of an LRO. It is included in the `metadata` field of the `Operation`.',
  })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const ProductMetadataSchema = z
  .object({
    warningMessages: z
      .array(z.string())
      .meta({ description: 'List of warnings related to the associated operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about a long-running Product operation.' })

export type ProductMetadata = z.infer<typeof ProductMetadataSchema>

export const RemoveAnalyticsRequestSchema = z.object({
  analyticsPropertyId: z
    .string()
    .meta({
      description:
        'Optional. The ID of the Google Analytics property associated with the specified `FirebaseProject`. - If not set, then the Google Analytics property that is currently associated with the specified `FirebaseProject` is removed. - If set, and the specified `FirebaseProject` is currently associated with a *different* Google Analytics property, then the response is a `412 Precondition Failed` error. ',
    })
    .exactOptional(),
})

export type RemoveAnalyticsRequest = z.infer<typeof RemoveAnalyticsRequestSchema>

export const RemoveAndroidAppRequestSchema = z.object({
  allowMissing: z
    .boolean()
    .meta({
      description:
        'If set to true, and the App is not found, the request will succeed but no action will be taken on the server.',
    })
    .exactOptional(),
  etag: z
    .string()
    .meta({
      description:
        'Checksum provided in the AndroidApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
    })
    .exactOptional(),
  immediate: z
    .boolean()
    .meta({
      description:
        'Determines whether to _immediately_ delete the AndroidApp. If set to true, the App is immediately deleted from the Project and cannot be restored to the Project. If not set, defaults to false, which means the App will be set to expire in 30 days. Within the 30 days, the App may be restored to the Project using UndeleteAndroidApp.',
    })
    .exactOptional(),
  validateOnly: z
    .boolean()
    .meta({
      description: 'If set to true, the request is only validated. The App will _not_ be removed.',
    })
    .exactOptional(),
})

export type RemoveAndroidAppRequest = z.infer<typeof RemoveAndroidAppRequestSchema>

export const RemoveIosAppRequestSchema = z.object({
  allowMissing: z
    .boolean()
    .meta({
      description:
        'If set to true, and the App is not found, the request will succeed but no action will be taken on the server.',
    })
    .exactOptional(),
  etag: z
    .string()
    .meta({
      description:
        'Checksum provided in the IosApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
    })
    .exactOptional(),
  immediate: z
    .boolean()
    .meta({
      description:
        'Determines whether to _immediately_ delete the IosApp. If set to true, the App is immediately deleted from the Project and cannot be restored to the Project. If not set, defaults to false, which means the App will be set to expire in 30 days. Within the 30 days, the App may be restored to the Project using UndeleteIosApp',
    })
    .exactOptional(),
  validateOnly: z
    .boolean()
    .meta({
      description: 'If set to true, the request is only validated. The App will _not_ be removed.',
    })
    .exactOptional(),
})

export type RemoveIosAppRequest = z.infer<typeof RemoveIosAppRequestSchema>

export const RemoveWebAppRequestSchema = z.object({
  allowMissing: z
    .boolean()
    .meta({
      description:
        'If set to true, and the App is not found, the request will succeed but no action will be taken on the server.',
    })
    .exactOptional(),
  etag: z
    .string()
    .meta({
      description:
        'Checksum provided in the WebApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
    })
    .exactOptional(),
  immediate: z
    .boolean()
    .meta({
      description:
        'Determines whether to _immediately_ delete the WebApp. If set to true, the App is immediately deleted from the Project and cannot be restored to the Project. If not set, defaults to false, which means the App will be set to expire in 30 days. Within the 30 days, the App may be restored to the Project using UndeleteWebApp',
    })
    .exactOptional(),
  validateOnly: z
    .boolean()
    .meta({
      description: 'If set to true, the request is only validated. The App will _not_ be removed.',
    })
    .exactOptional(),
})

export type RemoveWebAppRequest = z.infer<typeof RemoveWebAppRequestSchema>

export const SearchFirebaseAppsResponseSchema = z.object({
  apps: z
    .array(FirebaseAppInfoSchema)
    .meta({ description: 'One page of results from a call to `SearchFirebaseApps`.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. This token can be used in a subsequent calls to `SearchFirebaseApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
    })
    .exactOptional(),
})

export type SearchFirebaseAppsResponse = z.infer<typeof SearchFirebaseAppsResponseSchema>

export const StatusProtoSchema = z
  .object({
    canonicalCode: z
      .int32()
      .meta({
        description:
          'The canonical error code (see codes.proto) that most closely corresponds to this status. This may be missing, and in the common case of the generic space, it definitely will be.',
      })
      .exactOptional(),
    code: z
      .int32()
      .meta({
        description:
          'Numeric code drawn from the space specified below. Often, this is the canonical error space, and code is drawn from google3/util/task/codes.proto',
      })
      .exactOptional(),
    message: z.string().meta({ description: 'Detail message' }).exactOptional(),
    messageSet: MessageSetSchema.meta({
      description: 'message_set associates an arbitrary proto message with the status.',
    }).exactOptional(),
    space: z
      .string()
      .meta({
        description:
          'The following are usually only present when code != 0 Space to which this status belongs',
      })
      .exactOptional(),
  })
  .meta({ description: 'Wire-format for a Status object' })

export type StatusProto = z.infer<typeof StatusProtoSchema>

export const UndeleteAndroidAppRequestSchema = z.object({
  etag: z
    .string()
    .meta({
      description:
        'Checksum provided in the AndroidApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
    })
    .exactOptional(),
  validateOnly: z
    .boolean()
    .meta({
      description:
        'If set to true, the request is only validated. The App will _not_ be undeleted.',
    })
    .exactOptional(),
})

export type UndeleteAndroidAppRequest = z.infer<typeof UndeleteAndroidAppRequestSchema>

export const UndeleteIosAppRequestSchema = z.object({
  etag: z
    .string()
    .meta({
      description:
        'Checksum provided in the IosApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
    })
    .exactOptional(),
  validateOnly: z
    .boolean()
    .meta({
      description:
        'If set to true, the request is only validated. The App will _not_ be undeleted.',
    })
    .exactOptional(),
})

export type UndeleteIosAppRequest = z.infer<typeof UndeleteIosAppRequestSchema>

export const UndeleteWebAppRequestSchema = z.object({
  etag: z
    .string()
    .meta({
      description:
        'Checksum provided in the WebApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
    })
    .exactOptional(),
  validateOnly: z
    .boolean()
    .meta({
      description:
        'If set to true, the request is only validated. The App will _not_ be undeleted.',
    })
    .exactOptional(),
})

export type UndeleteWebAppRequest = z.infer<typeof UndeleteWebAppRequestSchema>

export const WebAppConfigSchema = z
  .object({
    apiKey: z
      .string()
      .meta({
        description:
          'The [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key associated with the `WebApp`. Note that this value is _not_ the [`apiKeyId`](../projects.webApps#WebApp.FIELDS.api_key_id) (the UID) of the API key associated with the `WebApp`.',
      })
      .exactOptional(),
    appId: z
      .string()
      .meta({
        description:
          'Immutable. The globally unique, Firebase-assigned identifier for the `WebApp`.',
      })
      .exactOptional(),
    authDomain: z
      .string()
      .meta({
        description:
          'The domain Firebase Auth configures for OAuth redirects, in the format: PROJECT_ID.firebaseapp.com',
      })
      .exactOptional(),
    databaseURL: z
      .string()
      .meta({
        description:
          '**DEPRECATED.** _Instead, find the default Firebase Realtime Database instance name using the [list endpoint](https://firebase.google.com/docs/reference/rest/database/database-management/rest/v1beta/projects.locations.instances/list) within the Firebase Realtime Database REST API. Note that the default instance for the Project might not yet be provisioned, so the return might not contain a default instance._ The default Firebase Realtime Database URL.',
        deprecated: true,
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({
        description:
          "**DEPRECATED.** _Instead, use product-specific REST APIs to find the location of resources._ The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). This field is omitted if the default GCP resource location has not been finalized yet. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
        deprecated: true,
      })
      .exactOptional(),
    measurementId: z
      .string()
      .meta({
        description:
          'The unique Google-assigned identifier of the Google Analytics web stream associated with the `WebApp`. Firebase SDKs use this ID to interact with Google Analytics APIs. This field is only present if the `WebApp` is linked to a web stream in a Google Analytics App + Web property. Learn more about this ID and Google Analytics web streams in the [Analytics documentation](https://support.google.com/analytics/answer/9304153). To generate a `measurementId` and link the `WebApp` with a Google Analytics web stream, call [`AddGoogleAnalytics`](../../v1beta1/projects/addGoogleAnalytics). For apps using the Firebase JavaScript SDK v7.20.0 and later, Firebase dynamically fetches the `measurementId` when your app initializes Analytics. Having this ID in your config object is optional, but it does serve as a fallback in the rare case that the dynamic fetch fails.',
      })
      .exactOptional(),
    messagingSenderId: z
      .string()
      .meta({ description: 'The sender ID for use with Firebase Cloud Messaging.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description: 'Immutable. A user-assigned unique identifier for the `FirebaseProject`.',
      })
      .exactOptional(),
    storageBucket: z
      .string()
      .meta({
        description:
          '**DEPRECATED.** _Instead, find the default Cloud Storage for Firebase bucket using the [list endpoint](https://firebase.google.com/docs/reference/rest/storage/rest/v1beta/projects.buckets/list) within the Cloud Storage for Firebase REST API. Note that the default bucket for the Project might not yet be provisioned, so the return might not contain a default bucket._ The default Cloud Storage for Firebase storage bucket name.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration metadata of a single Firebase App for the web.' })

export type WebAppConfig = z.infer<typeof WebAppConfigSchema>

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

export const getV1beta1AvailableProjectsHandler = defineHandler({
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
  response: ListAvailableProjectsResponseSchema,
})

export const getV1beta1ProjectsHandler = defineHandler({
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
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: ListFirebaseProjectsResponseSchema,
})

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
  response: WebAppConfigSchema,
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
  json: WebAppSchema,
  response: WebAppSchema,
})

export const postV1beta1NameRemoveHandler = defineHandler({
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
  json: RemoveWebAppRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameUndeleteHandler = defineHandler({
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
  json: UndeleteWebAppRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentAndroidAppsHandler = defineHandler({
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
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: ListAndroidAppsResponseSchema,
})

export const postV1beta1ParentAndroidAppsHandler = defineHandler({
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
  json: AndroidAppSchema,
  response: OperationSchema,
})

export const getV1beta1ParentAvailableLocationsHandler = defineHandler({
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
  response: ListAvailableLocationsResponseSchema,
})

export const postV1beta1ParentDefaultLocationFinalizeHandler = defineHandler({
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
  json: FinalizeDefaultLocationRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentIosAppsHandler = defineHandler({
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
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: ListIosAppsResponseSchema,
})

export const postV1beta1ParentIosAppsHandler = defineHandler({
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
  json: IosAppSchema,
  response: OperationSchema,
})

export const getV1beta1ParentShaHandler = defineHandler({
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
  response: ListShaCertificatesResponseSchema,
})

export const postV1beta1ParentShaHandler = defineHandler({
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
  json: ShaCertificateSchema,
  response: ShaCertificateSchema,
})

export const getV1beta1ParentWebAppsHandler = defineHandler({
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
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: ListWebAppsResponseSchema,
})

export const postV1beta1ParentWebAppsHandler = defineHandler({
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
  json: WebAppSchema,
  response: OperationSchema,
})

export const postV1beta1ParentAddGoogleAnalyticsHandler = defineHandler({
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
  json: AddGoogleAnalyticsRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ParentRemoveAnalyticsHandler = defineHandler({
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
  json: RemoveAnalyticsRequestSchema,
  response: EmptySchema,
})

export const getV1beta1ParentSearchAppsHandler = defineHandler({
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
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: SearchFirebaseAppsResponseSchema,
})

export const postV1beta1ProjectAddFirebaseHandler = defineHandler({
  param: z.object({ project: z.string() }),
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
  json: AddFirebaseRequestSchema,
  response: OperationSchema,
})
