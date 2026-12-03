import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleFirebaseAppcheckV1AppAttestConfigSchema = type({
  'name?': type('string').describe(
    'Required. The relative resource name of the App Attest configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/appAttestConfig ```',
  ),
  'tokenTtl?': type('string').describe(
    'Specifies the duration for which App Check tokens exchanged from App Attest artifacts will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
  ),
}).describe(
  "An app's App Attest configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangeAppAttestAttestation and ExchangeAppAttestAssertion, such as its ttl. Note that the Team ID registered with your app is used as part of the validation process. Please register it via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.iosApps/patch).",
)

export type GoogleFirebaseAppcheckV1AppAttestConfig =
  typeof GoogleFirebaseAppcheckV1AppAttestConfigSchema.infer

export const GoogleFirebaseAppcheckV1AppCheckTokenSchema = type({
  'token?': type('string').describe(
    'The App Check token. App Check tokens are signed [JWTs](https://tools.ietf.org/html/rfc7519) containing claims that identify the attested app and Firebase project. This token is used to access Firebase services protected by App Check. These tokens can also be [verified by your own custom backends](https://firebase.google.com/docs/app-check/custom-resource-backend) using the Firebase Admin SDK.',
  ),
  'ttl?': type('string').describe(
    'The duration from the time this token is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
  ),
}).describe(
  'Encapsulates an *App Check token*, which are used to access Firebase services protected by App Check.',
)

export type GoogleFirebaseAppcheckV1AppCheckToken =
  typeof GoogleFirebaseAppcheckV1AppCheckTokenSchema.infer

export const GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema = type({
  'configs?': type(GoogleFirebaseAppcheckV1AppAttestConfigSchema)
    .array()
    .describe('AppAttestConfigs retrieved.'),
}).describe('Response message for the BatchGetAppAttestConfigs method.')

export type GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponse =
  typeof GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema.infer

export const GoogleFirebaseAppcheckV1DeviceCheckConfigSchema = type({
  'keyId?': type('string').describe(
    'Required. The key identifier of a private key enabled with DeviceCheck, created in your Apple Developer account.',
  ),
  'name?': type('string').describe(
    'Required. The relative resource name of the DeviceCheck configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/deviceCheckConfig ```',
  ),
  'privateKey?': type('string').describe(
    'Required. Input only. The contents of the private key (`.p8`) file associated with the key specified by `key_id`. For security reasons, this field will never be populated in any response.',
  ),
  'privateKeySet?': type('boolean').describe(
    'Output only. Whether the `private_key` field was previously set. Since we will never return the `private_key` field, this field is the only way to find out whether it was previously set.',
  ),
  'tokenTtl?': type('string').describe(
    'Specifies the duration for which App Check tokens exchanged from DeviceCheck tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
  ),
}).describe(
  "An app's DeviceCheck configuration object. This configuration is used by ExchangeDeviceCheckToken to validate device tokens issued to apps by DeviceCheck. It also controls certain properties of the returned `AppCheckToken`, such as its ttl. Note that the Team ID registered with your app is used as part of the validation process. Please register it via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.iosApps/patch).",
)

export type GoogleFirebaseAppcheckV1DeviceCheckConfig =
  typeof GoogleFirebaseAppcheckV1DeviceCheckConfigSchema.infer

export const GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema = type({
  'configs?': type(GoogleFirebaseAppcheckV1DeviceCheckConfigSchema)
    .array()
    .describe('DeviceCheckConfigs retrieved.'),
}).describe('Response message for the BatchGetDeviceCheckConfigs method.')

export type GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponse =
  typeof GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema.infer

export const GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema = type({
  'name?': type('string').describe(
    'Required. The relative resource name of the Play Integrity configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/playIntegrityConfig ```',
  ),
  'tokenTtl?': type('string').describe(
    'Specifies the duration for which App Check tokens exchanged from Play Integrity tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
  ),
}).describe(
  "An app's Play Integrity configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangePlayIntegrityToken, such as its ttl. Note that your registered SHA-256 certificate fingerprints are used to validate tokens issued by the Play Integrity API; please register them via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v1beta1/projects.androidApps.sha/create).",
)

