import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddFirebaseRequestSchema = v.pipe(
  v.partial(
    v.object({
      locationId: v.pipe(
        v.string(),
        v.description(
          "Deprecated. Instead, to set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the GCP `Project`. The ID of the Project's default GCP resource location. The location must be one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations).",
        ),
      ),
    }),
  ),
  v.description('All fields are required.'),
)

export type AddFirebaseRequest = v.InferOutput<typeof AddFirebaseRequestSchema>

export const AddGoogleAnalyticsRequestSchema = v.partial(
  v.object({
    analyticsAccountId: v.pipe(
      v.string(),
      v.description(
        'The ID for the existing [Google Analytics account](http://www.google.com/analytics/) that you want to link with the `FirebaseProject`. Specifying this field will provision a new Google Analytics property in your Google Analytics account and associate the new property with the `FirebaseProject`.',
      ),
    ),
    analyticsPropertyId: v.pipe(
      v.string(),
      v.description(
        'The ID for the existing Google Analytics property that you want to associate with the `FirebaseProject`.',
      ),
    ),
  }),
)

export type AddGoogleAnalyticsRequest = v.InferOutput<typeof AddGoogleAnalyticsRequestSchema>

export const AdminSdkConfigSchema = v.partial(
  v.object({
    databaseURL: v.pipe(
      v.string(),
      v.description(
        '**DEPRECATED.** _Instead, find the default Firebase Realtime Database instance name using the [list endpoint](https://firebase.google.com/docs/reference/rest/database/database-management/rest/v1beta/projects.locations.instances/list) within the Firebase Realtime Database REST API. Note that the default instance for the Project might not yet be provisioned, so the return might not contain a default instance._ The default Firebase Realtime Database URL.',
      ),
      v.metadata({ deprecated: true }),
    ),
    locationId: v.pipe(
      v.string(),
      v.description(
        "**DEPRECATED.** _Instead, use product-specific REST APIs to find the location of resources._ The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). This field is omitted if the default GCP resource location has not been finalized yet. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
      ),
      v.metadata({ deprecated: true }),
    ),
    projectId: v.pipe(
      v.string(),
      v.description(
        'Immutable. A user-assigned unique identifier for the `FirebaseProject`. This identifier may appear in URLs or names for some Firebase resources associated with the Project, but it should generally be treated as a convenience alias to reference the Project.',
      ),
    ),
    storageBucket: v.pipe(
      v.string(),
      v.description(
        '**DEPRECATED.** _Instead, find the default Cloud Storage for Firebase bucket using the [list endpoint](https://firebase.google.com/docs/reference/rest/storage/rest/v1beta/projects.buckets/list) within the Cloud Storage for Firebase REST API. Note that the default bucket for the Project might not yet be provisioned, so the return might not contain a default bucket._ The default Cloud Storage for Firebase storage bucket name.',
      ),
      v.metadata({ deprecated: true }),
    ),
  }),
)

export type AdminSdkConfig = v.InferOutput<typeof AdminSdkConfigSchema>

export const AnalyticsPropertySchema = v.pipe(
  v.partial(
    v.object({
      analyticsAccountId: v.pipe(
        v.string(),
        v.description(
          'Output only. The ID of the [Google Analytics account](https://www.google.com/analytics/) for the Google Analytics property associated with the specified FirebaseProject.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name of the Google Analytics property associated with the specified `FirebaseProject`.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The globally unique, Google-assigned identifier of the Google Analytics property associated with the specified `FirebaseProject`. If you called [`AddGoogleAnalytics`](../../v1beta1/projects/addGoogleAnalytics) to link the `FirebaseProject` with a Google Analytics account, the value in this `id` field is the same as the ID of the property either specified or provisioned with that call to `AddGoogleAnalytics`.',
        ),
      ),
    }),
  ),
  v.description('Details of a Google Analytics property'),
)

export type AnalyticsProperty = v.InferOutput<typeof AnalyticsPropertySchema>

export const StreamMappingSchema = v.pipe(
  v.partial(
    v.object({
      app: v.pipe(
        v.string(),
        v.description(
          'The resource name of the Firebase App associated with the Google Analytics data stream, in the format: projects/PROJECT_IDENTIFIER/androidApps/APP_ID or projects/PROJECT_IDENTIFIER/iosApps/APP_ID or projects/PROJECT_IDENTIFIER /webApps/APP_ID Refer to the `FirebaseProject` [`name`](../projects#FirebaseProject.FIELDS.name) field for details about PROJECT_IDENTIFIER values.',
        ),
      ),
      measurementId: v.pipe(
        v.string(),
        v.description(
          'Applicable for Firebase Web Apps only. The unique Google-assigned identifier of the Google Analytics web stream associated with the Firebase Web App. Firebase SDKs use this ID to interact with Google Analytics APIs. Learn more about this ID and Google Analytics web streams in the [Analytics documentation](https://support.google.com/analytics/answer/9304153).',
        ),
      ),
      streamId: v.pipe(
        v.string(),
        v.description(
          'The unique Google-assigned identifier of the Google Analytics data stream associated with the Firebase App. Learn more about Google Analytics data streams in the [Analytics documentation](https://support.google.com/analytics/answer/9303323).',
        ),
      ),
    }),
  ),
  v.description('A mapping of a Firebase App to a Google Analytics data stream'),
)

