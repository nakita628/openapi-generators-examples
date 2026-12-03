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

export const AddFirebaseRequestSchema = Type.Object(
  {
    locationId: Type.Optional(
      Type.String({
        description:
          "Deprecated. Instead, to set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the GCP `Project`. The ID of the Project's default GCP resource location. The location must be one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations).",
      }),
    ),
  },
  { ref: 'AddFirebaseRequest', description: 'All fields are required.' },
)

export type AddFirebaseRequest = Static<typeof AddFirebaseRequestSchema>

export const AddGoogleAnalyticsRequestSchema = Type.Object(
  {
    analyticsAccountId: Type.Optional(
      Type.String({
        description:
          'The ID for the existing [Google Analytics account](http://www.google.com/analytics/) that you want to link with the `FirebaseProject`. Specifying this field will provision a new Google Analytics property in your Google Analytics account and associate the new property with the `FirebaseProject`.',
      }),
    ),
    analyticsPropertyId: Type.Optional(
      Type.String({
        description:
          'The ID for the existing Google Analytics property that you want to associate with the `FirebaseProject`.',
      }),
    ),
  },
  { ref: 'AddGoogleAnalyticsRequest' },
)

export type AddGoogleAnalyticsRequest = Static<typeof AddGoogleAnalyticsRequestSchema>