export type GoogleFirebaseAppcheckV1PlayIntegrityConfig =
  typeof GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema.infer

export const GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema = type({
  'configs?': type(GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema)
    .array()
    .describe('PlayIntegrityConfigs retrieved.'),
}).describe('Response message for the BatchGetPlayIntegrityConfigs method.')

export type GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponse =
  typeof GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema.infer

export const GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema = type({
  'name?': type('string').describe(
    'Required. The relative resource name of the reCAPTCHA Enterprise configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/recaptchaEnterpriseConfig ```',
  ),
  'siteKey?': type('string').describe(
    'The score-based site key [created in reCAPTCHA Enterprise](https://cloud.google.com/recaptcha-enterprise/docs/create-key#creating_a_site_key) used to [invoke reCAPTCHA and generate the reCAPTCHA tokens](https://cloud.google.com/recaptcha-enterprise/docs/instrument-web-pages) for your application. Important: This is *not* the `site_secret` (as it is in reCAPTCHA v3), but rather your score-based reCAPTCHA Enterprise site key.',
  ),
  'tokenTtl?': type('string').describe(
    'Specifies the duration for which App Check tokens exchanged from reCAPTCHA Enterprise tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
  ),
}).describe(
  "An app's reCAPTCHA Enterprise configuration object. This configuration is used by ExchangeRecaptchaEnterpriseToken to validate reCAPTCHA tokens issued to apps by reCAPTCHA Enterprise. It also controls certain properties of the returned `AppCheckToken`, such as its ttl.",
)

export type GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfig =
  typeof GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema.infer

export const GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema = type({
  'configs?': type(GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema)
    .array()
    .describe('RecaptchaEnterpriseConfigs retrieved.'),
}).describe('Response message for the BatchGetRecaptchaEnterpriseConfigs method.')

export type GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponse =
  typeof GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema.infer

export const GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema = type({
  'name?': type('string').describe(
    'Required. The relative resource name of the reCAPTCHA v3 configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/recaptchaV3Config ```',
  ),
  'siteSecret?': type('string').describe(
    'Required. Input only. The site secret used to identify your service for reCAPTCHA v3 verification. For security reasons, this field will never be populated in any response.',
  ),
  'siteSecretSet?': type('boolean').describe(
    'Output only. Whether the `site_secret` field was previously set. Since we will never return the `site_secret` field, this field is the only way to find out whether it was previously set.',
  ),
  'tokenTtl?': type('string').describe(
    'Specifies the duration for which App Check tokens exchanged from reCAPTCHA tokens will be valid. If unset, a default value of 1 day is assumed. Must be between 30 minutes and 7 days, inclusive.',
  ),
}).describe(
  "An app's reCAPTCHA v3 configuration object. This configuration is used by ExchangeRecaptchaV3Token to validate reCAPTCHA tokens issued to apps by reCAPTCHA v3. It also controls certain properties of the returned `AppCheckToken`, such as its ttl.",
)

export type GoogleFirebaseAppcheckV1RecaptchaV3Config =
  typeof GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema.infer

export const GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema = type({
  'configs?': type(GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema)
    .array()
    .describe('RecaptchaV3Configs retrieved.'),
}).describe('Response message for the BatchGetRecaptchaV3Configs method.')

export type GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponse =
  typeof GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema.infer

export const GoogleFirebaseAppcheckV1SafetyNetConfigSchema = type({
  'name?': type('string').describe(
    'Required. The relative resource name of the SafetyNet configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/safetyNetConfig ```',
  ),
  'tokenTtl?': type('string').describe(
    'Specifies the duration for which App Check tokens exchanged from SafetyNet tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
  ),
}).describe(
  "An app's SafetyNet configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangeSafetyNetToken, such as its ttl. Note that your registered SHA-256 certificate fingerprints are used to validate tokens issued by SafetyNet; please register them via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.androidApps.sha/create).",
)

