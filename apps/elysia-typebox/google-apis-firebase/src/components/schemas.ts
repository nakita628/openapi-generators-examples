import { t } from 'elysia'

export const AddFirebaseRequestSchema = t.Object(
  {
    locationId: t.Optional(
      t.String({
        description:
          "Deprecated. Instead, to set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the GCP `Project`. The ID of the Project's default GCP resource location. The location must be one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations).",
      }),
    ),
  },
  { description: 'All fields are required.' },
)

export const AddGoogleAnalyticsRequestSchema = t.Object({
  analyticsAccountId: t.Optional(
    t.String({
      description:
        'The ID for the existing [Google Analytics account](http://www.google.com/analytics/) that you want to link with the `FirebaseProject`. Specifying this field will provision a new Google Analytics property in your Google Analytics account and associate the new property with the `FirebaseProject`.',
    }),
  ),
  analyticsPropertyId: t.Optional(
    t.String({
      description:
        'The ID for the existing Google Analytics property that you want to associate with the `FirebaseProject`.',
    }),
  ),
})

export const AdminSdkConfigSchema = t.Object({
  databaseURL: t.Optional(
    t.String({
      description:
        '**DEPRECATED.** _Instead, find the default Firebase Realtime Database instance name using the [list endpoint](https://firebase.google.com/docs/reference/rest/database/database-management/rest/v1beta/projects.locations.instances/list) within the Firebase Realtime Database REST API. Note that the default instance for the Project might not yet be provisioned, so the return might not contain a default instance._ The default Firebase Realtime Database URL.',
      deprecated: true,
    }),
  ),
  locationId: t.Optional(
    t.String({
      description:
        "**DEPRECATED.** _Instead, use product-specific REST APIs to find the location of resources._ The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). This field is omitted if the default GCP resource location has not been finalized yet. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
      deprecated: true,
    }),
  ),
  projectId: t.Optional(
    t.String({
      description:
        'Immutable. A user-assigned unique identifier for the `FirebaseProject`. This identifier may appear in URLs or names for some Firebase resources associated with the Project, but it should generally be treated as a convenience alias to reference the Project.',
    }),
  ),
  storageBucket: t.Optional(
    t.String({
      description:
        '**DEPRECATED.** _Instead, find the default Cloud Storage for Firebase bucket using the [list endpoint](https://firebase.google.com/docs/reference/rest/storage/rest/v1beta/projects.buckets/list) within the Cloud Storage for Firebase REST API. Note that the default bucket for the Project might not yet be provisioned, so the return might not contain a default bucket._ The default Cloud Storage for Firebase storage bucket name.',
      deprecated: true,
    }),
  ),
})

export const AnalyticsPropertySchema = t.Object(
  {
    analyticsAccountId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The ID of the [Google Analytics account](https://www.google.com/analytics/) for the Google Analytics property associated with the specified FirebaseProject.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The display name of the Google Analytics property associated with the specified `FirebaseProject`.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'The globally unique, Google-assigned identifier of the Google Analytics property associated with the specified `FirebaseProject`. If you called [`AddGoogleAnalytics`](../../v1beta1/projects/addGoogleAnalytics) to link the `FirebaseProject` with a Google Analytics account, the value in this `id` field is the same as the ID of the property either specified or provisioned with that call to `AddGoogleAnalytics`.',
      }),
    ),
  },
  { description: 'Details of a Google Analytics property' },
)

export const StreamMappingSchema = t.Object(
  {
    app: t.Optional(
      t.String({
        description:
          'The resource name of the Firebase App associated with the Google Analytics data stream, in the format: projects/PROJECT_IDENTIFIER/androidApps/APP_ID or projects/PROJECT_IDENTIFIER/iosApps/APP_ID or projects/PROJECT_IDENTIFIER /webApps/APP_ID Refer to the `FirebaseProject` [`name`](../projects#FirebaseProject.FIELDS.name) field for details about PROJECT_IDENTIFIER values.',
      }),
    ),
    measurementId: t.Optional(
      t.String({
        description:
          'Applicable for Firebase Web Apps only. The unique Google-assigned identifier of the Google Analytics web stream associated with the Firebase Web App. Firebase SDKs use this ID to interact with Google Analytics APIs. Learn more about this ID and Google Analytics web streams in the [Analytics documentation](https://support.google.com/analytics/answer/9304153).',
      }),
    ),
    streamId: t.Optional(
      t.String({
        description:
          'The unique Google-assigned identifier of the Google Analytics data stream associated with the Firebase App. Learn more about Google Analytics data streams in the [Analytics documentation](https://support.google.com/analytics/answer/9303323).',
      }),
    ),
  },
  { description: 'A mapping of a Firebase App to a Google Analytics data stream' },
)