export const AdminSdkConfigSchema = Type.Object(
  {
    databaseURL: Type.Optional(
      Type.String({
        description:
          '**DEPRECATED.** _Instead, find the default Firebase Realtime Database instance name using the [list endpoint](https://firebase.google.com/docs/reference/rest/database/database-management/rest/v1beta/projects.locations.instances/list) within the Firebase Realtime Database REST API. Note that the default instance for the Project might not yet be provisioned, so the return might not contain a default instance._ The default Firebase Realtime Database URL.',
        deprecated: true,
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description:
          "**DEPRECATED.** _Instead, use product-specific REST APIs to find the location of resources._ The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). This field is omitted if the default GCP resource location has not been finalized yet. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
        deprecated: true,
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Immutable. A user-assigned unique identifier for the `FirebaseProject`. This identifier may appear in URLs or names for some Firebase resources associated with the Project, but it should generally be treated as a convenience alias to reference the Project.',
      }),
    ),
    storageBucket: Type.Optional(
      Type.String({
        description:
          '**DEPRECATED.** _Instead, find the default Cloud Storage for Firebase bucket using the [list endpoint](https://firebase.google.com/docs/reference/rest/storage/rest/v1beta/projects.buckets/list) within the Cloud Storage for Firebase REST API. Note that the default bucket for the Project might not yet be provisioned, so the return might not contain a default bucket._ The default Cloud Storage for Firebase storage bucket name.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'AdminSdkConfig' },
)

export type AdminSdkConfig = Static<typeof AdminSdkConfigSchema>

export const AnalyticsPropertySchema = Type.Object(
  {
    analyticsAccountId: Type.Optional(
      Type.String({
        description:
          'Output only. The ID of the [Google Analytics account](https://www.google.com/analytics/) for the Google Analytics property associated with the specified FirebaseProject.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the Google Analytics property associated with the specified `FirebaseProject`.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The globally unique, Google-assigned identifier of the Google Analytics property associated with the specified `FirebaseProject`. If you called [`AddGoogleAnalytics`](../../v1beta1/projects/addGoogleAnalytics) to link the `FirebaseProject` with a Google Analytics account, the value in this `id` field is the same as the ID of the property either specified or provisioned with that call to `AddGoogleAnalytics`.',
      }),
    ),
  },
  { ref: 'AnalyticsProperty', description: 'Details of a Google Analytics property' },
)

export type AnalyticsProperty = Static<typeof AnalyticsPropertySchema>

export const StreamMappingSchema = Type.Object(
  {
    app: Type.Optional(
      Type.String({
        description:
          'The resource name of the Firebase App associated with the Google Analytics data stream, in the format: projects/PROJECT_IDENTIFIER/androidApps/APP_ID or projects/PROJECT_IDENTIFIER/iosApps/APP_ID or projects/PROJECT_IDENTIFIER /webApps/APP_ID Refer to the `FirebaseProject` [`name`](../projects#FirebaseProject.FIELDS.name) field for details about PROJECT_IDENTIFIER values.',
      }),
    ),
    measurementId: Type.Optional(
      Type.String({
        description:
          'Applicable for Firebase Web Apps only. The unique Google-assigned identifier of the Google Analytics web stream associated with the Firebase Web App. Firebase SDKs use this ID to interact with Google Analytics APIs. Learn more about this ID and Google Analytics web streams in the [Analytics documentation](https://support.google.com/analytics/answer/9304153).',
      }),
    ),
    streamId: Type.Optional(
      Type.String({
        description:
          'The unique Google-assigned identifier of the Google Analytics data stream associated with the Firebase App. Learn more about Google Analytics data streams in the [Analytics documentation](https://support.google.com/analytics/answer/9303323).',
      }),
    ),
  },
  {
    ref: 'StreamMapping',
    description: 'A mapping of a Firebase App to a Google Analytics data stream',
  },
)

export type StreamMapping = Static<typeof StreamMappingSchema>

export const AnalyticsDetailsSchema = Type.Object(
  {
    analyticsProperty: Type.Optional(AnalyticsPropertySchema),
    streamMappings: Type.Optional(
      Type.Array(StreamMappingSchema, {
        description:
          ' - For `AndroidApps` and `IosApps`: a map of `app` to `streamId` for each Firebase App in the specified `FirebaseProject`. Each `app` and `streamId` appears only once. - For `WebApps`: a map of `app` to `streamId` and `measurementId` for each `WebApp` in the specified `FirebaseProject`. Each `app`, `streamId`, and `measurementId` appears only once.',
      }),
    ),
  },
  { ref: 'AnalyticsDetails' },
)

export type AnalyticsDetails = Static<typeof AnalyticsDetailsSchema>

export const AndroidAppSchema = Type.Object(
  {
    apiKeyId: Type.Optional(
      Type.String({
        description:
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `AndroidApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](../../rest/v1beta1/projects.androidApps/getConfig). If `api_key_id` is not set in requests to [`androidApps.Create`](../../rest/v1beta1/projects.androidApps/create), then Firebase automatically associates an `api_key_id` with the `AndroidApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `AndroidApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.",
      }),
    ),
    appId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `AndroidApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The user-assigned display name for the `AndroidApp`.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The resource name of the AndroidApp, in the format: projects/ PROJECT_IDENTIFIER/androidApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.androidApps#AndroidApp.FIELDS.app_id)).",
      }),
    ),
    packageName: Type.Optional(
      Type.String({
        description:
          'Immutable. The canonical package name of the Android app as would appear in the Google Play Developer Console.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `AndroidApp`.',
        readOnly: true,
      }),
    ),
    sha1Hashes: Type.Optional(
      Type.Array(Type.String(), { description: 'The SHA1 certificate hashes for the AndroidApp.' }),
    ),
    sha256Hashes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The SHA256 certificate hashes for the AndroidApp.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('ACTIVE'), Type.Literal('DELETED')],
        { description: 'Output only. The lifecycle state of the App.', readOnly: true },
      ),
    ),
  },
  { ref: 'AndroidApp', description: 'Details of a Firebase App for Android.' },
)

export type AndroidApp = Static<typeof AndroidAppSchema>

export const AndroidAppConfigSchema = Type.Object(
  {
    configFileContents: Type.Optional(
      Type.String({ description: 'The contents of the JSON configuration file.' }),
    ),
    configFilename: Type.Optional(
      Type.String({
        description:
          'The filename that the configuration artifact for the `AndroidApp` is typically saved as. For example: `google-services.json`',
      }),
    ),
  },
  {
    ref: 'AndroidAppConfig',
    description: 'Configuration metadata of a single Firebase App for Android.',
  },
)

export type AndroidAppConfig = Static<typeof AndroidAppConfigSchema>

export const DefaultResourcesSchema = Type.Object(
  {
    hostingSite: Type.Optional(
      Type.String({
        description:
          'Output only. **DEPRECATED.** _Instead, find the default Firebase Hosting site name using the [ListSites](https://firebase.google.com/docs/reference/hosting/rest/v1beta1/projects.sites/list) within the Firebase Hosting REST API. Note that the default site for the Project might not yet be provisioned, so the return might not contain a default site._ The default Firebase Hosting site name, in the format: PROJECT_ID Though rare, your `projectId` might already be used as the name for an existing Hosting site in another project (learn more about creating non-default, [additional sites](https://firebase.google.com/docs/hosting/multisites)). In these cases, your `projectId` is appended with a hyphen then five alphanumeric characters to create your default Hosting site name. For example, if your `projectId` is `myproject123`, your default Hosting site name might be: `myproject123-a5c16`',
        deprecated: true,
        readOnly: true,
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description:
          "Output only. **DEPRECATED.** _Instead, use product-specific REST APIs to find the location of resources._ The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). This field is omitted if the default GCP resource location has not been finalized yet. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
        deprecated: true,
        readOnly: true,
      }),
    ),
    realtimeDatabaseInstance: Type.Optional(
      Type.String({
        description:
          'Output only. **DEPRECATED.** _Instead, find the default Firebase Realtime Database instance name using the [list endpoint](https://firebase.google.com/docs/reference/rest/database/database-management/rest/v1beta/projects.locations.instances/list) within the Firebase Realtime Database REST API. Note that the default instance for the Project might not yet be provisioned, so the return might not contain a default instance._ The default Firebase Realtime Database instance name, in the format: PROJECT_ID Though rare, your `projectId` might already be used as the name for an existing Realtime Database instance in another project (learn more about [database sharding](https://firebase.google.com/docs/database/usage/sharding)). In these cases, your `projectId` is appended with a hyphen then five alphanumeric characters to create your default Realtime Database instance name. For example, if your `projectId` is `myproject123`, your default database instance name might be: `myproject123-a5c16`',
        deprecated: true,
        readOnly: true,
      }),
    ),
    storageBucket: Type.Optional(
      Type.String({
        description:
          'Output only. **DEPRECATED.** _Instead, find the default Cloud Storage for Firebase bucket using the [list endpoint](https://firebase.google.com/docs/reference/rest/storage/rest/v1beta/projects.buckets/list) within the Cloud Storage for Firebase REST API. Note that the default bucket for the Project might not yet be provisioned, so the return might not contain a default bucket._ The default Cloud Storage for Firebase storage bucket, in the format: PROJECT_ID.appspot.com',
        deprecated: true,
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'DefaultResources',
    description:
      '**DEPRECATED.** _Auto-provisioning of these resources is changing, so this object no longer reliably provides information about the resources within the Project. Instead, retrieve information about each resource directly from its resource-specific API._ The default auto-provisioned resources associated with the Project.',
    deprecated: true,
  },
)

export type DefaultResources = Static<typeof DefaultResourcesSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const FinalizeDefaultLocationRequestSchema = Type.Object(
  {
    locationId: Type.Optional(
      Type.String({
        description:
          "The ID of the Project's default GCP resource location. The location must be one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations).",
      }),
    ),
  },
  { ref: 'FinalizeDefaultLocationRequest', deprecated: true },
)

export type FinalizeDefaultLocationRequest = Static<typeof FinalizeDefaultLocationRequestSchema>

export const FirebaseAppInfoSchema = Type.Object(
  {
    apiKeyId: Type.Optional(
      Type.String({
        description:
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the App. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's configuration artifact ([`AndroidApp`](../../rest/v1beta1/projects.androidApps/getConfig) | [`IosApp`](../../rest/v1beta1/projects.iosApps/getConfig) | [`WebApp`](../../rest/v1beta1/projects.webApps/getConfig)). If `api_key_id` is not set in requests to create the App ([`AndroidApp`](../../rest/v1beta1/projects.androidApps/create) | [`IosApp`](../../rest/v1beta1/projects.iosApps/create) | [`WebApp`](../../rest/v1beta1/projects.webApps/create)), then Firebase automatically associates an `api_key_id` with the App. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned.",
      }),
    ),
    appId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `WebApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The user-assigned display name of the Firebase App.' }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the Firebase App, in the format: projects/PROJECT_ID /iosApps/APP_ID or projects/PROJECT_ID/androidApps/APP_ID or projects/ PROJECT_ID/webApps/APP_ID',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The platform-specific identifier of the App. *Note:* For most use cases, use `appId`, which is the canonical, globally unique identifier for referencing an App. This string is derived from a native identifier for each platform: `packageName` for an `AndroidApp`, `bundleId` for an `IosApp`, and `webId` for a `WebApp`. Its contents should be treated as opaque, as the native identifier format may change as platforms evolve. This string is only unique within a `FirebaseProject` and its associated Apps.',
        readOnly: true,
      }),
    ),
    platform: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLATFORM_UNSPECIFIED'),
          Type.Literal('IOS'),
          Type.Literal('ANDROID'),
          Type.Literal('WEB'),
        ],
        { description: 'The platform of the Firebase App.' },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('ACTIVE'), Type.Literal('DELETED')],
        { description: 'Output only. The lifecycle state of the App.', readOnly: true },
      ),
    ),
  },
  { ref: 'FirebaseAppInfo', description: 'A high-level summary of an App.' },
)

export type FirebaseAppInfo = Static<typeof FirebaseAppInfoSchema>

export const FirebaseProjectSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "A set of user-defined annotations for the FirebaseProject. Learn more about annotations in Google's [AIP-128 standard](https://google.aip.dev/128#annotations). These annotations are intended solely for developers and client-side tools. Firebase services will not mutate this annotations set.",
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The user-assigned display name of the Project.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The resource name of the Project, in the format: projects/PROJECT_IDENTIFIER PROJECT_IDENTIFIER: the Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`.",
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. A user-assigned unique identifier for the Project. This identifier may appear in URLs or names for some Firebase resources associated with the Project, but it should generally be treated as a convenience alias to reference the Project.',
        readOnly: true,
      }),
    ),
    projectNumber: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The globally unique, Google-assigned canonical identifier for the Project. Use this identifier when configuring integrations and/or making API calls to Firebase or third-party services.',
        readOnly: true,
      }),
    ),
    resources: Type.Optional(DefaultResourcesSchema),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('ACTIVE'), Type.Literal('DELETED')],
        { description: 'Output only. The lifecycle state of the Project.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'FirebaseProject',
    description:
      'A `FirebaseProject` is the top-level Firebase entity. It is the container for Firebase Apps, Firebase Hosting sites, storage systems (Firebase Realtime Database, Cloud Firestore, Cloud Storage buckets), and other Firebase and Google Cloud Platform (GCP) resources. You create a `FirebaseProject` by calling AddFirebase and specifying an *existing* [GCP `Project`](https://cloud.google.com/resource-manager/reference/rest/v1/projects). This adds Firebase resources to the existing GCP `Project`. Since a FirebaseProject is actually also a GCP `Project`, a `FirebaseProject` has the same underlying GCP identifiers (`projectNumber` and `projectId`). This allows for easy interop with Google APIs.',
  },
)