export type StreamMapping = v.InferOutput<typeof StreamMappingSchema>

export const AnalyticsDetailsSchema = v.partial(
  v.object({
    analyticsProperty: v.pipe(
      AnalyticsPropertySchema,
      v.description(
        'The Analytics Property object associated with the specified `FirebaseProject`. This object contains the details of the Google Analytics property associated with the Project.',
      ),
    ),
    streamMappings: v.pipe(
      v.array(StreamMappingSchema),
      v.description(
        ' - For `AndroidApps` and `IosApps`: a map of `app` to `streamId` for each Firebase App in the specified `FirebaseProject`. Each `app` and `streamId` appears only once. - For `WebApps`: a map of `app` to `streamId` and `measurementId` for each `WebApp` in the specified `FirebaseProject`. Each `app`, `streamId`, and `measurementId` appears only once.',
      ),
    ),
  }),
)

export type AnalyticsDetails = v.InferOutput<typeof AnalyticsDetailsSchema>

export const AndroidAppSchema = v.pipe(
  v.partial(
    v.object({
      apiKeyId: v.pipe(
        v.string(),
        v.description(
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `AndroidApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](../../rest/v1beta1/projects.androidApps/getConfig). If `api_key_id` is not set in requests to [`androidApps.Create`](../../rest/v1beta1/projects.androidApps/create), then Firebase automatically associates an `api_key_id` with the `AndroidApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `AndroidApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.",
        ),
      ),
      appId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `AndroidApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The user-assigned display name for the `AndroidApp`.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
        ),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The resource name of the AndroidApp, in the format: projects/ PROJECT_IDENTIFIER/androidApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.androidApps#AndroidApp.FIELDS.app_id)).",
        ),
      ),
      packageName: v.pipe(
        v.string(),
        v.description(
          'Immutable. The canonical package name of the Android app as would appear in the Google Play Developer Console.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `AndroidApp`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sha1Hashes: v.pipe(
        v.array(v.string()),
        v.description('The SHA1 certificate hashes for the AndroidApp.'),
      ),
      sha256Hashes: v.pipe(
        v.array(v.string()),
        v.description('The SHA256 certificate hashes for the AndroidApp.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED']),
        v.description('Output only. The lifecycle state of the App.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of a Firebase App for Android.'),
)

export type AndroidApp = v.InferOutput<typeof AndroidAppSchema>

export const AndroidAppConfigSchema = v.pipe(
  v.partial(
    v.object({
      configFileContents: v.pipe(
        v.string(),
        v.description('The contents of the JSON configuration file.'),
      ),
      configFilename: v.pipe(
        v.string(),
        v.description(
          'The filename that the configuration artifact for the `AndroidApp` is typically saved as. For example: `google-services.json`',
        ),
      ),
    }),
  ),
  v.description('Configuration metadata of a single Firebase App for Android.'),
)

export type AndroidAppConfig = v.InferOutput<typeof AndroidAppConfigSchema>

export const DefaultResourcesSchema = v.pipe(
  v.partial(
    v.object({
      hostingSite: v.pipe(
        v.string(),
        v.description(
          'Output only. **DEPRECATED.** _Instead, find the default Firebase Hosting site name using the [ListSites](https://firebase.google.com/docs/reference/hosting/rest/v1beta1/projects.sites/list) within the Firebase Hosting REST API. Note that the default site for the Project might not yet be provisioned, so the return might not contain a default site._ The default Firebase Hosting site name, in the format: PROJECT_ID Though rare, your `projectId` might already be used as the name for an existing Hosting site in another project (learn more about creating non-default, [additional sites](https://firebase.google.com/docs/hosting/multisites)). In these cases, your `projectId` is appended with a hyphen then five alphanumeric characters to create your default Hosting site name. For example, if your `projectId` is `myproject123`, your default Hosting site name might be: `myproject123-a5c16`',
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      locationId: v.pipe(
        v.string(),
        v.description(
          "Output only. **DEPRECATED.** _Instead, use product-specific REST APIs to find the location of resources._ The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). This field is omitted if the default GCP resource location has not been finalized yet. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      realtimeDatabaseInstance: v.pipe(
        v.string(),
        v.description(
          'Output only. **DEPRECATED.** _Instead, find the default Firebase Realtime Database instance name using the [list endpoint](https://firebase.google.com/docs/reference/rest/database/database-management/rest/v1beta/projects.locations.instances/list) within the Firebase Realtime Database REST API. Note that the default instance for the Project might not yet be provisioned, so the return might not contain a default instance._ The default Firebase Realtime Database instance name, in the format: PROJECT_ID Though rare, your `projectId` might already be used as the name for an existing Realtime Database instance in another project (learn more about [database sharding](https://firebase.google.com/docs/database/usage/sharding)). In these cases, your `projectId` is appended with a hyphen then five alphanumeric characters to create your default Realtime Database instance name. For example, if your `projectId` is `myproject123`, your default database instance name might be: `myproject123-a5c16`',
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      storageBucket: v.pipe(
        v.string(),
        v.description(
          'Output only. **DEPRECATED.** _Instead, find the default Cloud Storage for Firebase bucket using the [list endpoint](https://firebase.google.com/docs/reference/rest/storage/rest/v1beta/projects.buckets/list) within the Cloud Storage for Firebase REST API. Note that the default bucket for the Project might not yet be provisioned, so the return might not contain a default bucket._ The default Cloud Storage for Firebase storage bucket, in the format: PROJECT_ID.appspot.com',
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
    }),
  ),
  v.description(
    '**DEPRECATED.** _Auto-provisioning of these resources is changing, so this object no longer reliably provides information about the resources within the Project. Instead, retrieve information about each resource directly from its resource-specific API._ The default auto-provisioned resources associated with the Project.',
  ),
  v.metadata({ deprecated: true }),
)

export type DefaultResources = v.InferOutput<typeof DefaultResourcesSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const FinalizeDefaultLocationRequestSchema = v.pipe(
  v.partial(
    v.object({
      locationId: v.pipe(
        v.string(),
        v.description(
          "The ID of the Project's default GCP resource location. The location must be one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations).",
        ),
      ),
    }),
  ),
  v.metadata({ deprecated: true }),
)

export type FinalizeDefaultLocationRequest = v.InferOutput<
  typeof FinalizeDefaultLocationRequestSchema
>

export const FirebaseAppInfoSchema = v.pipe(
  v.partial(
    v.object({
      apiKeyId: v.pipe(
        v.string(),
        v.description(
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the App. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's configuration artifact ([`AndroidApp`](../../rest/v1beta1/projects.androidApps/getConfig) | [`IosApp`](../../rest/v1beta1/projects.iosApps/getConfig) | [`WebApp`](../../rest/v1beta1/projects.webApps/getConfig)). If `api_key_id` is not set in requests to create the App ([`AndroidApp`](../../rest/v1beta1/projects.androidApps/create) | [`IosApp`](../../rest/v1beta1/projects.iosApps/create) | [`WebApp`](../../rest/v1beta1/projects.webApps/create)), then Firebase automatically associates an `api_key_id` with the App. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned.",
        ),
      ),
      appId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `WebApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The user-assigned display name of the Firebase App.'),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the Firebase App, in the format: projects/PROJECT_ID /iosApps/APP_ID or projects/PROJECT_ID/androidApps/APP_ID or projects/ PROJECT_ID/webApps/APP_ID',
        ),
      ),
      namespace: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The platform-specific identifier of the App. *Note:* For most use cases, use `appId`, which is the canonical, globally unique identifier for referencing an App. This string is derived from a native identifier for each platform: `packageName` for an `AndroidApp`, `bundleId` for an `IosApp`, and `webId` for a `WebApp`. Its contents should be treated as opaque, as the native identifier format may change as platforms evolve. This string is only unique within a `FirebaseProject` and its associated Apps.',
        ),
        v.metadata({ readOnly: true }),
      ),
      platform: v.pipe(
        v.picklist(['PLATFORM_UNSPECIFIED', 'IOS', 'ANDROID', 'WEB']),
        v.description('The platform of the Firebase App.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED']),
        v.description('Output only. The lifecycle state of the App.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A high-level summary of an App.'),
)

export type FirebaseAppInfo = v.InferOutput<typeof FirebaseAppInfoSchema>

export const FirebaseProjectSchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          "A set of user-defined annotations for the FirebaseProject. Learn more about annotations in Google's [AIP-128 standard](https://google.aip.dev/128#annotations). These annotations are intended solely for developers and client-side tools. Firebase services will not mutate this annotations set.",
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The user-assigned display name of the Project.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The resource name of the Project, in the format: projects/PROJECT_IDENTIFIER PROJECT_IDENTIFIER: the Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`.",
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. A user-assigned unique identifier for the Project. This identifier may appear in URLs or names for some Firebase resources associated with the Project, but it should generally be treated as a convenience alias to reference the Project.',
        ),
        v.metadata({ readOnly: true }),
      ),
      projectNumber: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The globally unique, Google-assigned canonical identifier for the Project. Use this identifier when configuring integrations and/or making API calls to Firebase or third-party services.',
        ),
        v.metadata({ readOnly: true }),
      ),
      resources: v.pipe(
        DefaultResourcesSchema,
        v.description(
          'Output only. **DEPRECATED.** _Auto-provisioning of these resources is changing, so this object no longer reliably provides information about the Project. Instead, retrieve information about each resource directly from its resource-specific API._ The default Firebase resources associated with the Project.',
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED']),
        v.description('Output only. The lifecycle state of the Project.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A `FirebaseProject` is the top-level Firebase entity. It is the container for Firebase Apps, Firebase Hosting sites, storage systems (Firebase Realtime Database, Cloud Firestore, Cloud Storage buckets), and other Firebase and Google Cloud Platform (GCP) resources. You create a `FirebaseProject` by calling AddFirebase and specifying an *existing* [GCP `Project`](https://cloud.google.com/resource-manager/reference/rest/v1/projects). This adds Firebase resources to the existing GCP `Project`. Since a FirebaseProject is actually also a GCP `Project`, a `FirebaseProject` has the same underlying GCP identifiers (`projectNumber` and `projectId`). This allows for easy interop with Google APIs.',
  ),
)

export type FirebaseProject = v.InferOutput<typeof FirebaseProjectSchema>

export const IosAppSchema = v.pipe(
  v.partial(
    v.object({
      apiKeyId: v.pipe(
        v.string(),
        v.description(
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `IosApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](../../rest/v1beta1/projects.iosApps/getConfig). If `api_key_id` is not set in requests to [`iosApps.Create`](../../rest/v1beta1/projects.iosApps/create), then Firebase automatically associates an `api_key_id` with the `IosApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `IosApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.",
        ),
      ),
      appId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `IosApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        ),
        v.metadata({ readOnly: true }),
      ),
      appStoreId: v.pipe(
        v.string(),
        v.description(
          'The automatically generated Apple ID assigned to the iOS app by Apple in the iOS App Store.',
        ),
      ),
      bundleId: v.pipe(
        v.string(),
        v.description(
          'Immutable. The canonical bundle ID of the iOS app as it would appear in the iOS AppStore.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The user-assigned display name for the `IosApp`.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
        ),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The resource name of the IosApp, in the format: projects/PROJECT_IDENTIFIER /iosApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.iosApps#IosApp.FIELDS.app_id)).",
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `IosApp`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED']),
        v.description('Output only. The lifecycle state of the App.'),
        v.metadata({ readOnly: true }),
      ),
      teamId: v.pipe(
        v.string(),
        v.description('The Apple Developer Team ID associated with the App in the App Store.'),
      ),
    }),
  ),
  v.description('Details of a Firebase App for iOS.'),
)

export type IosApp = v.InferOutput<typeof IosAppSchema>

export const IosAppConfigSchema = v.pipe(
  v.partial(
    v.object({
      configFileContents: v.pipe(
        v.string(),
        v.description('The content of the XML configuration file.'),
      ),
      configFilename: v.pipe(
        v.string(),
        v.description(
          'The filename that the configuration artifact for the `IosApp` is typically saved as. For example: `GoogleService-Info.plist`',
        ),
      ),
    }),
  ),
  v.description('Configuration metadata of a single Firebase App for iOS.'),
)

export type IosAppConfig = v.InferOutput<typeof IosAppConfigSchema>

export const ListAndroidAppsResponseSchema = v.partial(
  v.object({
    apps: v.pipe(
      v.array(AndroidAppSchema),
      v.description('List of each `AndroidApp` associated with the specified `FirebaseProject`.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListAndroidApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
      ),
    ),
  }),
)

export type ListAndroidAppsResponse = v.InferOutput<typeof ListAndroidAppsResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      features: v.pipe(
        v.array(
          v.picklist(['LOCATION_FEATURE_UNSPECIFIED', 'FIRESTORE', 'DEFAULT_STORAGE', 'FUNCTIONS']),
        ),
        v.description('Products and services that are available in the GCP resource location.'),
      ),
      locationId: v.pipe(
        v.string(),
        v.description(
          'The ID of the GCP resource location. It will be one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations#types).',
        ),
      ),
      type: v.pipe(
        v.picklist(['LOCATION_TYPE_UNSPECIFIED', 'REGIONAL', 'MULTI_REGIONAL']),
        v.description(
          'Indicates whether the GCP resource location is a [regional or multi-regional location](https://firebase.google.com/docs/projects/locations#types) for data replication.',
        ),
      ),
    }),
  ),
  v.description(
    '**DEPRECATED.** _This Location is no longer used to determine Firebase resource locations. Instead, consult product documentation to determine valid locations for each resource used in your Project._ A GCP resource location that can be selected for a FirebaseProject.',
  ),
  v.metadata({ deprecated: true }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListAvailableLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('One page of results from a call to `ListAvailableLocations`.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results and all available locations have been listed. This token can be used in a subsequent call to `ListAvailableLocations` to find more locations. Page tokens are short-lived and should not be persisted.',
        ),
      ),
    }),
  ),
  v.metadata({ deprecated: true }),
)

export type ListAvailableLocationsResponse = v.InferOutput<
  typeof ListAvailableLocationsResponseSchema
>

export const ProjectInfoSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('The user-assigned display name of the GCP `Project`, for example: `My App`'),
      ),
      locationId: v.pipe(
        v.string(),
        v.description(
          "The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). Not all Projects will have this field populated. If it is not populated, it means that the Project does not yet have a default GCP resource location. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
        ),
      ),
      project: v.pipe(
        v.string(),
        v.description(
          'The resource name of the GCP `Project` to which Firebase resources can be added, in the format: projects/PROJECT_IDENTIFIER Refer to the `FirebaseProject` [`name`](../projects#FirebaseProject.FIELDS.name) field for details about PROJECT_IDENTIFIER values.',
        ),
      ),
    }),
  ),
  v.description('A reference to a Google Cloud Platform (GCP) `Project`.'),
)