export const AnalyticsDetailsSchema = t.Object({
  analyticsProperty: t.Optional(AnalyticsPropertySchema),
  streamMappings: t.Optional(
    t.Array(StreamMappingSchema, {
      description:
        ' - For `AndroidApps` and `IosApps`: a map of `app` to `streamId` for each Firebase App in the specified `FirebaseProject`. Each `app` and `streamId` appears only once. - For `WebApps`: a map of `app` to `streamId` and `measurementId` for each `WebApp` in the specified `FirebaseProject`. Each `app`, `streamId`, and `measurementId` appears only once.',
    }),
  ),
})

export const AndroidAppSchema = t.Object(
  {
    apiKeyId: t.Optional(
      t.String({
        description:
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `AndroidApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](../../rest/v1beta1/projects.androidApps/getConfig). If `api_key_id` is not set in requests to [`androidApps.Create`](../../rest/v1beta1/projects.androidApps/create), then Firebase automatically associates an `api_key_id` with the `AndroidApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `AndroidApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.",
      }),
    ),
    appId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `AndroidApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The user-assigned display name for the `AndroidApp`.' }),
    ),
    etag: t.Optional(
      t.String({
        description:
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The resource name of the AndroidApp, in the format: projects/ PROJECT_IDENTIFIER/androidApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.androidApps#AndroidApp.FIELDS.app_id)).",
      }),
    ),
    packageName: t.Optional(
      t.String({
        description:
          'Immutable. The canonical package name of the Android app as would appear in the Google Play Developer Console.',
      }),
    ),
    projectId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `AndroidApp`.',
        readOnly: true,
      }),
    ),
    sha1Hashes: t.Optional(
      t.Array(t.String(), { description: 'The SHA1 certificate hashes for the AndroidApp.' }),
    ),
    sha256Hashes: t.Optional(
      t.Array(t.String(), { description: 'The SHA256 certificate hashes for the AndroidApp.' }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED'], {
        description: 'Output only. The lifecycle state of the App.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Details of a Firebase App for Android.' },
)

export const AndroidAppConfigSchema = t.Object(
  {
    configFileContents: t.Optional(
      t.String({ format: 'byte', description: 'The contents of the JSON configuration file.' }),
    ),
    configFilename: t.Optional(
      t.String({
        description:
          'The filename that the configuration artifact for the `AndroidApp` is typically saved as. For example: `google-services.json`',
      }),
    ),
  },
  { description: 'Configuration metadata of a single Firebase App for Android.' },
)

export const DefaultResourcesSchema = t.Object(
  {
    hostingSite: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. **DEPRECATED.** _Instead, find the default Firebase Hosting site name using the [ListSites](https://firebase.google.com/docs/reference/hosting/rest/v1beta1/projects.sites/list) within the Firebase Hosting REST API. Note that the default site for the Project might not yet be provisioned, so the return might not contain a default site._ The default Firebase Hosting site name, in the format: PROJECT_ID Though rare, your `projectId` might already be used as the name for an existing Hosting site in another project (learn more about creating non-default, [additional sites](https://firebase.google.com/docs/hosting/multisites)). In these cases, your `projectId` is appended with a hyphen then five alphanumeric characters to create your default Hosting site name. For example, if your `projectId` is `myproject123`, your default Hosting site name might be: `myproject123-a5c16`',
        readOnly: true,
        deprecated: true,
      }),
    ),
    locationId: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. **DEPRECATED.** _Instead, use product-specific REST APIs to find the location of resources._ The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). This field is omitted if the default GCP resource location has not been finalized yet. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
        readOnly: true,
        deprecated: true,
      }),
    ),
    realtimeDatabaseInstance: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. **DEPRECATED.** _Instead, find the default Firebase Realtime Database instance name using the [list endpoint](https://firebase.google.com/docs/reference/rest/database/database-management/rest/v1beta/projects.locations.instances/list) within the Firebase Realtime Database REST API. Note that the default instance for the Project might not yet be provisioned, so the return might not contain a default instance._ The default Firebase Realtime Database instance name, in the format: PROJECT_ID Though rare, your `projectId` might already be used as the name for an existing Realtime Database instance in another project (learn more about [database sharding](https://firebase.google.com/docs/database/usage/sharding)). In these cases, your `projectId` is appended with a hyphen then five alphanumeric characters to create your default Realtime Database instance name. For example, if your `projectId` is `myproject123`, your default database instance name might be: `myproject123-a5c16`',
        readOnly: true,
        deprecated: true,
      }),
    ),
    storageBucket: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. **DEPRECATED.** _Instead, find the default Cloud Storage for Firebase bucket using the [list endpoint](https://firebase.google.com/docs/reference/rest/storage/rest/v1beta/projects.buckets/list) within the Cloud Storage for Firebase REST API. Note that the default bucket for the Project might not yet be provisioned, so the return might not contain a default bucket._ The default Cloud Storage for Firebase storage bucket, in the format: PROJECT_ID.appspot.com',
        readOnly: true,
        deprecated: true,
      }),
    ),
  },
  {
    description:
      '**DEPRECATED.** _Auto-provisioning of these resources is changing, so this object no longer reliably provides information about the resources within the Project. Instead, retrieve information about each resource directly from its resource-specific API._ The default auto-provisioned resources associated with the Project.',
    deprecated: true,
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const FinalizeDefaultLocationRequestSchema = t.Object(
  {
    locationId: t.Optional(
      t.String({
        description:
          "The ID of the Project's default GCP resource location. The location must be one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations).",
      }),
    ),
  },
  { deprecated: true },
)

export const FirebaseAppInfoSchema = t.Object(
  {
    apiKeyId: t.Optional(
      t.String({
        description:
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the App. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's configuration artifact ([`AndroidApp`](../../rest/v1beta1/projects.androidApps/getConfig) | [`IosApp`](../../rest/v1beta1/projects.iosApps/getConfig) | [`WebApp`](../../rest/v1beta1/projects.webApps/getConfig)). If `api_key_id` is not set in requests to create the App ([`AndroidApp`](../../rest/v1beta1/projects.androidApps/create) | [`IosApp`](../../rest/v1beta1/projects.iosApps/create) | [`WebApp`](../../rest/v1beta1/projects.webApps/create)), then Firebase automatically associates an `api_key_id` with the App. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned.",
      }),
    ),
    appId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `WebApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The user-assigned display name of the Firebase App.' }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the Firebase App, in the format: projects/PROJECT_ID /iosApps/APP_ID or projects/PROJECT_ID/androidApps/APP_ID or projects/ PROJECT_ID/webApps/APP_ID',
      }),
    ),
    namespace: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The platform-specific identifier of the App. *Note:* For most use cases, use `appId`, which is the canonical, globally unique identifier for referencing an App. This string is derived from a native identifier for each platform: `packageName` for an `AndroidApp`, `bundleId` for an `IosApp`, and `webId` for a `WebApp`. Its contents should be treated as opaque, as the native identifier format may change as platforms evolve. This string is only unique within a `FirebaseProject` and its associated Apps.',
        readOnly: true,
      }),
    ),
    platform: t.Optional(
      t.UnionEnum(['PLATFORM_UNSPECIFIED', 'IOS', 'ANDROID', 'WEB'], {
        description: 'The platform of the Firebase App.',
        default: undefined,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED'], {
        description: 'Output only. The lifecycle state of the App.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'A high-level summary of an App.' },
)

export const FirebaseProjectSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "A set of user-defined annotations for the FirebaseProject. Learn more about annotations in Google's [AIP-128 standard](https://google.aip.dev/128#annotations). These annotations are intended solely for developers and client-side tools. Firebase services will not mutate this annotations set.",
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The user-assigned display name of the Project.' }),
    ),
    etag: t.Optional(
      t.String({
        description:
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The resource name of the Project, in the format: projects/PROJECT_IDENTIFIER PROJECT_IDENTIFIER: the Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`.",
      }),
    ),
    projectId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. A user-assigned unique identifier for the Project. This identifier may appear in URLs or names for some Firebase resources associated with the Project, but it should generally be treated as a convenience alias to reference the Project.',
        readOnly: true,
      }),
    ),
    projectNumber: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The globally unique, Google-assigned canonical identifier for the Project. Use this identifier when configuring integrations and/or making API calls to Firebase or third-party services.',
        readOnly: true,
      }),
    ),
    resources: t.ReadonlyOptional(DefaultResourcesSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED'], {
        description: 'Output only. The lifecycle state of the Project.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A `FirebaseProject` is the top-level Firebase entity. It is the container for Firebase Apps, Firebase Hosting sites, storage systems (Firebase Realtime Database, Cloud Firestore, Cloud Storage buckets), and other Firebase and Google Cloud Platform (GCP) resources. You create a `FirebaseProject` by calling AddFirebase and specifying an *existing* [GCP `Project`](https://cloud.google.com/resource-manager/reference/rest/v1/projects). This adds Firebase resources to the existing GCP `Project`. Since a FirebaseProject is actually also a GCP `Project`, a `FirebaseProject` has the same underlying GCP identifiers (`projectNumber` and `projectId`). This allows for easy interop with Google APIs.',
  },
)