export type FirebaseProject = Static<typeof FirebaseProjectSchema>

export const IosAppSchema = Type.Object(
  {
    apiKeyId: Type.Optional(
      Type.String({
        description:
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `IosApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](../../rest/v1beta1/projects.iosApps/getConfig). If `api_key_id` is not set in requests to [`iosApps.Create`](../../rest/v1beta1/projects.iosApps/create), then Firebase automatically associates an `api_key_id` with the `IosApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `IosApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.",
      }),
    ),
    appId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `IosApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        readOnly: true,
      }),
    ),
    appStoreId: Type.Optional(
      Type.String({
        description:
          'The automatically generated Apple ID assigned to the iOS app by Apple in the iOS App Store.',
      }),
    ),
    bundleId: Type.Optional(
      Type.String({
        description:
          'Immutable. The canonical bundle ID of the iOS app as it would appear in the iOS AppStore.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The user-assigned display name for the `IosApp`.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The resource name of the IosApp, in the format: projects/PROJECT_IDENTIFIER /iosApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.iosApps#IosApp.FIELDS.app_id)).",
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `IosApp`.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('ACTIVE'), Type.Literal('DELETED')],
        { description: 'Output only. The lifecycle state of the App.', readOnly: true },
      ),
    ),
    teamId: Type.Optional(
      Type.String({
        description: 'The Apple Developer Team ID associated with the App in the App Store.',
      }),
    ),
  },
  { ref: 'IosApp', description: 'Details of a Firebase App for iOS.' },
)

