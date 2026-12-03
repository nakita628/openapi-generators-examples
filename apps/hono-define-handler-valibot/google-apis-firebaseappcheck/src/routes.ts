import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleFirebaseAppcheckV1AppAttestConfigSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The relative resource name of the App Attest configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/appAttestConfig ```',
        ),
      ),
      tokenTtl: v.pipe(
        v.string(),
        v.description(
          'Specifies the duration for which App Check tokens exchanged from App Attest artifacts will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
        ),
      ),
    }),
  ),
  v.description(
    "An app's App Attest configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangeAppAttestAttestation and ExchangeAppAttestAssertion, such as its ttl. Note that the Team ID registered with your app is used as part of the validation process. Please register it via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.iosApps/patch).",
  ),
)

export type GoogleFirebaseAppcheckV1AppAttestConfig = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1AppAttestConfigSchema
>

export const GoogleFirebaseAppcheckV1AppCheckTokenSchema = v.pipe(
  v.partial(
    v.object({
      token: v.pipe(
        v.string(),
        v.description(
          'The App Check token. App Check tokens are signed [JWTs](https://tools.ietf.org/html/rfc7519) containing claims that identify the attested app and Firebase project. This token is used to access Firebase services protected by App Check. These tokens can also be [verified by your own custom backends](https://firebase.google.com/docs/app-check/custom-resource-backend) using the Firebase Admin SDK.',
        ),
      ),
      ttl: v.pipe(
        v.string(),
        v.description(
          'The duration from the time this token is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
        ),
      ),
    }),
  ),
  v.description(
    'Encapsulates an *App Check token*, which are used to access Firebase services protected by App Check.',
  ),
)

export type GoogleFirebaseAppcheckV1AppCheckToken = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1AppCheckTokenSchema
>

export const GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      configs: v.pipe(
        v.array(GoogleFirebaseAppcheckV1AppAttestConfigSchema),
        v.description('AppAttestConfigs retrieved.'),
      ),
    }),
  ),
  v.description('Response message for the BatchGetAppAttestConfigs method.'),
)

export type GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponse = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1DeviceCheckConfigSchema = v.pipe(
  v.partial(
    v.object({
      keyId: v.pipe(
        v.string(),
        v.description(
          'Required. The key identifier of a private key enabled with DeviceCheck, created in your Apple Developer account.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The relative resource name of the DeviceCheck configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/deviceCheckConfig ```',
        ),
      ),
      privateKey: v.pipe(
        v.string(),
        v.description(
          'Required. Input only. The contents of the private key (`.p8`) file associated with the key specified by `key_id`. For security reasons, this field will never be populated in any response.',
        ),
      ),
      privateKeySet: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether the `private_key` field was previously set. Since we will never return the `private_key` field, this field is the only way to find out whether it was previously set.',
        ),
        v.metadata({ readOnly: true }),
      ),
      tokenTtl: v.pipe(
        v.string(),
        v.description(
          'Specifies the duration for which App Check tokens exchanged from DeviceCheck tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
        ),
      ),
    }),
  ),
  v.description(
    "An app's DeviceCheck configuration object. This configuration is used by ExchangeDeviceCheckToken to validate device tokens issued to apps by DeviceCheck. It also controls certain properties of the returned `AppCheckToken`, such as its ttl. Note that the Team ID registered with your app is used as part of the validation process. Please register it via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.iosApps/patch).",
  ),
)

export type GoogleFirebaseAppcheckV1DeviceCheckConfig = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1DeviceCheckConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      configs: v.pipe(
        v.array(GoogleFirebaseAppcheckV1DeviceCheckConfigSchema),
        v.description('DeviceCheckConfigs retrieved.'),
      ),
    }),
  ),
  v.description('Response message for the BatchGetDeviceCheckConfigs method.'),
)