export const IosAppSchema = t.Object(
  {
    apiKeyId: t.Optional(
      t.String({
        description:
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `IosApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](../../rest/v1beta1/projects.iosApps/getConfig). If `api_key_id` is not set in requests to [`iosApps.Create`](../../rest/v1beta1/projects.iosApps/create), then Firebase automatically associates an `api_key_id` with the `IosApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `IosApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.",
      }),
    ),
    appId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `IosApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        readOnly: true,
      }),
    ),
    appStoreId: t.Optional(
      t.String({
        description:
          'The automatically generated Apple ID assigned to the iOS app by Apple in the iOS App Store.',
      }),
    ),
    bundleId: t.Optional(
      t.String({
        description:
          'Immutable. The canonical bundle ID of the iOS app as it would appear in the iOS AppStore.',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The user-assigned display name for the `IosApp`.' }),
    ),
    etag: t.Optional(
      t.String({
        description:
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The resource name of the IosApp, in the format: projects/PROJECT_IDENTIFIER /iosApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.iosApps#IosApp.FIELDS.app_id)).",
      }),
    ),
    projectId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `IosApp`.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED'], {
        description: 'Output only. The lifecycle state of the App.',
        readOnly: true,
        default: undefined,
      }),
    ),
    teamId: t.Optional(
      t.String({
        description: 'The Apple Developer Team ID associated with the App in the App Store.',
      }),
    ),
  },
  { description: 'Details of a Firebase App for iOS.' },
)