export type IosApp = Static<typeof IosAppSchema>

export const IosAppConfigSchema = Type.Object(
  {
    configFileContents: Type.Optional(
      Type.String({ description: 'The content of the XML configuration file.' }),
    ),
    configFilename: Type.Optional(
      Type.String({
        description:
          'The filename that the configuration artifact for the `IosApp` is typically saved as. For example: `GoogleService-Info.plist`',
      }),
    ),
  },
  { ref: 'IosAppConfig', description: 'Configuration metadata of a single Firebase App for iOS.' },
)

export type IosAppConfig = Static<typeof IosAppConfigSchema>

export const ListAndroidAppsResponseSchema = Type.Object(
  {
    apps: Type.Optional(
      Type.Array(AndroidAppSchema, {
        description: 'List of each `AndroidApp` associated with the specified `FirebaseProject`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListAndroidApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
      }),
    ),
  },
  { ref: 'ListAndroidAppsResponse' },
)

export type ListAndroidAppsResponse = Static<typeof ListAndroidAppsResponseSchema>

export const LocationSchema = Type.Object(
  {
    features: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('LOCATION_FEATURE_UNSPECIFIED'),
          Type.Literal('FIRESTORE'),
          Type.Literal('DEFAULT_STORAGE'),
          Type.Literal('FUNCTIONS'),
        ]),
        { description: 'Products and services that are available in the GCP resource location.' },
      ),
    ),
    locationId: Type.Optional(
      Type.String({
        description:
          'The ID of the GCP resource location. It will be one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations#types).',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOCATION_TYPE_UNSPECIFIED'),
          Type.Literal('REGIONAL'),
          Type.Literal('MULTI_REGIONAL'),
        ],
        {
          description:
            'Indicates whether the GCP resource location is a [regional or multi-regional location](https://firebase.google.com/docs/projects/locations#types) for data replication.',
        },
      ),
    ),
  },
  {
    ref: 'Location',
    description:
      '**DEPRECATED.** _This Location is no longer used to determine Firebase resource locations. Instead, consult product documentation to determine valid locations for each resource used in your Project._ A GCP resource location that can be selected for a FirebaseProject.',
    deprecated: true,
  },
)