export type GoogleFirebaseAppcheckV1SafetyNetConfig =
  typeof GoogleFirebaseAppcheckV1SafetyNetConfigSchema.infer

export const GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema = type({
  'configs?': type(GoogleFirebaseAppcheckV1SafetyNetConfigSchema)
    .array()
    .describe('SafetyNetConfigs retrieved.'),
}).describe('Response message for the BatchGetSafetyNetConfigs method.')

export type GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponse =
  typeof GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema.infer

export const GoogleFirebaseAppcheckV1ServiceSchema = type({
  'enforcementMode?': type("'OFF' | 'UNENFORCED' | 'ENFORCED'").describe(
    'Required. The App Check enforcement mode for this service.',
  ),
  'name?': type('string').describe(
    'Required. The relative resource name of the service configuration object, in the format: ``` projects/{project_number}/services/{service_id} ``` Note that the `service_id` element must be a supported service ID. Currently, the following service IDs are supported: * `firebasestorage.googleapis.com` (Cloud Storage for Firebase) * `firebasedatabase.googleapis.com` (Firebase Realtime Database) * `firestore.googleapis.com` (Cloud Firestore)',
  ),
}).describe('The enforcement configuration for a Firebase service supported by App Check.')

export type GoogleFirebaseAppcheckV1Service = typeof GoogleFirebaseAppcheckV1ServiceSchema.infer

export const GoogleFirebaseAppcheckV1UpdateServiceRequestSchema = type({
  'service?': GoogleFirebaseAppcheckV1ServiceSchema.describe(
    "Required. The Service to update. The Service's `name` field is used to identify the Service to be updated, in the format: ``` projects/{project_number}/services/{service_id} ``` Note that the `service_id` element must be a supported service ID. Currently, the following service IDs are supported: * `firebasestorage.googleapis.com` (Cloud Storage for Firebase) * `firebasedatabase.googleapis.com` (Firebase Realtime Database) * `firestore.googleapis.com` (Cloud Firestore)",
  ),
  'updateMask?': type('string').describe(
    'Required. A comma-separated list of names of fields in the Service to update. Example: `enforcement_mode`.',
  ),
}).describe(
  'Request message for the UpdateService method as well as an individual update message for the BatchUpdateServices method.',
)

export type GoogleFirebaseAppcheckV1UpdateServiceRequest =
  typeof GoogleFirebaseAppcheckV1UpdateServiceRequestSchema.infer

export const GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema = type({
  'requests?': type(GoogleFirebaseAppcheckV1UpdateServiceRequestSchema)
    .array()
    .describe(
      'Required. The request messages specifying the Services to update. A maximum of 100 objects can be updated in a batch.',
    ),
  'updateMask?': type('string').describe(
    'Optional. A comma-separated list of names of fields in the Services to update. Example: `display_name`. If the `update_mask` field is set in both this request and any of the UpdateServiceRequest messages, they must match or the entire batch fails and no updates will be committed.',
  ),
}).describe('Request message for the BatchUpdateServices method.')

export type GoogleFirebaseAppcheckV1BatchUpdateServicesRequest =
  typeof GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema.infer

export const GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema = type({
  'services?': type(GoogleFirebaseAppcheckV1ServiceSchema)
    .array()
    .describe('Service objects after the updates have been applied.'),
}).describe('Response message for the BatchUpdateServices method.')

export type GoogleFirebaseAppcheckV1BatchUpdateServicesResponse =
  typeof GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema.infer