export type ProjectInfo = v.InferOutput<typeof ProjectInfoSchema>

export const ListAvailableProjectsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent calls to `ListAvailableProjects` to find the next group of Projects. Page tokens are short-lived and should not be persisted.',
      ),
    ),
    projectInfo: v.pipe(
      v.array(ProjectInfoSchema),
      v.description('The list of GCP `Projects` which can have Firebase resources added to them.'),
    ),
  }),
)

export type ListAvailableProjectsResponse = v.InferOutput<
  typeof ListAvailableProjectsResponseSchema
>

export const ListFirebaseProjectsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent calls to `ListFirebaseProjects` to find the next group of Projects. Page tokens are short-lived and should not be persisted.',
      ),
    ),
    results: v.pipe(
      v.array(FirebaseProjectSchema),
      v.description('One page of the list of Projects that are accessible to the caller.'),
    ),
  }),
)

export type ListFirebaseProjectsResponse = v.InferOutput<typeof ListFirebaseProjectsResponseSchema>

export const ListIosAppsResponseSchema = v.partial(
  v.object({
    apps: v.pipe(
      v.array(IosAppSchema),
      v.description('List of each `IosApp` associated with the specified `FirebaseProject`.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListIosApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
      ),
    ),
  }),
)

export type ListIosAppsResponse = v.InferOutput<typeof ListIosAppsResponseSchema>