export type Location = Static<typeof LocationSchema>

export const ListAvailableLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'One page of results from a call to `ListAvailableLocations`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results and all available locations have been listed. This token can be used in a subsequent call to `ListAvailableLocations` to find more locations. Page tokens are short-lived and should not be persisted.',
      }),
    ),
  },
  { ref: 'ListAvailableLocationsResponse', deprecated: true },
)

export type ListAvailableLocationsResponse = Static<typeof ListAvailableLocationsResponseSchema>

export const ProjectInfoSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'The user-assigned display name of the GCP `Project`, for example: `My App`',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description:
          "The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). Not all Projects will have this field populated. If it is not populated, it means that the Project does not yet have a default GCP resource location. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
      }),
    ),
    project: Type.Optional(
      Type.String({
        description:
          'The resource name of the GCP `Project` to which Firebase resources can be added, in the format: projects/PROJECT_IDENTIFIER Refer to the `FirebaseProject` [`name`](../projects#FirebaseProject.FIELDS.name) field for details about PROJECT_IDENTIFIER values.',
      }),
    ),
  },
  { ref: 'ProjectInfo', description: 'A reference to a Google Cloud Platform (GCP) `Project`.' },
)

export type ProjectInfo = Static<typeof ProjectInfoSchema>

export const ListAvailableProjectsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent calls to `ListAvailableProjects` to find the next group of Projects. Page tokens are short-lived and should not be persisted.',
      }),
    ),
    projectInfo: Type.Optional(
      Type.Array(ProjectInfoSchema, {
        description: 'The list of GCP `Projects` which can have Firebase resources added to them.',
      }),
    ),
  },
  { ref: 'ListAvailableProjectsResponse' },
)

export type ListAvailableProjectsResponse = Static<typeof ListAvailableProjectsResponseSchema>

export const ListFirebaseProjectsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent calls to `ListFirebaseProjects` to find the next group of Projects. Page tokens are short-lived and should not be persisted.',
      }),
    ),
    results: Type.Optional(
      Type.Array(FirebaseProjectSchema, {
        description: 'One page of the list of Projects that are accessible to the caller.',
      }),
    ),
  },
  { ref: 'ListFirebaseProjectsResponse' },
)

export type ListFirebaseProjectsResponse = Static<typeof ListFirebaseProjectsResponseSchema>

export const ListIosAppsResponseSchema = Type.Object(
  {
    apps: Type.Optional(
      Type.Array(IosAppSchema, {
        description: 'List of each `IosApp` associated with the specified `FirebaseProject`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListIosApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
      }),
    ),
  },
  { ref: 'ListIosAppsResponse' },
)

export type ListIosAppsResponse = Static<typeof ListIosAppsResponseSchema>