export const GoogleFirebaseAppcheckV1DebugTokenSchema = type({
  'displayName?': type('string').describe(
    'Required. A human readable display name used to identify this debug token.',
  ),
  'name?': type('string').describe(
    'Required. The relative resource name of the debug token, in the format: ``` projects/{project_number}/apps/{app_id}/debugTokens/{debug_token_id} ```',
  ),
  'token?': type('string').describe(
    'Required. Input only. Immutable. The secret token itself. Must be provided during creation, and must be a UUID4, case insensitive. This field is immutable once set, and cannot be provided during an UpdateDebugToken request. You can, however, delete this debug token using DeleteDebugToken to revoke it. For security reasons, this field will never be populated in any response.',
  ),
}).describe(
  'A *debug token* is a secret used during the development or integration testing of an app. It essentially allows the development or integration testing to bypass app attestation while still allowing App Check to enforce protection on supported production Firebase services.',
)

export type GoogleFirebaseAppcheckV1DebugToken =
  typeof GoogleFirebaseAppcheckV1DebugTokenSchema.infer

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema = type({
  'artifact?': type('string').describe(
    'Required. The artifact returned by a previous call to ExchangeAppAttestAttestation.',
  ),
  'assertion?': type('string').describe(
    'Required. The CBOR-encoded assertion returned by the client-side App Attest API.',
  ),
  'challenge?': type('string').describe(
    'Required. A one-time challenge returned by an immediately prior call to GenerateAppAttestChallenge.',
  ),
}).describe('Request message for the ExchangeAppAttestAssertion method.')

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequest =
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema.infer

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema = type({
  'attestationStatement?': type('string').describe(
    'Required. The App Attest statement returned by the client-side App Attest API. This is a base64url encoded CBOR object in the JSON response.',
  ),
  'challenge?': type('string').describe(
    'Required. A one-time challenge returned by an immediately prior call to GenerateAppAttestChallenge.',
  ),
  'keyId?': type('string').describe(
    'Required. The key ID generated by App Attest for the client app.',
  ),
}).describe('Request message for the ExchangeAppAttestAttestation method.')

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequest =
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema.infer

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema = type({
  'appCheckToken?': GoogleFirebaseAppcheckV1AppCheckTokenSchema.describe(
    'Encapsulates an App Check token.',
  ),
  'artifact?': type('string').describe(
    'An artifact that can be used in future calls to ExchangeAppAttestAssertion.',
  ),
}).describe('Response message for the ExchangeAppAttestAttestation method.')

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponse =
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema.infer

export const GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema = type({
  'customToken?': type('string').describe(
    "Required. A custom token signed using your project's Admin SDK service account credentials.",
  ),
}).describe('Request message for the ExchangeCustomToken method.')

export type GoogleFirebaseAppcheckV1ExchangeCustomTokenRequest =
  typeof GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema.infer

export const GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema = type({
  'debugToken?': type('string').describe(
    'Required. A debug token secret. This string must match a debug token secret previously created using CreateDebugToken.',
  ),
}).describe('Request message for the ExchangeDebugToken method.')

export type GoogleFirebaseAppcheckV1ExchangeDebugTokenRequest =
  typeof GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema.infer

export const GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema = type({
  'deviceToken?': type('string').describe(
    "Required. The `device_token` as returned by Apple's client-side [DeviceCheck API](https://developer.apple.com/documentation/devicecheck/dcdevice). This is the base64 encoded `Data` (Swift) or `NSData` (ObjC) object.",
  ),
}).describe('Request message for the ExchangeDeviceCheckToken method.')

export type GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequest =
  typeof GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema.infer

export const GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema = type({
  'playIntegrityToken?': type('string').describe(
    'Required. The [integrity verdict response token from Play Integrity](https://developer.android.com/google/play/integrity/verdict#decrypt-verify) issued to your app.',
  ),
}).describe('Request message for the ExchangePlayIntegrityToken method.')

export type GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequest =
  typeof GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema.infer

export const GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema = type({
  'recaptchaEnterpriseToken?': type('string').describe(
    'Required. The reCAPTCHA token as returned by the [reCAPTCHA Enterprise JavaScript API](https://cloud.google.com/recaptcha-enterprise/docs/instrument-web-pages).',
  ),
}).describe('Request message for the ExchangeRecaptchaEnterpriseToken method.')