export type GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponse = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The relative resource name of the Play Integrity configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/playIntegrityConfig ```',
        ),
      ),
      tokenTtl: v.pipe(
        v.string(),
        v.description(
          'Specifies the duration for which App Check tokens exchanged from Play Integrity tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
        ),
      ),
    }),
  ),
  v.description(
    "An app's Play Integrity configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangePlayIntegrityToken, such as its ttl. Note that your registered SHA-256 certificate fingerprints are used to validate tokens issued by the Play Integrity API; please register them via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v1beta1/projects.androidApps.sha/create).",
  ),
)

export type GoogleFirebaseAppcheckV1PlayIntegrityConfig = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      configs: v.pipe(
        v.array(GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema),
        v.description('PlayIntegrityConfigs retrieved.'),
      ),
    }),
  ),
  v.description('Response message for the BatchGetPlayIntegrityConfigs method.'),
)

export type GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponse = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The relative resource name of the reCAPTCHA Enterprise configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/recaptchaEnterpriseConfig ```',
        ),
      ),
      siteKey: v.pipe(
        v.string(),
        v.description(
          'The score-based site key [created in reCAPTCHA Enterprise](https://cloud.google.com/recaptcha-enterprise/docs/create-key#creating_a_site_key) used to [invoke reCAPTCHA and generate the reCAPTCHA tokens](https://cloud.google.com/recaptcha-enterprise/docs/instrument-web-pages) for your application. Important: This is *not* the `site_secret` (as it is in reCAPTCHA v3), but rather your score-based reCAPTCHA Enterprise site key.',
        ),
      ),
      tokenTtl: v.pipe(
        v.string(),
        v.description(
          'Specifies the duration for which App Check tokens exchanged from reCAPTCHA Enterprise tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
        ),
      ),
    }),
  ),
  v.description(
    "An app's reCAPTCHA Enterprise configuration object. This configuration is used by ExchangeRecaptchaEnterpriseToken to validate reCAPTCHA tokens issued to apps by reCAPTCHA Enterprise. It also controls certain properties of the returned `AppCheckToken`, such as its ttl.",
  ),
)

export type GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfig = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      configs: v.pipe(
        v.array(GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema),
        v.description('RecaptchaEnterpriseConfigs retrieved.'),
      ),
    }),
  ),
  v.description('Response message for the BatchGetRecaptchaEnterpriseConfigs method.'),
)

export type GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponse = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The relative resource name of the reCAPTCHA v3 configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/recaptchaV3Config ```',
        ),
      ),
      siteSecret: v.pipe(
        v.string(),
        v.description(
          'Required. Input only. The site secret used to identify your service for reCAPTCHA v3 verification. For security reasons, this field will never be populated in any response.',
        ),
      ),
      siteSecretSet: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether the `site_secret` field was previously set. Since we will never return the `site_secret` field, this field is the only way to find out whether it was previously set.',
        ),
        v.metadata({ readOnly: true }),
      ),
      tokenTtl: v.pipe(
        v.string(),
        v.description(
          'Specifies the duration for which App Check tokens exchanged from reCAPTCHA tokens will be valid. If unset, a default value of 1 day is assumed. Must be between 30 minutes and 7 days, inclusive.',
        ),
      ),
    }),
  ),
  v.description(
    "An app's reCAPTCHA v3 configuration object. This configuration is used by ExchangeRecaptchaV3Token to validate reCAPTCHA tokens issued to apps by reCAPTCHA v3. It also controls certain properties of the returned `AppCheckToken`, such as its ttl.",
  ),
)

export type GoogleFirebaseAppcheckV1RecaptchaV3Config = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      configs: v.pipe(
        v.array(GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema),
        v.description('RecaptchaV3Configs retrieved.'),
      ),
    }),
  ),
  v.description('Response message for the BatchGetRecaptchaV3Configs method.'),
)

export type GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponse = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1SafetyNetConfigSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The relative resource name of the SafetyNet configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/safetyNetConfig ```',
        ),
      ),
      tokenTtl: v.pipe(
        v.string(),
        v.description(
          'Specifies the duration for which App Check tokens exchanged from SafetyNet tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
        ),
      ),
    }),
  ),
  v.description(
    "An app's SafetyNet configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangeSafetyNetToken, such as its ttl. Note that your registered SHA-256 certificate fingerprints are used to validate tokens issued by SafetyNet; please register them via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.androidApps.sha/create).",
  ),
)