export const ShaCertificateSchema = Type.Object(
  {
    certType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SHA_CERTIFICATE_TYPE_UNSPECIFIED'),
          Type.Literal('SHA_1'),
          Type.Literal('SHA_256'),
        ],
        { description: 'The type of SHA certificate encoded in the hash.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The resource name of the ShaCertificate for the AndroidApp, in the format: projects/PROJECT_IDENTIFIER/androidApps/APP_ID/sha/SHA_HASH * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.androidApps#AndroidApp.FIELDS.app_id)). * SHA_HASH: the certificate hash for the App (see [`shaHash`](../projects.androidApps.sha#ShaCertificate.FIELDS.sha_hash)).",
      }),
    ),
    shaHash: Type.Optional(
      Type.String({ description: 'The certificate hash for the `AndroidApp`.' }),
    ),
  },
  {
    ref: 'ShaCertificate',
    description: 'A SHA-1 or SHA-256 certificate associated with the AndroidApp.',
  },
)

export type ShaCertificate = Static<typeof ShaCertificateSchema>

export const ListShaCertificatesResponseSchema = Type.Object(
  {
    certificates: Type.Optional(
      Type.Array(ShaCertificateSchema, {
        description: 'The list of each `ShaCertificate` associated with the `AndroidApp`.',
      }),
    ),
  },
  { ref: 'ListShaCertificatesResponse' },
)

export type ListShaCertificatesResponse = Static<typeof ListShaCertificatesResponseSchema>

export const WebAppSchema = Type.Object(
  {
    apiKeyId: Type.Optional(
      Type.String({
        description:
          "The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `WebApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](../../rest/v1beta1/projects.webApps/getConfig). If `api_key_id` is not set in requests to [`webApps.Create`](../../rest/v1beta1/projects.webApps/create), then Firebase automatically associates an `api_key_id` with the `WebApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `WebApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.",
      }),
    ),
    appId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The globally unique, Firebase-assigned identifier for the `WebApp`. This identifier should be treated as an opaque token, as the data format is not specified.',
        readOnly: true,
      }),
    ),
    appUrls: Type.Optional(
      Type.Array(Type.String(), { description: 'The URLs where the `WebApp` is hosted.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The user-assigned display name for the `WebApp`.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          "This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.",
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp of when the App will be considered expired and cannot be undeleted. This value is only provided if the App is in the `DELETED` state.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The resource name of the WebApp, in the format: projects/PROJECT_IDENTIFIER /webApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](../projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](../projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](../projects.webApps#WebApp.FIELDS.app_id)).",
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `WebApp`.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('ACTIVE'), Type.Literal('DELETED')],
        { description: 'Output only. The lifecycle state of the App.', readOnly: true },
      ),
    ),
    webId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. A unique, Firebase-assigned identifier for the `WebApp`. This identifier is only used to populate the `namespace` value for the `WebApp`. For most use cases, use `appId` to identify or reference the App. The `webId` value is only unique within a `FirebaseProject` and its associated Apps.',
        deprecated: true,
        readOnly: true,
      }),
    ),
  },
  { ref: 'WebApp', description: 'Details of a Firebase App for the web.' },
)

export type WebApp = Static<typeof WebAppSchema>

export const ListWebAppsResponseSchema = Type.Object(
  {
    apps: Type.Optional(
      Type.Array(WebAppSchema, {
        description: 'List of each `WebApp` associated with the specified `FirebaseProject`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListWebApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
      }),
    ),
  },
  { ref: 'ListWebAppsResponse' },
)

export type ListWebAppsResponse = Static<typeof ListWebAppsResponseSchema>

export const MessageSetSchema = Type.Object(
  {},
  { ref: 'MessageSet', description: "This is proto2's version of MessageSet." },
)

export type MessageSet = Static<typeof MessageSetSchema>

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
            'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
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

export const OperationMetadataSchema = Type.Object(
  {},
  {
    ref: 'OperationMetadata',
    description:
      'Describes the progress of an LRO. It is included in the `metadata` field of the `Operation`.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const ProductMetadataSchema = Type.Object(
  {
    warningMessages: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of warnings related to the associated operation.',
      }),
    ),
  },
  { ref: 'ProductMetadata', description: 'Metadata about a long-running Product operation.' },
)

export type ProductMetadata = Static<typeof ProductMetadataSchema>