export type GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequest =
  typeof GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema.infer

export const GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema = type({
  'recaptchaV3Token?': type('string').describe(
    'Required. The reCAPTCHA token as returned by the [reCAPTCHA v3 JavaScript API](https://developers.google.com/recaptcha/docs/v3).',
  ),
}).describe('Request message for the ExchangeRecaptchaV3Token method.')

export type GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequest =
  typeof GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema.infer

export const GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema = type({
  'safetyNetToken?': type('string').describe(
    'Required. The [SafetyNet attestation response](https://developer.android.com/training/safetynet/attestation#request-attestation-step) issued to your app.',
  ),
}).describe('Request message for the ExchangeSafetyNetToken method.')

export type GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequest =
  typeof GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema.infer

export const GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema = type({}).describe(
  'Request message for the GenerateAppAttestChallenge method.',
)

export type GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequest =
  typeof GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema.infer

export const GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema = type({
  'challenge?': type('string').describe(
    'A one-time use challenge for the client to pass to the App Attest API.',
  ),
  'ttl?': type('string').describe(
    'The duration from the time this challenge is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
  ),
}).describe('Response message for the GenerateAppAttestChallenge method.')

export type GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponse =
  typeof GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema.infer

export const GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema = type(
  {},
).describe('Request message for the GeneratePlayIntegrityChallenge method.')

export type GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequest =
  typeof GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema.infer

export const GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema = type({
  'challenge?': type('string').describe(
    'A one-time use [challenge](https://developer.android.com/google/play/integrity/verdict#protect-against-replay-attacks) for the client to pass to the Play Integrity API.',
  ),
  'ttl?': type('string').describe(
    'The duration from the time this challenge is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
  ),
}).describe('Response message for the GeneratePlayIntegrityChallenge method.')

export type GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponse =
  typeof GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema.infer

export const GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema = type({
  'debugTokens?': type(GoogleFirebaseAppcheckV1DebugTokenSchema)
    .array()
    .describe('The DebugTokens retrieved.'),
  'nextPageToken?': type('string').describe(
    'If the result list is too large to fit in a single response, then a token is returned. If the string is empty or omitted, then this response is the last page of results. This token can be used in a subsequent call to ListDebugTokens to find the next group of DebugTokens. Page tokens are short-lived and should not be persisted.',
  ),
}).describe('Response message for the ListDebugTokens method.')

export type GoogleFirebaseAppcheckV1ListDebugTokensResponse =
  typeof GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema.infer

export const GoogleFirebaseAppcheckV1ListServicesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'If the result list is too large to fit in a single response, then a token is returned. If the string is empty or omitted, then this response is the last page of results. This token can be used in a subsequent call to ListServices to find the next group of Services. Page tokens are short-lived and should not be persisted.',
  ),
  'services?': type(GoogleFirebaseAppcheckV1ServiceSchema)
    .array()
    .describe('The Services retrieved.'),
}).describe('Response message for the ListServices method.')

export type GoogleFirebaseAppcheckV1ListServicesResponse =
  typeof GoogleFirebaseAppcheckV1ListServicesResponseSchema.infer

export const GoogleFirebaseAppcheckV1PublicJwkSchema = type({
  'alg?': type('string').describe(
    'See [section 4.4 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.4).',
  ),
  'e?': type('string').describe(
    'See [section 6.3.1.2 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1.2).',
  ),
  'kid?': type('string').describe(
    'See [section 4.5 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.5).',
  ),
  'kty?': type('string').describe(
    'See [section 4.1 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.1).',
  ),
  'n?': type('string').describe(
    'See [section 6.3.1.1 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1.1).',
  ),
  'use?': type('string').describe(
    'See [section 4.2 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.2).',
  ),
}).describe(
  'A JWK as specified by [section 4 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4) and [section 6.3.1 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1).',
)

export type GoogleFirebaseAppcheckV1PublicJwk = typeof GoogleFirebaseAppcheckV1PublicJwkSchema.infer