export type GoogleFirebaseAppcheckV1SafetyNetConfig = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1SafetyNetConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      configs: v.pipe(
        v.array(GoogleFirebaseAppcheckV1SafetyNetConfigSchema),
        v.description('SafetyNetConfigs retrieved.'),
      ),
    }),
  ),
  v.description('Response message for the BatchGetSafetyNetConfigs method.'),
)

export type GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponse = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1ServiceSchema = v.pipe(
  v.partial(
    v.object({
      enforcementMode: v.pipe(
        v.picklist(['OFF', 'UNENFORCED', 'ENFORCED']),
        v.description('Required. The App Check enforcement mode for this service.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The relative resource name of the service configuration object, in the format: ``` projects/{project_number}/services/{service_id} ``` Note that the `service_id` element must be a supported service ID. Currently, the following service IDs are supported: * `firebasestorage.googleapis.com` (Cloud Storage for Firebase) * `firebasedatabase.googleapis.com` (Firebase Realtime Database) * `firestore.googleapis.com` (Cloud Firestore)',
        ),
      ),
    }),
  ),
  v.description('The enforcement configuration for a Firebase service supported by App Check.'),
)

export type GoogleFirebaseAppcheckV1Service = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1ServiceSchema
>

export const GoogleFirebaseAppcheckV1UpdateServiceRequestSchema = v.pipe(
  v.partial(
    v.object({
      service: v.pipe(
        GoogleFirebaseAppcheckV1ServiceSchema,
        v.description(
          "Required. The Service to update. The Service's `name` field is used to identify the Service to be updated, in the format: ``` projects/{project_number}/services/{service_id} ``` Note that the `service_id` element must be a supported service ID. Currently, the following service IDs are supported: * `firebasestorage.googleapis.com` (Cloud Storage for Firebase) * `firebasedatabase.googleapis.com` (Firebase Realtime Database) * `firestore.googleapis.com` (Cloud Firestore)",
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Required. A comma-separated list of names of fields in the Service to update. Example: `enforcement_mode`.',
        ),
      ),
    }),
  ),
  v.description(
    'Request message for the UpdateService method as well as an individual update message for the BatchUpdateServices method.',
  ),
)

export type GoogleFirebaseAppcheckV1UpdateServiceRequest = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1UpdateServiceRequestSchema
>

export const GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(GoogleFirebaseAppcheckV1UpdateServiceRequestSchema),
        v.description(
          'Required. The request messages specifying the Services to update. A maximum of 100 objects can be updated in a batch.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Optional. A comma-separated list of names of fields in the Services to update. Example: `display_name`. If the `update_mask` field is set in both this request and any of the UpdateServiceRequest messages, they must match or the entire batch fails and no updates will be committed.',
        ),
      ),
    }),
  ),
  v.description('Request message for the BatchUpdateServices method.'),
)

export type GoogleFirebaseAppcheckV1BatchUpdateServicesRequest = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema
>

export const GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      services: v.pipe(
        v.array(GoogleFirebaseAppcheckV1ServiceSchema),
        v.description('Service objects after the updates have been applied.'),
      ),
    }),
  ),
  v.description('Response message for the BatchUpdateServices method.'),
)

export type GoogleFirebaseAppcheckV1BatchUpdateServicesResponse = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema
>

export const GoogleFirebaseAppcheckV1DebugTokenSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Required. A human readable display name used to identify this debug token.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The relative resource name of the debug token, in the format: ``` projects/{project_number}/apps/{app_id}/debugTokens/{debug_token_id} ```',
        ),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          'Required. Input only. Immutable. The secret token itself. Must be provided during creation, and must be a UUID4, case insensitive. This field is immutable once set, and cannot be provided during an UpdateDebugToken request. You can, however, delete this debug token using DeleteDebugToken to revoke it. For security reasons, this field will never be populated in any response.',
        ),
      ),
    }),
  ),
  v.description(
    'A *debug token* is a secret used during the development or integration testing of an app. It essentially allows the development or integration testing to bypass app attestation while still allowing App Check to enforce protection on supported production Firebase services.',
  ),
)