export const IosAppConfigSchema = t.Object(
  {
    configFileContents: t.Optional(
      t.String({ format: 'byte', description: 'The content of the XML configuration file.' }),
    ),
    configFilename: t.Optional(
      t.String({
        description:
          'The filename that the configuration artifact for the `IosApp` is typically saved as. For example: `GoogleService-Info.plist`',
      }),
    ),
  },
  { description: 'Configuration metadata of a single Firebase App for iOS.' },
)

export const ListAndroidAppsResponseSchema = t.Object({
  apps: t.Optional(
    t.Array(AndroidAppSchema, {
      description: 'List of each `AndroidApp` associated with the specified `FirebaseProject`.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListAndroidApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
    }),
  ),
})

export const LocationSchema = t.Object(
  {
    features: t.Optional(
      t.Array(
        t.UnionEnum(['LOCATION_FEATURE_UNSPECIFIED', 'FIRESTORE', 'DEFAULT_STORAGE', 'FUNCTIONS'], {
          default: undefined,
        }),
        { description: 'Products and services that are available in the GCP resource location.' },
      ),
    ),
    locationId: t.Optional(
      t.String({
        description:
          'The ID of the GCP resource location. It will be one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations#types).',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['LOCATION_TYPE_UNSPECIFIED', 'REGIONAL', 'MULTI_REGIONAL'], {
        description:
          'Indicates whether the GCP resource location is a [regional or multi-regional location](https://firebase.google.com/docs/projects/locations#types) for data replication.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      '**DEPRECATED.** _This Location is no longer used to determine Firebase resource locations. Instead, consult product documentation to determine valid locations for each resource used in your Project._ A GCP resource location that can be selected for a FirebaseProject.',
    deprecated: true,
  },
)

export const ListAvailableLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'One page of results from a call to `ListAvailableLocations`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results and all available locations have been listed. This token can be used in a subsequent call to `ListAvailableLocations` to find more locations. Page tokens are short-lived and should not be persisted.',
      }),
    ),
  },
  { deprecated: true },
)