export const ShaCertificateSchema = v.pipe(
  v.partial(
    v.object({
      certType: v.pipe(
        v.picklist(['SHA_CERTIFICATE_TYPE_UNSPECIFIED', 'SHA_1', 'SHA_256']),
        v.description('The type of SHA certificate encoded in the hash.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The resource name of the ShaCertificate for the AndroidApp, in the format: projects/PROJECT_IDENTIFIER/androidApps/APP_ID/sha/SHA_HASH * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.androidApps#AndroidApp.FIELDS.app_id)). * SHA_HASH: the certificate hash for the App (see [`shaHash`](../projects.androidApps.sha#ShaCertificate.FIELDS.sha_hash)).",
        ),
      ),
      shaHash: v.pipe(v.string(), v.description('The certificate hash for the `AndroidApp`.')),
    }),
  ),
  v.description('A SHA-1 or SHA-256 certificate associated with the AndroidApp.'),
)

export type ShaCertificate = v.InferOutput<typeof ShaCertificateSchema>

export const ListShaCertificatesResponseSchema = v.partial(
  v.object({
    certificates: v.pipe(
      v.array(ShaCertificateSchema),
      v.description('The list of each `ShaCertificate` associated with the `AndroidApp`.'),
    ),
  }),
)

export type ListShaCertificatesResponse = v.InferOutput<typeof ListShaCertificatesResponseSchema>