export type GoogleFirebaseAppcheckV1DebugToken = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1DebugTokenSchema
>

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema = v.pipe(
  v.partial(
    v.object({
      artifact: v.pipe(
        v.string(),
        v.description(
          'Required. The artifact returned by a previous call to ExchangeAppAttestAttestation.',
        ),
      ),
      assertion: v.pipe(
        v.string(),
        v.description(
          'Required. The CBOR-encoded assertion returned by the client-side App Attest API.',
        ),
      ),
      challenge: v.pipe(
        v.string(),
        v.description(
          'Required. A one-time challenge returned by an immediately prior call to GenerateAppAttestChallenge.',
        ),
      ),
    }),
  ),
  v.description('Request message for the ExchangeAppAttestAssertion method.'),
)

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequest = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema = v.pipe(
  v.partial(
    v.object({
      attestationStatement: v.pipe(
        v.string(),
        v.description(
          'Required. The App Attest statement returned by the client-side App Attest API. This is a base64url encoded CBOR object in the JSON response.',
        ),
      ),
      challenge: v.pipe(
        v.string(),
        v.description(
          'Required. A one-time challenge returned by an immediately prior call to GenerateAppAttestChallenge.',
        ),
      ),
      keyId: v.pipe(
        v.string(),
        v.description('Required. The key ID generated by App Attest for the client app.'),
      ),
    }),
  ),
  v.description('Request message for the ExchangeAppAttestAttestation method.'),
)

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequest = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema = v.pipe(
  v.partial(
    v.object({
      appCheckToken: v.pipe(
        GoogleFirebaseAppcheckV1AppCheckTokenSchema,
        v.description('Encapsulates an App Check token.'),
      ),
      artifact: v.pipe(
        v.string(),
        v.description(
          'An artifact that can be used in future calls to ExchangeAppAttestAssertion.',
        ),
      ),
    }),
  ),
  v.description('Response message for the ExchangeAppAttestAttestation method.'),
)

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponse = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema
>

export const GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      customToken: v.pipe(
        v.string(),
        v.description(
          "Required. A custom token signed using your project's Admin SDK service account credentials.",
        ),
      ),
    }),
  ),
  v.description('Request message for the ExchangeCustomToken method.'),
)

export type GoogleFirebaseAppcheckV1ExchangeCustomTokenRequest = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      debugToken: v.pipe(
        v.string(),
        v.description(
          'Required. A debug token secret. This string must match a debug token secret previously created using CreateDebugToken.',
        ),
      ),
    }),
  ),
  v.description('Request message for the ExchangeDebugToken method.'),
)

export type GoogleFirebaseAppcheckV1ExchangeDebugTokenRequest = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      deviceToken: v.pipe(
        v.string(),
        v.description(
          "Required. The `device_token` as returned by Apple's client-side [DeviceCheck API](https://developer.apple.com/documentation/devicecheck/dcdevice). This is the base64 encoded `Data` (Swift) or `NSData` (ObjC) object.",
        ),
      ),
    }),
  ),
  v.description('Request message for the ExchangeDeviceCheckToken method.'),
)

export type GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequest = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      playIntegrityToken: v.pipe(
        v.string(),
        v.description(
          'Required. The [integrity verdict response token from Play Integrity](https://developer.android.com/google/play/integrity/verdict#decrypt-verify) issued to your app.',
        ),
      ),
    }),
  ),
  v.description('Request message for the ExchangePlayIntegrityToken method.'),
)