export const ProjectInfoSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description: 'The user-assigned display name of the GCP `Project`, for example: `My App`',
      }),
    ),
    locationId: t.Optional(
      t.String({
        description:
          "The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). Not all Projects will have this field populated. If it is not populated, it means that the Project does not yet have a default GCP resource location. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
      }),
    ),
    project: t.Optional(
      t.String({
        description:
          'The resource name of the GCP `Project` to which Firebase resources can be added, in the format: projects/PROJECT_IDENTIFIER Refer to the `FirebaseProject` [`name`](../projects#FirebaseProject.FIELDS.name) field for details about PROJECT_IDENTIFIER values.',
      }),
    ),
  },
  { description: 'A reference to a Google Cloud Platform (GCP) `Project`.' },
)

export const ListAvailableProjectsResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent calls to `ListAvailableProjects` to find the next group of Projects. Page tokens are short-lived and should not be persisted.',
    }),
  ),
  projectInfo: t.Optional(
    t.Array(ProjectInfoSchema, {
      description: 'The list of GCP `Projects` which can have Firebase resources added to them.',
    }),
  ),
})

export const ListFirebaseProjectsResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent calls to `ListFirebaseProjects` to find the next group of Projects. Page tokens are short-lived and should not be persisted.',
    }),
  ),
  results: t.Optional(
    t.Array(FirebaseProjectSchema, {
      description: 'One page of the list of Projects that are accessible to the caller.',
    }),
  ),
})

export const ListIosAppsResponseSchema = t.Object({
  apps: t.Optional(
    t.Array(IosAppSchema, {
      description: 'List of each `IosApp` associated with the specified `FirebaseProject`.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListIosApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
    }),
  ),
})

export const ShaCertificateSchema = t.Object(
  {
    certType: t.Optional(
      t.UnionEnum(['SHA_CERTIFICATE_TYPE_UNSPECIFIED', 'SHA_1', 'SHA_256'], {
        description: 'The type of SHA certificate encoded in the hash.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The resource name of the ShaCertificate for the AndroidApp, in the format: projects/PROJECT_IDENTIFIER/androidApps/APP_ID/sha/SHA_HASH * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.androidApps#AndroidApp.FIELDS.app_id)). * SHA_HASH: the certificate hash for the App (see [`shaHash`](../projects.androidApps.sha#ShaCertificate.FIELDS.sha_hash)).",
      }),
    ),
    shaHash: t.Optional(t.String({ description: 'The certificate hash for the `AndroidApp`.' })),
  },
  { description: 'A SHA-1 or SHA-256 certificate associated with the AndroidApp.' },
)

export const ListShaCertificatesResponseSchema = t.Object({
  certificates: t.Optional(
    t.Array(ShaCertificateSchema, {
      description: 'The list of each `ShaCertificate` associated with the `AndroidApp`.',
    }),
  ),
})

export const WebAppSchema = t.Object(
  {
    apiKeyId: t.Optional(
      t.String({
        description:
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `WebApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](../../rest/v1beta1/projects.webApps/getConfig). If `api_key_id` is not set in requests to [`webApps.Create`](../../rest/v1beta1/projects.webApps/create), then Firebase automatically associates an `api_key_id` with the `WebApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `WebApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.",
      }),
    ),
    appId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `WebApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        readOnly: true,
      }),
    ),
    appUrls: t.Optional(
      t.Array(t.String(), { description: 'The URLs where the `WebApp` is hosted.' }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The user-assigned display name for the `WebApp`.' }),
    ),
    etag: t.Optional(
      t.String({
        description:
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The resource name of the WebApp, in the format: projects/PROJECT_IDENTIFIER /webApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.webApps#WebApp.FIELDS.app_id)).",
      }),
    ),
    projectId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `WebApp`.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'DELETED'], {
        description: 'Output only. The lifecycle state of the App.',
        readOnly: true,
        default: undefined,
      }),
    ),
    webId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. A unique, Firebase-assigned identifier for the `WebApp`. This identifier is only used to populate the `namespace` value for the `WebApp`. For most use cases, use `appId` to identify or reference the App. The `webId` value is only unique within a `FirebaseProject` and its associated Apps.',
        readOnly: true,
        deprecated: true,
      }),
    ),
  },
  { description: 'Details of a Firebase App for the web.' },
)

export const ListWebAppsResponseSchema = t.Object({
  apps: t.Optional(
    t.Array(WebAppSchema, {
      description: 'List of each `WebApp` associated with the specified `FirebaseProject`.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListWebApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
    }),
  ),
})

