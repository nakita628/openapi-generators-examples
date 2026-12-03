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

export const GoogleFirebaseAppcheckV1AppAttestConfigSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. The relative resource name of the App Attest configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/appAttestConfig ```',
      }),
    ),
    tokenTtl: Type.Optional(
      Type.String({
        description:
          'Specifies the duration for which App Check tokens exchanged from App Attest artifacts will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1AppAttestConfig',
    description:
      "An app's App Attest configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangeAppAttestAttestation and ExchangeAppAttestAssertion, such as its ttl. Note that the Team ID registered with your app is used as part of the validation process. Please register it via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.iosApps/patch).",
  },
)

export type GoogleFirebaseAppcheckV1AppAttestConfig = Static<
  typeof GoogleFirebaseAppcheckV1AppAttestConfigSchema
>

export const GoogleFirebaseAppcheckV1AppCheckTokenSchema = Type.Object(
  {
    token: Type.Optional(
      Type.String({
        description:
          'The App Check token. App Check tokens are signed [JWTs](https://tools.ietf.org/html/rfc7519) containing claims that identify the attested app and Firebase project. This token is used to access Firebase services protected by App Check. These tokens can also be [verified by your own custom backends](https://firebase.google.com/docs/app-check/custom-resource-backend) using the Firebase Admin SDK.',
      }),
    ),
    ttl: Type.Optional(
      Type.String({
        description:
          'The duration from the time this token is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1AppCheckToken',
    description:
      'Encapsulates an *App Check token*, which are used to access Firebase services protected by App Check.',
  },
)

export type GoogleFirebaseAppcheckV1AppCheckToken = Static<
  typeof GoogleFirebaseAppcheckV1AppCheckTokenSchema
>

export const GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema = Type.Object(
  {
    configs: Type.Optional(
      Type.Array(GoogleFirebaseAppcheckV1AppAttestConfigSchema, {
        description: 'AppAttestConfigs retrieved.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponse',
    description: 'Response message for the BatchGetAppAttestConfigs method.',
  },
)

export type GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponse = Static<
  typeof GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1DeviceCheckConfigSchema = Type.Object(
  {
    keyId: Type.Optional(
      Type.String({
        description:
          'Required. The key identifier of a private key enabled with DeviceCheck, created in your Apple Developer account.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The relative resource name of the DeviceCheck configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/deviceCheckConfig ```',
      }),
    ),
    privateKey: Type.Optional(
      Type.String({
        description:
          'Required. Input only. The contents of the private key (`.p8`) file associated with the key specified by `key_id`. For security reasons, this field will never be populated in any response.',
      }),
    ),
    privateKeySet: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the `private_key` field was previously set. Since we will never return the `private_key` field, this field is the only way to find out whether it was previously set.',
        readOnly: true,
      }),
    ),
    tokenTtl: Type.Optional(
      Type.String({
        description:
          'Specifies the duration for which App Check tokens exchanged from DeviceCheck tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1DeviceCheckConfig',
    description:
      "An app's DeviceCheck configuration object. This configuration is used by ExchangeDeviceCheckToken to validate device tokens issued to apps by DeviceCheck. It also controls certain properties of the returned `AppCheckToken`, such as its ttl. Note that the Team ID registered with your app is used as part of the validation process. Please register it via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.iosApps/patch).",
  },
)

export type GoogleFirebaseAppcheckV1DeviceCheckConfig = Static<
  typeof GoogleFirebaseAppcheckV1DeviceCheckConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema = Type.Object(
  {
    configs: Type.Optional(
      Type.Array(GoogleFirebaseAppcheckV1DeviceCheckConfigSchema, {
        description: 'DeviceCheckConfigs retrieved.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponse',
    description: 'Response message for the BatchGetDeviceCheckConfigs method.',
  },
)

export type GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponse = Static<
  typeof GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. The relative resource name of the Play Integrity configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/playIntegrityConfig ```',
      }),
    ),
    tokenTtl: Type.Optional(
      Type.String({
        description:
          'Specifies the duration for which App Check tokens exchanged from Play Integrity tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1PlayIntegrityConfig',
    description:
      "An app's Play Integrity configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangePlayIntegrityToken, such as its ttl. Note that your registered SHA-256 certificate fingerprints are used to validate tokens issued by the Play Integrity API; please register them via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v1beta1/projects.androidApps.sha/create).",
  },
)

export type GoogleFirebaseAppcheckV1PlayIntegrityConfig = Static<
  typeof GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema = Type.Object(
  {
    configs: Type.Optional(
      Type.Array(GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema, {
        description: 'PlayIntegrityConfigs retrieved.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponse',
    description: 'Response message for the BatchGetPlayIntegrityConfigs method.',
  },
)

export type GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponse = Static<
  typeof GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. The relative resource name of the reCAPTCHA Enterprise configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/recaptchaEnterpriseConfig ```',
      }),
    ),
    siteKey: Type.Optional(
      Type.String({
        description:
          'The score-based site key [created in reCAPTCHA Enterprise](https://cloud.google.com/recaptcha-enterprise/docs/create-key#creating_a_site_key) used to [invoke reCAPTCHA and generate the reCAPTCHA tokens](https://cloud.google.com/recaptcha-enterprise/docs/instrument-web-pages) for your application. Important: This is *not* the `site_secret` (as it is in reCAPTCHA v3), but rather your score-based reCAPTCHA Enterprise site key.',
      }),
    ),
    tokenTtl: Type.Optional(
      Type.String({
        description:
          'Specifies the duration for which App Check tokens exchanged from reCAPTCHA Enterprise tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfig',
    description:
      "An app's reCAPTCHA Enterprise configuration object. This configuration is used by ExchangeRecaptchaEnterpriseToken to validate reCAPTCHA tokens issued to apps by reCAPTCHA Enterprise. It also controls certain properties of the returned `AppCheckToken`, such as its ttl.",
  },
)

export type GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfig = Static<
  typeof GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema = Type.Object(
  {
    configs: Type.Optional(
      Type.Array(GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema, {
        description: 'RecaptchaEnterpriseConfigs retrieved.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponse',
    description: 'Response message for the BatchGetRecaptchaEnterpriseConfigs method.',
  },
)

export type GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponse = Static<
  typeof GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. The relative resource name of the reCAPTCHA v3 configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/recaptchaV3Config ```',
      }),
    ),
    siteSecret: Type.Optional(
      Type.String({
        description:
          'Required. Input only. The site secret used to identify your service for reCAPTCHA v3 verification. For security reasons, this field will never be populated in any response.',
      }),
    ),
    siteSecretSet: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the `site_secret` field was previously set. Since we will never return the `site_secret` field, this field is the only way to find out whether it was previously set.',
        readOnly: true,
      }),
    ),
    tokenTtl: Type.Optional(
      Type.String({
        description:
          'Specifies the duration for which App Check tokens exchanged from reCAPTCHA tokens will be valid. If unset, a default value of 1 day is assumed. Must be between 30 minutes and 7 days, inclusive.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1RecaptchaV3Config',
    description:
      "An app's reCAPTCHA v3 configuration object. This configuration is used by ExchangeRecaptchaV3Token to validate reCAPTCHA tokens issued to apps by reCAPTCHA v3. It also controls certain properties of the returned `AppCheckToken`, such as its ttl.",
  },
)

export type GoogleFirebaseAppcheckV1RecaptchaV3Config = Static<
  typeof GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema = Type.Object(
  {
    configs: Type.Optional(
      Type.Array(GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema, {
        description: 'RecaptchaV3Configs retrieved.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponse',
    description: 'Response message for the BatchGetRecaptchaV3Configs method.',
  },
)

export type GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponse = Static<
  typeof GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1SafetyNetConfigSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. The relative resource name of the SafetyNet configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/safetyNetConfig ```',
      }),
    ),
    tokenTtl: Type.Optional(
      Type.String({
        description:
          'Specifies the duration for which App Check tokens exchanged from SafetyNet tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1SafetyNetConfig',
    description:
      "An app's SafetyNet configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangeSafetyNetToken, such as its ttl. Note that your registered SHA-256 certificate fingerprints are used to validate tokens issued by SafetyNet; please register them via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.androidApps.sha/create).",
  },
)

export type GoogleFirebaseAppcheckV1SafetyNetConfig = Static<
  typeof GoogleFirebaseAppcheckV1SafetyNetConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema = Type.Object(
  {
    configs: Type.Optional(
      Type.Array(GoogleFirebaseAppcheckV1SafetyNetConfigSchema, {
        description: 'SafetyNetConfigs retrieved.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponse',
    description: 'Response message for the BatchGetSafetyNetConfigs method.',
  },
)

export type GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponse = Static<
  typeof GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1ServiceSchema = Type.Object(
  {
    enforcementMode: Type.Optional(
      Type.Union([Type.Literal('OFF'), Type.Literal('UNENFORCED'), Type.Literal('ENFORCED')], {
        description: 'Required. The App Check enforcement mode for this service.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The relative resource name of the service configuration object, in the format: ``` projects/{project_number}/services/{service_id} ``` Note that the `service_id` element must be a supported service ID. Currently, the following service IDs are supported: * `firebasestorage.googleapis.com` (Cloud Storage for Firebase) * `firebasedatabase.googleapis.com` (Firebase Realtime Database) * `firestore.googleapis.com` (Cloud Firestore)',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1Service',
    description: 'The enforcement configuration for a Firebase service supported by App Check.',
  },
)

export type GoogleFirebaseAppcheckV1Service = Static<typeof GoogleFirebaseAppcheckV1ServiceSchema>

export const GoogleFirebaseAppcheckV1UpdateServiceRequestSchema = Type.Object(
  {
    service: Type.Optional(GoogleFirebaseAppcheckV1ServiceSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Required. A comma-separated list of names of fields in the Service to update. Example: `enforcement_mode`.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1UpdateServiceRequest',
    description:
      'Request message for the UpdateService method as well as an individual update message for the BatchUpdateServices method.',
  },
)

export type GoogleFirebaseAppcheckV1UpdateServiceRequest = Static<
  typeof GoogleFirebaseAppcheckV1UpdateServiceRequestSchema
>

export const GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(GoogleFirebaseAppcheckV1UpdateServiceRequestSchema, {
        description:
          'Required. The request messages specifying the Services to update. A maximum of 100 objects can be updated in a batch.',
      }),
    ),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Optional. A comma-separated list of names of fields in the Services to update. Example: `display_name`. If the `update_mask` field is set in both this request and any of the UpdateServiceRequest messages, they must match or the entire batch fails and no updates will be committed.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1BatchUpdateServicesRequest',
    description: 'Request message for the BatchUpdateServices method.',
  },
)

export type GoogleFirebaseAppcheckV1BatchUpdateServicesRequest = Static<
  typeof GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema
>

export const GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema = Type.Object(
  {
    services: Type.Optional(
      Type.Array(GoogleFirebaseAppcheckV1ServiceSchema, {
        description: 'Service objects after the updates have been applied.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1BatchUpdateServicesResponse',
    description: 'Response message for the BatchUpdateServices method.',
  },
)

export type GoogleFirebaseAppcheckV1BatchUpdateServicesResponse = Static<
  typeof GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema
>

export const GoogleFirebaseAppcheckV1DebugTokenSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Required. A human readable display name used to identify this debug token.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The relative resource name of the debug token, in the format: ``` projects/{project_number}/apps/{app_id}/debugTokens/{debug_token_id} ```',
      }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'Required. Input only. Immutable. The secret token itself. Must be provided during creation, and must be a UUID4, case insensitive. This field is immutable once set, and cannot be provided during an UpdateDebugToken request. You can, however, delete this debug token using DeleteDebugToken to revoke it. For security reasons, this field will never be populated in any response.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1DebugToken',
    description:
      'A *debug token* is a secret used during the development or integration testing of an app. It essentially allows the development or integration testing to bypass app attestation while still allowing App Check to enforce protection on supported production Firebase services.',
  },
)

export type GoogleFirebaseAppcheckV1DebugToken = Static<
  typeof GoogleFirebaseAppcheckV1DebugTokenSchema
>

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema = Type.Object(
  {
    artifact: Type.Optional(
      Type.String({
        description:
          'Required. The artifact returned by a previous call to ExchangeAppAttestAttestation.',
      }),
    ),
    assertion: Type.Optional(
      Type.String({
        description:
          'Required. The CBOR-encoded assertion returned by the client-side App Attest API.',
      }),
    ),
    challenge: Type.Optional(
      Type.String({
        description:
          'Required. A one-time challenge returned by an immediately prior call to GenerateAppAttestChallenge.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequest',
    description: 'Request message for the ExchangeAppAttestAssertion method.',
  },
)

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequest = Static<
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema = Type.Object(
  {
    attestationStatement: Type.Optional(
      Type.String({
        description:
          'Required. The App Attest statement returned by the client-side App Attest API. This is a base64url encoded CBOR object in the JSON response.',
      }),
    ),
    challenge: Type.Optional(
      Type.String({
        description:
          'Required. A one-time challenge returned by an immediately prior call to GenerateAppAttestChallenge.',
      }),
    ),
    keyId: Type.Optional(
      Type.String({
        description: 'Required. The key ID generated by App Attest for the client app.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequest',
    description: 'Request message for the ExchangeAppAttestAttestation method.',
  },
)

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequest = Static<
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema = Type.Object(
  {
    appCheckToken: Type.Optional(GoogleFirebaseAppcheckV1AppCheckTokenSchema),
    artifact: Type.Optional(
      Type.String({
        description: 'An artifact that can be used in future calls to ExchangeAppAttestAssertion.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponse',
    description: 'Response message for the ExchangeAppAttestAttestation method.',
  },
)

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponse = Static<
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema
>

export const GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema = Type.Object(
  {
    customToken: Type.Optional(
      Type.String({
        description:
          "Required. A custom token signed using your project's Admin SDK service account credentials.",
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1ExchangeCustomTokenRequest',
    description: 'Request message for the ExchangeCustomToken method.',
  },
)

export type GoogleFirebaseAppcheckV1ExchangeCustomTokenRequest = Static<
  typeof GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema = Type.Object(
  {
    debugToken: Type.Optional(
      Type.String({
        description:
          'Required. A debug token secret. This string must match a debug token secret previously created using CreateDebugToken.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1ExchangeDebugTokenRequest',
    description: 'Request message for the ExchangeDebugToken method.',
  },
)

export type GoogleFirebaseAppcheckV1ExchangeDebugTokenRequest = Static<
  typeof GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema = Type.Object(
  {
    deviceToken: Type.Optional(
      Type.String({
        description:
          "Required. The `device_token` as returned by Apple's client-side [DeviceCheck API](https://developer.apple.com/documentation/devicecheck/dcdevice). This is the base64 encoded `Data` (Swift) or `NSData` (ObjC) object.",
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequest',
    description: 'Request message for the ExchangeDeviceCheckToken method.',
  },
)

export type GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequest = Static<
  typeof GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema = Type.Object(
  {
    playIntegrityToken: Type.Optional(
      Type.String({
        description:
          'Required. The [integrity verdict response token from Play Integrity](https://developer.android.com/google/play/integrity/verdict#decrypt-verify) issued to your app.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequest',
    description: 'Request message for the ExchangePlayIntegrityToken method.',
  },
)

export type GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequest = Static<
  typeof GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema = Type.Object(
  {
    recaptchaEnterpriseToken: Type.Optional(
      Type.String({
        description:
          'Required. The reCAPTCHA token as returned by the [reCAPTCHA Enterprise JavaScript API](https://cloud.google.com/recaptcha-enterprise/docs/instrument-web-pages).',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequest',
    description: 'Request message for the ExchangeRecaptchaEnterpriseToken method.',
  },
)

export type GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequest = Static<
  typeof GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema = Type.Object(
  {
    recaptchaV3Token: Type.Optional(
      Type.String({
        description:
          'Required. The reCAPTCHA token as returned by the [reCAPTCHA v3 JavaScript API](https://developers.google.com/recaptcha/docs/v3).',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequest',
    description: 'Request message for the ExchangeRecaptchaV3Token method.',
  },
)

export type GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequest = Static<
  typeof GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema = Type.Object(
  {
    safetyNetToken: Type.Optional(
      Type.String({
        description:
          'Required. The [SafetyNet attestation response](https://developer.android.com/training/safetynet/attestation#request-attestation-step) issued to your app.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequest',
    description: 'Request message for the ExchangeSafetyNetToken method.',
  },
)

export type GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequest = Static<
  typeof GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequest',
    description: 'Request message for the GenerateAppAttestChallenge method.',
  },
)

export type GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequest = Static<
  typeof GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema
>

export const GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema = Type.Object(
  {
    challenge: Type.Optional(
      Type.String({
        description: 'A one-time use challenge for the client to pass to the App Attest API.',
      }),
    ),
    ttl: Type.Optional(
      Type.String({
        description:
          'The duration from the time this challenge is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponse',
    description: 'Response message for the GenerateAppAttestChallenge method.',
  },
)

export type GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponse = Static<
  typeof GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema
>

export const GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequest',
    description: 'Request message for the GeneratePlayIntegrityChallenge method.',
  },
)

export type GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequest = Static<
  typeof GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema
>

export const GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema = Type.Object(
  {
    challenge: Type.Optional(
      Type.String({
        description:
          'A one-time use [challenge](https://developer.android.com/google/play/integrity/verdict#protect-against-replay-attacks) for the client to pass to the Play Integrity API.',
      }),
    ),
    ttl: Type.Optional(
      Type.String({
        description:
          'The duration from the time this challenge is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponse',
    description: 'Response message for the GeneratePlayIntegrityChallenge method.',
  },
)

export type GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponse = Static<
  typeof GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema
>

export const GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema = Type.Object(
  {
    debugTokens: Type.Optional(
      Type.Array(GoogleFirebaseAppcheckV1DebugTokenSchema, {
        description: 'The DebugTokens retrieved.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty or omitted, then this response is the last page of results. This token can be used in a subsequent call to ListDebugTokens to find the next group of DebugTokens. Page tokens are short-lived and should not be persisted.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1ListDebugTokensResponse',
    description: 'Response message for the ListDebugTokens method.',
  },
)

export type GoogleFirebaseAppcheckV1ListDebugTokensResponse = Static<
  typeof GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema
>

export const GoogleFirebaseAppcheckV1ListServicesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty or omitted, then this response is the last page of results. This token can be used in a subsequent call to ListServices to find the next group of Services. Page tokens are short-lived and should not be persisted.',
      }),
    ),
    services: Type.Optional(
      Type.Array(GoogleFirebaseAppcheckV1ServiceSchema, { description: 'The Services retrieved.' }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1ListServicesResponse',
    description: 'Response message for the ListServices method.',
  },
)

export type GoogleFirebaseAppcheckV1ListServicesResponse = Static<
  typeof GoogleFirebaseAppcheckV1ListServicesResponseSchema
>

export const GoogleFirebaseAppcheckV1PublicJwkSchema = Type.Object(
  {
    alg: Type.Optional(
      Type.String({
        description:
          'See [section 4.4 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.4).',
      }),
    ),
    e: Type.Optional(
      Type.String({
        description:
          'See [section 6.3.1.2 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1.2).',
      }),
    ),
    kid: Type.Optional(
      Type.String({
        description:
          'See [section 4.5 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.5).',
      }),
    ),
    kty: Type.Optional(
      Type.String({
        description:
          'See [section 4.1 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.1).',
      }),
    ),
    n: Type.Optional(
      Type.String({
        description:
          'See [section 6.3.1.1 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1.1).',
      }),
    ),
    use: Type.Optional(
      Type.String({
        description:
          'See [section 4.2 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.2).',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1PublicJwk',
    description:
      'A JWK as specified by [section 4 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4) and [section 6.3.1 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1).',
  },
)

export type GoogleFirebaseAppcheckV1PublicJwk = Static<
  typeof GoogleFirebaseAppcheckV1PublicJwkSchema
>

export const GoogleFirebaseAppcheckV1PublicJwkSetSchema = Type.Object(
  {
    keys: Type.Optional(
      Type.Array(GoogleFirebaseAppcheckV1PublicJwkSchema, {
        description:
          'The set of public keys. See [section 5.1 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-5).',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppcheckV1PublicJwkSet',
    description:
      'The currently active set of public keys that can be used to verify App Check tokens. This object is a JWK set as specified by [section 5 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-5). For security, the response **must not** be cached for longer than six hours.',
  },
)

export type GoogleFirebaseAppcheckV1PublicJwkSet = Static<
  typeof GoogleFirebaseAppcheckV1PublicJwkSetSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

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
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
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
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