export type GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequest = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      recaptchaEnterpriseToken: v.pipe(
        v.string(),
        v.description(
          'Required. The reCAPTCHA token as returned by the [reCAPTCHA Enterprise JavaScript API](https://cloud.google.com/recaptcha-enterprise/docs/instrument-web-pages).',
        ),
      ),
    }),
  ),
  v.description('Request message for the ExchangeRecaptchaEnterpriseToken method.'),
)

export type GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequest = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      recaptchaV3Token: v.pipe(
        v.string(),
        v.description(
          'Required. The reCAPTCHA token as returned by the [reCAPTCHA v3 JavaScript API](https://developers.google.com/recaptcha/docs/v3).',
        ),
      ),
    }),
  ),
  v.description('Request message for the ExchangeRecaptchaV3Token method.'),
)

export type GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequest = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      safetyNetToken: v.pipe(
        v.string(),
        v.description(
          'Required. The [SafetyNet attestation response](https://developer.android.com/training/safetynet/attestation#request-attestation-step) issued to your app.',
        ),
      ),
    }),
  ),
  v.description('Request message for the ExchangeSafetyNetToken method.'),
)

export type GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequest = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for the GenerateAppAttestChallenge method.'),
)

export type GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequest = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema
>

export const GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema = v.pipe(
  v.partial(
    v.object({
      challenge: v.pipe(
        v.string(),
        v.description('A one-time use challenge for the client to pass to the App Attest API.'),
      ),
      ttl: v.pipe(
        v.string(),
        v.description(
          'The duration from the time this challenge is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
        ),
      ),
    }),
  ),
  v.description('Response message for the GenerateAppAttestChallenge method.'),
)

export type GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponse = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema
>

export const GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for the GeneratePlayIntegrityChallenge method.'),
)

export type GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequest = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema
>

export const GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema = v.pipe(
  v.partial(
    v.object({
      challenge: v.pipe(
        v.string(),
        v.description(
          'A one-time use [challenge](https://developer.android.com/google/play/integrity/verdict#protect-against-replay-attacks) for the client to pass to the Play Integrity API.',
        ),
      ),
      ttl: v.pipe(
        v.string(),
        v.description(
          'The duration from the time this challenge is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
        ),
      ),
    }),
  ),
  v.description('Response message for the GeneratePlayIntegrityChallenge method.'),
)

export type GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponse = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema
>

export const GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema = v.pipe(
  v.partial(
    v.object({
      debugTokens: v.pipe(
        v.array(GoogleFirebaseAppcheckV1DebugTokenSchema),
        v.description('The DebugTokens retrieved.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty or omitted, then this response is the last page of results. This token can be used in a subsequent call to ListDebugTokens to find the next group of DebugTokens. Page tokens are short-lived and should not be persisted.',
        ),
      ),
    }),
  ),
  v.description('Response message for the ListDebugTokens method.'),
)

export type GoogleFirebaseAppcheckV1ListDebugTokensResponse = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema
>

export const GoogleFirebaseAppcheckV1ListServicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty or omitted, then this response is the last page of results. This token can be used in a subsequent call to ListServices to find the next group of Services. Page tokens are short-lived and should not be persisted.',
        ),
      ),
      services: v.pipe(
        v.array(GoogleFirebaseAppcheckV1ServiceSchema),
        v.description('The Services retrieved.'),
      ),
    }),
  ),
  v.description('Response message for the ListServices method.'),
)

export type GoogleFirebaseAppcheckV1ListServicesResponse = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1ListServicesResponseSchema
>

export const GoogleFirebaseAppcheckV1PublicJwkSchema = v.pipe(
  v.partial(
    v.object({
      alg: v.pipe(
        v.string(),
        v.description(
          'See [section 4.4 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.4).',
        ),
      ),
      e: v.pipe(
        v.string(),
        v.description(
          'See [section 6.3.1.2 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1.2).',
        ),
      ),
      kid: v.pipe(
        v.string(),
        v.description(
          'See [section 4.5 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.5).',
        ),
      ),
      kty: v.pipe(
        v.string(),
        v.description(
          'See [section 4.1 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.1).',
        ),
      ),
      n: v.pipe(
        v.string(),
        v.description(
          'See [section 6.3.1.1 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1.1).',
        ),
      ),
      use: v.pipe(
        v.string(),
        v.description(
          'See [section 4.2 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.2).',
        ),
      ),
    }),
  ),
  v.description(
    'A JWK as specified by [section 4 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4) and [section 6.3.1 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1).',
  ),
)