export const MessageSetSchema = t.Object(
  {},
  { description: "This is proto2's version of MessageSet." },
)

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
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const OperationMetadataSchema = t.Object(
  {},
  {
    description:
      'Describes the progress of an LRO. It is included in the `metadata` field of the `Operation`.',
  },
)

export const ProductMetadataSchema = t.Object(
  {
    warningMessages: t.Optional(
      t.Array(t.String(), { description: 'List of warnings related to the associated operation.' }),
    ),
  },
  { description: 'Metadata about a long-running Product operation.' },
)

export const RemoveAnalyticsRequestSchema = t.Object({
  analyticsPropertyId: t.Optional(
    t.String({
      description:
        'Optional. The ID of the Google Analytics property associated with the specified `FirebaseProject`. - If not set, then the Google Analytics property that is currently associated with the specified `FirebaseProject` is removed. - If set, and the specified `FirebaseProject` is currently associated with a *different* Google Analytics property, then the response is a `412 Precondition Failed` error. ',
    }),
  ),
})

export const RemoveAndroidAppRequestSchema = t.Object({
  allowMissing: t.Optional(
    t.Boolean({
      description:
        'If set to true, and the App is not found, the request will succeed but no action will be taken on the server.',
    }),
  ),
  etag: t.Optional(
    t.String({
      description:
        'Checksum provided in the AndroidApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
    }),
  ),
  immediate: t.Optional(
    t.Boolean({
      description:
        'Determines whether to _immediately_ delete the AndroidApp. If set to true, the App is immediately deleted from the Project and cannot be restored to the Project. If not set, defaults to false, which means the App will be set to expire in 30 days. Within the 30 days, the App may be restored to the Project using UndeleteAndroidApp.',
    }),
  ),
  validateOnly: t.Optional(
    t.Boolean({
      description: 'If set to true, the request is only validated. The App will _not_ be removed.',
    }),
  ),
})

export const RemoveIosAppRequestSchema = t.Object({
  allowMissing: t.Optional(
    t.Boolean({
      description:
        'If set to true, and the App is not found, the request will succeed but no action will be taken on the server.',
    }),
  ),
  etag: t.Optional(
    t.String({
      description:
        'Checksum provided in the IosApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
    }),
  ),
  immediate: t.Optional(
    t.Boolean({
      description:
        'Determines whether to _immediately_ delete the IosApp. If set to true, the App is immediately deleted from the Project and cannot be restored to the Project. If not set, defaults to false, which means the App will be set to expire in 30 days. Within the 30 days, the App may be restored to the Project using UndeleteIosApp',
    }),
  ),
  validateOnly: t.Optional(
    t.Boolean({
      description: 'If set to true, the request is only validated. The App will _not_ be removed.',
    }),
  ),
})

export const RemoveWebAppRequestSchema = t.Object({
  allowMissing: t.Optional(
    t.Boolean({
      description:
        'If set to true, and the App is not found, the request will succeed but no action will be taken on the server.',
    }),
  ),
  etag: t.Optional(
    t.String({
      description:
        'Checksum provided in the WebApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
    }),
  ),
  immediate: t.Optional(
    t.Boolean({
      description:
        'Determines whether to _immediately_ delete the WebApp. If set to true, the App is immediately deleted from the Project and cannot be restored to the Project. If not set, defaults to false, which means the App will be set to expire in 30 days. Within the 30 days, the App may be restored to the Project using UndeleteWebApp',
    }),
  ),
  validateOnly: t.Optional(
    t.Boolean({
      description: 'If set to true, the request is only validated. The App will _not_ be removed.',
    }),
  ),
})

export const SearchFirebaseAppsResponseSchema = t.Object({
  apps: t.Optional(
    t.Array(FirebaseAppInfoSchema, {
      description: 'One page of results from a call to `SearchFirebaseApps`.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. This token can be used in a subsequent calls to `SearchFirebaseApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
    }),
  ),
})

export const StatusProtoSchema = t.Object(
  {
    canonicalCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The canonical error code (see codes.proto) that most closely corresponds to this status. This may be missing, and in the common case of the generic space, it definitely will be.',
      }),
    ),
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Numeric code drawn from the space specified below. Often, this is the canonical error space, and code is drawn from google3/util/task/codes.proto',
      }),
    ),
    message: t.Optional(t.String({ description: 'Detail message' })),
    messageSet: t.Optional(MessageSetSchema),
    space: t.Optional(
      t.String({
        description:
          'The following are usually only present when code != 0 Space to which this status belongs',
      }),
    ),
  },
  { description: 'Wire-format for a Status object' },
)