export const WebAppSchema = v.pipe(
  v.partial(
    v.object({
      apiKeyId: v.pipe(
        v.string(),
        v.description(
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `WebApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](../../rest/v1beta1/projects.webApps/getConfig). If `api_key_id` is not set in requests to [`webApps.Create`](../../rest/v1beta1/projects.webApps/create), then Firebase automatically associates an `api_key_id` with the `WebApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `WebApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.",
        ),
      ),
      appId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `WebApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        ),
        v.metadata({ readOnly: true }),
      ),
      appUrls: v.pipe(v.array(v.string()), v.description('The URLs where the `WebApp` is hosted.')),
      displayName: v.pipe(
        v.string(),
        v.description('The user-assigned display name for the `WebApp`.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
        ),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The resource name of the WebApp, in the format: projects/PROJECT_IDENTIFIER /webApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.webApps#WebApp.FIELDS.app_id)).",
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `WebApp`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED']),
        v.description('Output only. The lifecycle state of the App.'),
        v.metadata({ readOnly: true }),
      ),
      webId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. A unique, Firebase-assigned identifier for the `WebApp`. This identifier is only used to populate the `namespace` value for the `WebApp`. For most use cases, use `appId` to identify or reference the App. The `webId` value is only unique within a `FirebaseProject` and its associated Apps.',
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
    }),
  ),
  v.description('Details of a Firebase App for the web.'),
)