export type GoogleFirebaseAppcheckV1PublicJwk = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1PublicJwkSchema
>

export const GoogleFirebaseAppcheckV1PublicJwkSetSchema = v.pipe(
  v.partial(
    v.object({
      keys: v.pipe(
        v.array(GoogleFirebaseAppcheckV1PublicJwkSchema),
        v.description(
          'The set of public keys. See [section 5.1 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-5).',
        ),
      ),
    }),
  ),
  v.description(
    'The currently active set of public keys that can be used to verify App Check tokens. This object is a JWK set as specified by [section 5 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-5). For security, the response **must not** be cached for longer than six hours.',
  ),
)

export type GoogleFirebaseAppcheckV1PublicJwkSet = v.InferOutput<
  typeof GoogleFirebaseAppcheckV1PublicJwkSetSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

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
  param: v.object({ app: v.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangeAppAttestAttestationHandler = defineHandler({
  param: v.object({ app: v.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema,
  response: GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema,
})

export const postV1AppExchangeCustomTokenHandler = defineHandler({
  param: v.object({ app: v.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangeDebugTokenHandler = defineHandler({
  param: v.object({ app: v.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangeDeviceCheckTokenHandler = defineHandler({
  param: v.object({ app: v.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangePlayIntegrityTokenHandler = defineHandler({
  param: v.object({ app: v.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangeRecaptchaEnterpriseTokenHandler = defineHandler({
  param: v.object({ app: v.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangeRecaptchaV3TokenHandler = defineHandler({
  param: v.object({ app: v.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangeSafetyNetTokenHandler = defineHandler({
  param: v.object({ app: v.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppGenerateAppAttestChallengeHandler = defineHandler({
  param: v.object({ app: v.string() }),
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
  json: GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema,
  response: GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema,
})

export const postV1AppGeneratePlayIntegrityChallengeHandler = defineHandler({
  param: v.object({ app: v.string() }),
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
  json: GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema,
  response: GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema,
})

export const getV1NameHandler = defineHandler({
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
  response: GoogleFirebaseAppcheckV1ServiceSchema,
})

export const deleteV1NameHandler = defineHandler({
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
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
  json: GoogleFirebaseAppcheckV1ServiceSchema,
  response: GoogleFirebaseAppcheckV1ServiceSchema,
})

export const getV1ParentAppsAppAttestConfigBatchGetHandler = defineHandler({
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
      names: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema,
})

export const getV1ParentAppsDeviceCheckConfigBatchGetHandler = defineHandler({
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
      names: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema,
})

export const getV1ParentAppsPlayIntegrityConfigBatchGetHandler = defineHandler({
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
      names: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema,
})

export const getV1ParentAppsRecaptchaEnterpriseConfigBatchGetHandler = defineHandler({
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
      names: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema,
})

export const getV1ParentAppsRecaptchaV3ConfigBatchGetHandler = defineHandler({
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
      names: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema,
})

export const getV1ParentAppsSafetyNetConfigBatchGetHandler = defineHandler({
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
      names: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema,
})

export const getV1ParentDebugTokensHandler = defineHandler({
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
  response: GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema,
})

export const postV1ParentDebugTokensHandler = defineHandler({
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
  json: GoogleFirebaseAppcheckV1DebugTokenSchema,
  response: GoogleFirebaseAppcheckV1DebugTokenSchema,
})

export const getV1ParentServicesHandler = defineHandler({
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
  response: GoogleFirebaseAppcheckV1ListServicesResponseSchema,
})

export const postV1ParentServicesBatchUpdateHandler = defineHandler({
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
  json: GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema,
  response: GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema,
})