export const RemoveAnalyticsRequestSchema = Type.Object(
  {
    analyticsPropertyId: Type.Optional(
      Type.String({
        description:
          'Optional. The ID of the Google Analytics property associated with the specified `FirebaseProject`. - If not set, then the Google Analytics property that is currently associated with the specified `FirebaseProject` is removed. - If set, and the specified `FirebaseProject` is currently associated with a *different* Google Analytics property, then the response is a `412 Precondition Failed` error. ',
      }),
    ),
  },
  { ref: 'RemoveAnalyticsRequest' },
)

export type RemoveAnalyticsRequest = Static<typeof RemoveAnalyticsRequestSchema>

export const RemoveAndroidAppRequestSchema = Type.Object(
  {
    allowMissing: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, and the App is not found, the request will succeed but no action will be taken on the server.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Checksum provided in the AndroidApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
      }),
    ),
    immediate: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether to _immediately_ delete the AndroidApp. If set to true, the App is immediately deleted from the Project and cannot be restored to the Project. If not set, defaults to false, which means the App will be set to expire in 30 days. Within the 30 days, the App may be restored to the Project using UndeleteAndroidApp.',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the request is only validated. The App will _not_ be removed.',
      }),
    ),
  },
  { ref: 'RemoveAndroidAppRequest' },
)

export type RemoveAndroidAppRequest = Static<typeof RemoveAndroidAppRequestSchema>

export const RemoveIosAppRequestSchema = Type.Object(
  {
    allowMissing: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, and the App is not found, the request will succeed but no action will be taken on the server.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Checksum provided in the IosApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
      }),
    ),
    immediate: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether to _immediately_ delete the IosApp. If set to true, the App is immediately deleted from the Project and cannot be restored to the Project. If not set, defaults to false, which means the App will be set to expire in 30 days. Within the 30 days, the App may be restored to the Project using UndeleteIosApp',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the request is only validated. The App will _not_ be removed.',
      }),
    ),
  },
  { ref: 'RemoveIosAppRequest' },
)

export type RemoveIosAppRequest = Static<typeof RemoveIosAppRequestSchema>

export const RemoveWebAppRequestSchema = Type.Object(
  {
    allowMissing: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, and the App is not found, the request will succeed but no action will be taken on the server.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Checksum provided in the WebApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
      }),
    ),
    immediate: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether to _immediately_ delete the WebApp. If set to true, the App is immediately deleted from the Project and cannot be restored to the Project. If not set, defaults to false, which means the App will be set to expire in 30 days. Within the 30 days, the App may be restored to the Project using UndeleteWebApp',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the request is only validated. The App will _not_ be removed.',
      }),
    ),
  },
  { ref: 'RemoveWebAppRequest' },
)

export type RemoveWebAppRequest = Static<typeof RemoveWebAppRequestSchema>

export const SearchFirebaseAppsResponseSchema = Type.Object(
  {
    apps: Type.Optional(
      Type.Array(FirebaseAppInfoSchema, {
        description: 'One page of results from a call to `SearchFirebaseApps`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. This token can be used in a subsequent calls to `SearchFirebaseApps` to find the next group of Apps. Page tokens are short-lived and should not be persisted.',
      }),
    ),
  },
  { ref: 'SearchFirebaseAppsResponse' },
)

export type SearchFirebaseAppsResponse = Static<typeof SearchFirebaseAppsResponseSchema>

export const StatusProtoSchema = Type.Object(
  {
    canonicalCode: Type.Optional(
      Type.Integer({
        description:
          'The canonical error code (see codes.proto) that most closely corresponds to this status. This may be missing, and in the common case of the generic space, it definitely will be.',
      }),
    ),
    code: Type.Optional(
      Type.Integer({
        description:
          'Numeric code drawn from the space specified below. Often, this is the canonical error space, and code is drawn from google3/util/task/codes.proto',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'Detail message' })),
    messageSet: Type.Optional(MessageSetSchema),
    space: Type.Optional(
      Type.String({
        description:
          'The following are usually only present when code != 0 Space to which this status belongs',
      }),
    ),
  },
  { ref: 'StatusProto', description: 'Wire-format for a Status object' },
)

export type StatusProto = Static<typeof StatusProtoSchema>

export const UndeleteAndroidAppRequestSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description:
          'Checksum provided in the AndroidApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the request is only validated. The App will _not_ be undeleted.',
      }),
    ),
  },
  { ref: 'UndeleteAndroidAppRequest' },
)