export const GoogleFirebaseAppcheckV1PublicJwkSetSchema = type({
  'keys?': type(GoogleFirebaseAppcheckV1PublicJwkSchema)
    .array()
    .describe(
      'The set of public keys. See [section 5.1 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-5).',
    ),
}).describe(
  'The currently active set of public keys that can be used to verify App Check tokens. This object is a JWK set as specified by [section 5 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-5). For security, the response **must not** be cached for longer than six hours.',
)

export type GoogleFirebaseAppcheckV1PublicJwkSet =
  typeof GoogleFirebaseAppcheckV1PublicJwkSetSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const postV1AppExchangeAppAttestAssertionHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema['~standard'],
  },
  response: { '~standard': GoogleFirebaseAppcheckV1AppCheckTokenSchema['~standard'] },
})

export const postV1AppExchangeAppAttestAttestationHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema['~standard'],
  },
})

export const postV1AppExchangeCustomTokenHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema['~standard'] },
  response: { '~standard': GoogleFirebaseAppcheckV1AppCheckTokenSchema['~standard'] },
})

export const postV1AppExchangeDebugTokenHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema['~standard'] },
  response: { '~standard': GoogleFirebaseAppcheckV1AppCheckTokenSchema['~standard'] },
})

export const postV1AppExchangeDeviceCheckTokenHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema['~standard'] },
  response: { '~standard': GoogleFirebaseAppcheckV1AppCheckTokenSchema['~standard'] },
})

export const postV1AppExchangePlayIntegrityTokenHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema['~standard'],
  },
  response: { '~standard': GoogleFirebaseAppcheckV1AppCheckTokenSchema['~standard'] },
})

export const postV1AppExchangeRecaptchaEnterpriseTokenHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema['~standard'],
  },
  response: { '~standard': GoogleFirebaseAppcheckV1AppCheckTokenSchema['~standard'] },
})

export const postV1AppExchangeRecaptchaV3TokenHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema['~standard'] },
  response: { '~standard': GoogleFirebaseAppcheckV1AppCheckTokenSchema['~standard'] },
})

export const postV1AppExchangeSafetyNetTokenHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema['~standard'] },
  response: { '~standard': GoogleFirebaseAppcheckV1AppCheckTokenSchema['~standard'] },
})

export const postV1AppGenerateAppAttestChallengeHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema['~standard'],
  },
})

export const postV1AppGeneratePlayIntegrityChallengeHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema['~standard'],
  },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleFirebaseAppcheckV1ServiceSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppcheckV1ServiceSchema['~standard'] },
  response: { '~standard': GoogleFirebaseAppcheckV1ServiceSchema['~standard'] },
})

export const getV1ParentAppsAppAttestConfigBatchGetHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'names?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema['~standard'],
  },
})

export const getV1ParentAppsDeviceCheckConfigBatchGetHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'names?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema['~standard'],
  },
})

export const getV1ParentAppsPlayIntegrityConfigBatchGetHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'names?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema['~standard'],
  },
})

export const getV1ParentAppsRecaptchaEnterpriseConfigBatchGetHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'names?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard':
      GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema['~standard'],
  },
})

export const getV1ParentAppsRecaptchaV3ConfigBatchGetHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'names?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema['~standard'],
  },
})

export const getV1ParentAppsSafetyNetConfigBatchGetHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'names?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema['~standard'],
  },
})

export const getV1ParentDebugTokensHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema['~standard'] },
})

export const postV1ParentDebugTokensHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppcheckV1DebugTokenSchema['~standard'] },
  response: { '~standard': GoogleFirebaseAppcheckV1DebugTokenSchema['~standard'] },
})

export const getV1ParentServicesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleFirebaseAppcheckV1ListServicesResponseSchema['~standard'] },
})

export const postV1ParentServicesBatchUpdateHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema['~standard'] },
  response: { '~standard': GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema['~standard'] },
})