export type WebApp = v.InferOutput<typeof WebAppSchema>

export const ListWebAppsResponseSchema = v.partial(
  v.object({
    apps: v.pipe(
      v.array(WebAppSchema),
      v.description('List of each `WebApp` associated with the specified `FirebaseProject`.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListWebApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
      ),
    ),
  }),
)

export type ListWebAppsResponse = v.InferOutput<typeof ListWebAppsResponseSchema>

export const MessageSetSchema = v.pipe(
  v.partial(v.object({})),
  v.description("This is proto2's version of MessageSet."),
)

export type MessageSet = v.InferOutput<typeof MessageSetSchema>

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
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Describes the progress of an LRO. It is included in the `metadata` field of the `Operation`.',
  ),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const ProductMetadataSchema = v.pipe(
  v.partial(
    v.object({
      warningMessages: v.pipe(
        v.array(v.string()),
        v.description('List of warnings related to the associated operation.'),
      ),
    }),
  ),
  v.description('Metadata about a long-running Product operation.'),
)

export type ProductMetadata = v.InferOutput<typeof ProductMetadataSchema>

export const RemoveAnalyticsRequestSchema = v.partial(
  v.object({
    analyticsPropertyId: v.pipe(
      v.string(),
      v.description(
        'Optional. The ID of the Google Analytics property associated with the specified `FirebaseProject`. - If not set, then the Google Analytics property that is currently associated with the specified `FirebaseProject` is removed. - If set, and the specified `FirebaseProject` is currently associated with a *different* Google Analytics property, then the response is a `412 Precondition Failed` error. ',
      ),
    ),
  }),
)

export type RemoveAnalyticsRequest = v.InferOutput<typeof RemoveAnalyticsRequestSchema>

export const RemoveAndroidAppRequestSchema = v.partial(
  v.object({
    allowMissing: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, and the App is not found, the request will succeed but no action will be taken on the server.',
      ),
    ),
    etag: v.pipe(
      v.string(),
      v.description(
        'Checksum provided in the AndroidApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
      ),
    ),
    immediate: v.pipe(
      v.boolean(),
      v.description(
        'Determines whether to _immediately_ delete the AndroidApp. If set to true, the App is immediately deleted from the Project and cannot be restored to the Project. If not set, defaults to false, which means the App will be set to expire in 30 days. Within the 30 days, the App may be restored to the Project using UndeleteAndroidApp.',
      ),
    ),
    validateOnly: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the request is only validated. The App will _not_ be removed.',
      ),
    ),
  }),
)

export type RemoveAndroidAppRequest = v.InferOutput<typeof RemoveAndroidAppRequestSchema>

export const RemoveIosAppRequestSchema = v.partial(
  v.object({
    allowMissing: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, and the App is not found, the request will succeed but no action will be taken on the server.',
      ),
    ),
    etag: v.pipe(
      v.string(),
      v.description(
        'Checksum provided in the IosApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
      ),
    ),
    immediate: v.pipe(
      v.boolean(),
      v.description(
        'Determines whether to _immediately_ delete the IosApp. If set to true, the App is immediately deleted from the Project and cannot be restored to the Project. If not set, defaults to false, which means the App will be set to expire in 30 days. Within the 30 days, the App may be restored to the Project using UndeleteIosApp',
      ),
    ),
    validateOnly: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the request is only validated. The App will _not_ be removed.',
      ),
    ),
  }),
)