export const UndeleteAndroidAppRequestSchema = t.Object({
  etag: t.Optional(
    t.String({
      description:
        'Checksum provided in the AndroidApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
    }),
  ),
  validateOnly: t.Optional(
    t.Boolean({
      description:
        'If set to true, the request is only validated. The App will _not_ be undeleted.',
    }),
  ),
})

export const UndeleteIosAppRequestSchema = t.Object({
  etag: t.Optional(
    t.String({
      description:
        'Checksum provided in the IosApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
    }),
  ),
  validateOnly: t.Optional(
    t.Boolean({
      description:
        'If set to true, the request is only validated. The App will _not_ be undeleted.',
    }),
  ),
})

export const UndeleteWebAppRequestSchema = t.Object({
  etag: t.Optional(
    t.String({
      description:
        'Checksum provided in the WebApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
    }),
  ),
  validateOnly: t.Optional(
    t.Boolean({
      description:
        'If set to true, the request is only validated. The App will _not_ be undeleted.',
    }),
  ),
})

export const WebAppConfigSchema = t.Object(
  {
    apiKey: t.Optional(
      t.String({
        description:
          'The [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key associated with the `WebApp`. Note that this value is _not_ the [`apiKeyId`](../projects.webApps#WebApp.FIELDS.api_key_id) (the UID) of the API key associated with the `WebApp`.',
      }),
    ),
    appId: t.Optional(
      t.String({
        description:
          'Immutable. The globally unique, Firebase-assigned identifier for the `WebApp`.',
      }),
    ),
    authDomain: t.Optional(
      t.String({
        description:
          'The domain Firebase Auth configures for OAuth redirects, in the format: PROJECT_ID.firebaseapp.com',
      }),
    ),
    databaseURL: t.Optional(
      t.String({
        description:
          '**DEPRECATED.** _Instead, find the default Firebase Realtime Database instance name using the [list endpoint](https://firebase.google.com/docs/reference/rest/database/database-management/rest/v1beta/projects.locations.instances/list) within the Firebase Realtime Database REST API. Note that the default instance for the Project might not yet be provisioned, so the return might not contain a default instance._ The default Firebase Realtime Database URL.',
        deprecated: true,
      }),
    ),
    locationId: t.Optional(
      t.String({
        description:
          "**DEPRECATED.** _Instead, use product-specific REST APIs to find the location of resources._ The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). This field is omitted if the default GCP resource location has not been finalized yet. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
        deprecated: true,
      }),
    ),
    measurementId: t.Optional(
      t.String({
        description:
          'The unique Google-assigned identifier of the Google Analytics web stream associated with the `WebApp`. Firebase SDKs use this ID to interact with Google Analytics APIs. This field is only present if the `WebApp` is linked to a web stream in a Google Analytics App + Web property. Learn more about this ID and Google Analytics web streams in the [Analytics documentation](https://support.google.com/analytics/answer/9304153). To generate a `measurementId` and link the `WebApp` with a Google Analytics web stream, call [`AddGoogleAnalytics`](../../v1beta1/projects/addGoogleAnalytics). For apps using the Firebase JavaScript SDK v7.20.0 and later, Firebase dynamically fetches the `measurementId` when your app initializes Analytics. Having this ID in your config object is optional, but it does serve as a fallback in the rare case that the dynamic fetch fails.',
      }),
    ),
    messagingSenderId: t.Optional(
      t.String({ description: 'The sender ID for use with Firebase Cloud Messaging.' }),
    ),
    projectId: t.Optional(
      t.String({
        description: 'Immutable. A user-assigned unique identifier for the `FirebaseProject`.',
      }),
    ),
    storageBucket: t.Optional(
      t.String({
        description:
          '**DEPRECATED.** _Instead, find the default Cloud Storage for Firebase bucket using the [list endpoint](https://firebase.google.com/docs/reference/rest/storage/rest/v1beta/projects.buckets/list) within the Cloud Storage for Firebase REST API. Note that the default bucket for the Project might not yet be provisioned, so the return might not contain a default bucket._ The default Cloud Storage for Firebase storage bucket name.',
        deprecated: true,
      }),
    ),
  },
  { description: 'Configuration metadata of a single Firebase App for the web.' },
)