export type UndeleteAndroidAppRequest = Static<typeof UndeleteAndroidAppRequestSchema>

export const UndeleteIosAppRequestSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description:
          'Checksum provided in the IosApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the request is only validated. The App will _not_ be undeleted.',
      }),
    ),
  },
  { ref: 'UndeleteIosAppRequest' },
)

export type UndeleteIosAppRequest = Static<typeof UndeleteIosAppRequestSchema>

export const UndeleteWebAppRequestSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description:
          'Checksum provided in the WebApp resource. If provided, this checksum ensures that the client has an up-to-date value before proceeding.',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the request is only validated. The App will _not_ be undeleted.',
      }),
    ),
  },
  { ref: 'UndeleteWebAppRequest' },
)

export type UndeleteWebAppRequest = Static<typeof UndeleteWebAppRequestSchema>

export const WebAppConfigSchema = Type.Object(
  {
    apiKey: Type.Optional(
      Type.String({
        description:
          'The [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key associated with the `WebApp`. Note that this value is _not_ the [`apiKeyId`](../projects.webApps#WebApp.FIELDS.api_key_id) (the UID) of the API key associated with the `WebApp`.',
      }),
    ),
    appId: Type.Optional(
      Type.String({
        description:
          'Immutable. The globally unique, Firebase-assigned identifier for the `WebApp`.',
      }),
    ),
    authDomain: Type.Optional(
      Type.String({
        description:
          'The domain Firebase Auth configures for OAuth redirects, in the format: PROJECT_ID.firebaseapp.com',
      }),
    ),
    databaseURL: Type.Optional(
      Type.String({
        description:
          '**DEPRECATED.** _Instead, find the default Firebase Realtime Database instance name using the [list endpoint](https://firebase.google.com/docs/reference/rest/database/database-management/rest/v1beta/projects.locations.instances/list) within the Firebase Realtime Database REST API. Note that the default instance for the Project might not yet be provisioned, so the return might not contain a default instance._ The default Firebase Realtime Database URL.',
        deprecated: true,
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description:
          "**DEPRECATED.** _Instead, use product-specific REST APIs to find the location of resources._ The ID of the Project's default GCP resource location. The location is one of the available [GCP resource locations](https://firebase.google.com/docs/projects/locations). This field is omitted if the default GCP resource location has not been finalized yet. To set a Project's default GCP resource location, call [`FinalizeDefaultLocation`](../projects.defaultLocation/finalize) after you add Firebase resources to the Project.",
        deprecated: true,
      }),
    ),
    measurementId: Type.Optional(
      Type.String({
        description:
          'The unique Google-assigned identifier of the Google Analytics web stream associated with the `WebApp`. Firebase SDKs use this ID to interact with Google Analytics APIs. This field is only present if the `WebApp` is linked to a web stream in a Google Analytics App + Web property. Learn more about this ID and Google Analytics web streams in the [Analytics documentation](https://support.google.com/analytics/answer/9304153). To generate a `measurementId` and link the `WebApp` with a Google Analytics web stream, call [`AddGoogleAnalytics`](../../v1beta1/projects/addGoogleAnalytics). For apps using the Firebase JavaScript SDK v7.20.0 and later, Firebase dynamically fetches the `measurementId` when your app initializes Analytics. Having this ID in your config object is optional, but it does serve as a fallback in the rare case that the dynamic fetch fails.',
      }),
    ),
    messagingSenderId: Type.Optional(
      Type.String({ description: 'The sender ID for use with Firebase Cloud Messaging.' }),
    ),
    projectId: Type.Optional(
      Type.String({
        description: 'Immutable. A user-assigned unique identifier for the `FirebaseProject`.',
      }),
    ),
    storageBucket: Type.Optional(
      Type.String({
        description:
          '**DEPRECATED.** _Instead, find the default Cloud Storage for Firebase bucket using the [list endpoint](https://firebase.google.com/docs/reference/rest/storage/rest/v1beta/projects.buckets/list) within the Cloud Storage for Firebase REST API. Note that the default bucket for the Project might not yet be provisioned, so the return might not contain a default bucket._ The default Cloud Storage for Firebase storage bucket name.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'WebAppConfig',
    description: 'Configuration metadata of a single Firebase App for the web.',
  },
)

export type WebAppConfig = Static<typeof WebAppConfigSchema>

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