export type RemoveIosAppRequest = v.InferOutput<typeof RemoveIosAppRequestSchema>

export const RemoveWebAppRequestSchema = v.partial(
  v.object({
    allowMissing: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, and the App is not found, the request will succeed but no action will be taken on the server.',
      ),
    ),
    etag: v.pipe(
      v.string(),
      v.description(
        'Checksum provided in the WebApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
      ),
    ),
    immediate: v.pipe(
      v.boolean(),
      v.description(
        'Determines whether to _immediately_ delete the WebApp. If set to true, the App is immediately deleted from the Project and cannot be restored to the Project. If not set, defaults to false, which means the App will be set to expire in 30 days. Within the 30 days, the App may be restored to the Project using UndeleteWebApp',
      ),
    ),
    validateOnly: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the request is only validated. The App will _not_ be removed.',
      ),
    ),
  }),
)

export type RemoveWebAppRequest = v.InferOutput<typeof RemoveWebAppRequestSchema>

export const SearchFirebaseAppsResponseSchema = v.partial(
  v.object({
    apps: v.pipe(
      v.array(FirebaseAppInfoSchema),
      v.description('One page of results from a call to `SearchFirebaseApps`.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'If the result list is too large to fit in a single response, then a token is returned. This token can be used in a subsequent calls to `SearchFirebaseApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
      ),
    ),
  }),
)

export type SearchFirebaseAppsResponse = v.InferOutput<typeof SearchFirebaseAppsResponseSchema>

export const StatusProtoSchema = v.pipe(
  v.partial(
    v.object({
      canonicalCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The canonical error code (see codes.proto) that most closely corresponds to this status. This may be missing, and in the common case of the generic space, it definitely will be.',
        ),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Numeric code drawn from the space specified below. Often, this is the canonical error space, and code is drawn from google3/util/task/codes.proto',
        ),
      ),
      message: v.pipe(v.string(), v.description('Detail message')),
      messageSet: v.pipe(
        MessageSetSchema,
        v.description('message_set associates an arbitrary proto message with the status.'),
      ),
      space: v.pipe(
        v.string(),
        v.description(
          'The following are usually only present when code != 0 Space to which this status belongs',
        ),
      ),
    }),
  ),
  v.description('Wire-format for a Status object'),
)

export type StatusProto = v.InferOutput<typeof StatusProtoSchema>

export const UndeleteAndroidAppRequestSchema = v.partial(
  v.object({
    etag: v.pipe(
      v.string(),
      v.description(
        'Checksum provided in the AndroidApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
      ),
    ),
    validateOnly: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the request is only validated. The App will _not_ be undeleted.',
      ),
    ),
  }),
)

export type UndeleteAndroidAppRequest = v.InferOutput<typeof UndeleteAndroidAppRequestSchema>

export const UndeleteIosAppRequestSchema = v.partial(
  v.object({
    etag: v.pipe(
      v.string(),
      v.description(
        'Checksum provided in the IosApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
      ),
    ),
    validateOnly: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the request is only validated. The App will _not_ be undeleted.',
      ),
    ),
  }),
)

export type UndeleteIosAppRequest = v.InferOutput<typeof UndeleteIosAppRequestSchema>

export const UndeleteWebAppRequestSchema = v.partial(
  v.object({
    etag: v.pipe(
      v.string(),
      v.description(
        'Checksum provided in the WebApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
      ),
    ),
    validateOnly: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the request is only validated. The App will _not_ be undeleted.',
      ),
    ),
  }),
)

export type UndeleteWebAppRequest = v.InferOutput<typeof UndeleteWebAppRequestSchema>

export const WebAppConfigSchema = v.pipe(
  v.partial(
    v.object({
      apiKey: v.pipe(
        v.string(),
        v.description(
          'The [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key associated with the `WebApp`. Note that this value is _not_ the [`apiKeyId`](../projects.webApps#WebApp.FIELDS.api_key_id) (the UID) of the API key associated with the `WebApp`.',
        ),
      ),
      appId: v.pipe(
        v.string(),
        v.description(
          'Immutable. The globally unique, Firebase-assigned identifier for the `WebApp`.',
        ),
      ),
      authDomain: v.pipe(
        v.string(),
        v.description(
          'The domain Firebase Auth configures for OAuth redirects, in the format: PROJECT_ID.firebaseapp.com',
        ),
      ),
      databaseURL: v.pipe(
        v.string(),
        v.description(
          '**DEPRECATED.** _Instead, find the default Firebase Realtime Database instance name using the [list endpoint](https://firebase.google.com/docs/reference/rest/database/database-management/rest/v1beta/projects.locations.instances/list) within the Firebase Realtime Database REST API. Note that the default instance for the Project might not yet be provisioned, so the return might not contain a default instance._ The default Firebase Realtime Database URL.',
        ),
        v.metadata({ deprecated: true }),
      ),
      locationId: v.pipe(
        v.string(),
        v.description(
          "**DEPRECATED.** _Instead, use product-specific REST APIs to find the location of resources._ The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). This field is omitted if the default GCP resource location has not been finalized yet. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
        ),
        v.metadata({ deprecated: true }),
      ),
      measurementId: v.pipe(
        v.string(),
        v.description(
          'The unique Google-assigned identifier of the Google Analytics web stream associated with the `WebApp`. Firebase SDKs use this ID to interact with Google Analytics APIs. This field is only present if the `WebApp` is linked to a web stream in a Google Analytics App + Web property. Learn more about this ID and Google Analytics web streams in the [Analytics documentation](https://support.google.com/analytics/answer/9304153). To generate a `measurementId` and link the `WebApp` with a Google Analytics web stream, call [`AddGoogleAnalytics`](../../v1beta1/projects/addGoogleAnalytics). For apps using the Firebase JavaScript SDK v7.20.0 and later, Firebase dynamically fetches the `measurementId` when your app initializes Analytics. Having this ID in your config object is optional, but it does serve as a fallback in the rare case that the dynamic fetch fails.',
        ),
      ),
      messagingSenderId: v.pipe(
        v.string(),
        v.description('The sender ID for use with Firebase Cloud Messaging.'),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Immutable. A user-assigned unique identifier for the `FirebaseProject`.'),
      ),
      storageBucket: v.pipe(
        v.string(),
        v.description(
          '**DEPRECATED.** _Instead, find the default Cloud Storage for Firebase bucket using the [list endpoint](https://firebase.google.com/docs/reference/rest/storage/rest/v1beta/projects.buckets/list) within the Cloud Storage for Firebase REST API. Note that the default bucket for the Project might not yet be provisioned, so the return might not contain a default bucket._ The default Cloud Storage for Firebase storage bucket name.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Configuration metadata of a single Firebase App for the web.'),
)

export type WebAppConfig = v.InferOutput<typeof WebAppConfigSchema>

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

export const getV1beta1AvailableProjectsHandler = defineHandler({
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
  response: ListAvailableProjectsResponseSchema,
})

export const getV1beta1ProjectsHandler = defineHandler({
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
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListFirebaseProjectsResponseSchema,
})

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
  response: WebAppConfigSchema,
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
  json: WebAppSchema,
  response: WebAppSchema,
})

export const postV1beta1NameRemoveHandler = defineHandler({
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
  json: RemoveWebAppRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameUndeleteHandler = defineHandler({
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
  json: UndeleteWebAppRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentAndroidAppsHandler = defineHandler({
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
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListAndroidAppsResponseSchema,
})

export const postV1beta1ParentAndroidAppsHandler = defineHandler({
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
  json: AndroidAppSchema,
  response: OperationSchema,
})

export const getV1beta1ParentAvailableLocationsHandler = defineHandler({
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
  response: ListAvailableLocationsResponseSchema,
})

export const postV1beta1ParentDefaultLocationFinalizeHandler = defineHandler({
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
  json: FinalizeDefaultLocationRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentIosAppsHandler = defineHandler({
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
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListIosAppsResponseSchema,
})

export const postV1beta1ParentIosAppsHandler = defineHandler({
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
  json: IosAppSchema,
  response: OperationSchema,
})

export const getV1beta1ParentShaHandler = defineHandler({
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
  response: ListShaCertificatesResponseSchema,
})

export const postV1beta1ParentShaHandler = defineHandler({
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
  json: ShaCertificateSchema,
  response: ShaCertificateSchema,
})

export const getV1beta1ParentWebAppsHandler = defineHandler({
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
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListWebAppsResponseSchema,
})

export const postV1beta1ParentWebAppsHandler = defineHandler({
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
  json: WebAppSchema,
  response: OperationSchema,
})

export const postV1beta1ParentAddGoogleAnalyticsHandler = defineHandler({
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
  json: AddGoogleAnalyticsRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ParentRemoveAnalyticsHandler = defineHandler({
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
  json: RemoveAnalyticsRequestSchema,
  response: EmptySchema,
})

export const getV1beta1ParentSearchAppsHandler = defineHandler({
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
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: SearchFirebaseAppsResponseSchema,
})

export const postV1beta1ProjectAddFirebaseHandler = defineHandler({
  param: v.object({ project: v.string() }),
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
  json: AddFirebaseRequestSchema,
  response: OperationSchema,
})
