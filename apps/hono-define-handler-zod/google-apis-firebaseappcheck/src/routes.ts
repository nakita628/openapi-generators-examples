import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleFirebaseAppcheckV1AppAttestConfigSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The relative resource name of the App Attest configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/appAttestConfig ```',
      })
      .exactOptional(),
    tokenTtl: z
      .string()
      .meta({
        description:
          'Specifies the duration for which App Check tokens exchanged from App Attest artifacts will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An app's App Attest configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangeAppAttestAttestation and ExchangeAppAttestAssertion, such as its ttl. Note that the Team ID registered with your app is used as part of the validation process. Please register it via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.iosApps/patch).",
  })

export type GoogleFirebaseAppcheckV1AppAttestConfig = z.infer<
  typeof GoogleFirebaseAppcheckV1AppAttestConfigSchema
>

export const GoogleFirebaseAppcheckV1AppCheckTokenSchema = z
  .object({
    token: z
      .string()
      .meta({
        description:
          'The App Check token. App Check tokens are signed [JWTs](https://tools.ietf.org/html/rfc7519) containing claims that identify the attested app and Firebase project. This token is used to access Firebase services protected by App Check. These tokens can also be [verified by your own custom backends](https://firebase.google.com/docs/app-check/custom-resource-backend) using the Firebase Admin SDK.',
      })
      .exactOptional(),
    ttl: z
      .string()
      .meta({
        description:
          'The duration from the time this token is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Encapsulates an *App Check token*, which are used to access Firebase services protected by App Check.',
  })

export type GoogleFirebaseAppcheckV1AppCheckToken = z.infer<
  typeof GoogleFirebaseAppcheckV1AppCheckTokenSchema
>

export const GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema = z
  .object({
    configs: z
      .array(GoogleFirebaseAppcheckV1AppAttestConfigSchema)
      .meta({ description: 'AppAttestConfigs retrieved.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the BatchGetAppAttestConfigs method.' })

export type GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponse = z.infer<
  typeof GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1DeviceCheckConfigSchema = z
  .object({
    keyId: z
      .string()
      .meta({
        description:
          'Required. The key identifier of a private key enabled with DeviceCheck, created in your Apple Developer account.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The relative resource name of the DeviceCheck configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/deviceCheckConfig ```',
      })
      .exactOptional(),
    privateKey: z
      .string()
      .meta({
        description:
          'Required. Input only. The contents of the private key (`.p8`) file associated with the key specified by `key_id`. For security reasons, this field will never be populated in any response.',
      })
      .exactOptional(),
    privateKeySet: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the `private_key` field was previously set. Since we will never return the `private_key` field, this field is the only way to find out whether it was previously set.',
        readOnly: true,
      })
      .exactOptional(),
    tokenTtl: z
      .string()
      .meta({
        description:
          'Specifies the duration for which App Check tokens exchanged from DeviceCheck tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An app's DeviceCheck configuration object. This configuration is used by ExchangeDeviceCheckToken to validate device tokens issued to apps by DeviceCheck. It also controls certain properties of the returned `AppCheckToken`, such as its ttl. Note that the Team ID registered with your app is used as part of the validation process. Please register it via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.iosApps/patch).",
  })

export type GoogleFirebaseAppcheckV1DeviceCheckConfig = z.infer<
  typeof GoogleFirebaseAppcheckV1DeviceCheckConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema = z
  .object({
    configs: z
      .array(GoogleFirebaseAppcheckV1DeviceCheckConfigSchema)
      .meta({ description: 'DeviceCheckConfigs retrieved.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the BatchGetDeviceCheckConfigs method.' })

export type GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponse = z.infer<
  typeof GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The relative resource name of the Play Integrity configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/playIntegrityConfig ```',
      })
      .exactOptional(),
    tokenTtl: z
      .string()
      .meta({
        description:
          'Specifies the duration for which App Check tokens exchanged from Play Integrity tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An app's Play Integrity configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangePlayIntegrityToken, such as its ttl. Note that your registered SHA-256 certificate fingerprints are used to validate tokens issued by the Play Integrity API; please register them via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v1beta1/projects.androidApps.sha/create).",
  })

export type GoogleFirebaseAppcheckV1PlayIntegrityConfig = z.infer<
  typeof GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema = z
  .object({
    configs: z
      .array(GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema)
      .meta({ description: 'PlayIntegrityConfigs retrieved.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the BatchGetPlayIntegrityConfigs method.' })

export type GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponse = z.infer<
  typeof GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The relative resource name of the reCAPTCHA Enterprise configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/recaptchaEnterpriseConfig ```',
      })
      .exactOptional(),
    siteKey: z
      .string()
      .meta({
        description:
          'The score-based site key [created in reCAPTCHA Enterprise](https://cloud.google.com/recaptcha-enterprise/docs/create-key#creating_a_site_key) used to [invoke reCAPTCHA and generate the reCAPTCHA tokens](https://cloud.google.com/recaptcha-enterprise/docs/instrument-web-pages) for your application. Important: This is *not* the `site_secret` (as it is in reCAPTCHA v3), but rather your score-based reCAPTCHA Enterprise site key.',
      })
      .exactOptional(),
    tokenTtl: z
      .string()
      .meta({
        description:
          'Specifies the duration for which App Check tokens exchanged from reCAPTCHA Enterprise tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An app's reCAPTCHA Enterprise configuration object. This configuration is used by ExchangeRecaptchaEnterpriseToken to validate reCAPTCHA tokens issued to apps by reCAPTCHA Enterprise. It also controls certain properties of the returned `AppCheckToken`, such as its ttl.",
  })

export type GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfig = z.infer<
  typeof GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema = z
  .object({
    configs: z
      .array(GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema)
      .meta({ description: 'RecaptchaEnterpriseConfigs retrieved.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the BatchGetRecaptchaEnterpriseConfigs method.' })

export type GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponse = z.infer<
  typeof GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The relative resource name of the reCAPTCHA v3 configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/recaptchaV3Config ```',
      })
      .exactOptional(),
    siteSecret: z
      .string()
      .meta({
        description:
          'Required. Input only. The site secret used to identify your service for reCAPTCHA v3 verification. For security reasons, this field will never be populated in any response.',
      })
      .exactOptional(),
    siteSecretSet: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the `site_secret` field was previously set. Since we will never return the `site_secret` field, this field is the only way to find out whether it was previously set.',
        readOnly: true,
      })
      .exactOptional(),
    tokenTtl: z
      .string()
      .meta({
        description:
          'Specifies the duration for which App Check tokens exchanged from reCAPTCHA tokens will be valid. If unset, a default value of 1 day is assumed. Must be between 30 minutes and 7 days, inclusive.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An app's reCAPTCHA v3 configuration object. This configuration is used by ExchangeRecaptchaV3Token to validate reCAPTCHA tokens issued to apps by reCAPTCHA v3. It also controls certain properties of the returned `AppCheckToken`, such as its ttl.",
  })

export type GoogleFirebaseAppcheckV1RecaptchaV3Config = z.infer<
  typeof GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema = z
  .object({
    configs: z
      .array(GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema)
      .meta({ description: 'RecaptchaV3Configs retrieved.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the BatchGetRecaptchaV3Configs method.' })

export type GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponse = z.infer<
  typeof GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1SafetyNetConfigSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The relative resource name of the SafetyNet configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/safetyNetConfig ```',
      })
      .exactOptional(),
    tokenTtl: z
      .string()
      .meta({
        description:
          'Specifies the duration for which App Check tokens exchanged from SafetyNet tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An app's SafetyNet configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangeSafetyNetToken, such as its ttl. Note that your registered SHA-256 certificate fingerprints are used to validate tokens issued by SafetyNet; please register them via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.androidApps.sha/create).",
  })

export type GoogleFirebaseAppcheckV1SafetyNetConfig = z.infer<
  typeof GoogleFirebaseAppcheckV1SafetyNetConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema = z
  .object({
    configs: z
      .array(GoogleFirebaseAppcheckV1SafetyNetConfigSchema)
      .meta({ description: 'SafetyNetConfigs retrieved.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the BatchGetSafetyNetConfigs method.' })

export type GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponse = z.infer<
  typeof GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1ServiceSchema = z
  .object({
    enforcementMode: z
      .enum(['OFF', 'UNENFORCED', 'ENFORCED'])
      .meta({ description: 'Required. The App Check enforcement mode for this service.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The relative resource name of the service configuration object, in the format: ``` projects/{project_number}/services/{service_id} ``` Note that the `service_id` element must be a supported service ID. Currently, the following service IDs are supported: * `firebasestorage.googleapis.com` (Cloud Storage for Firebase) * `firebasedatabase.googleapis.com` (Firebase Realtime Database) * `firestore.googleapis.com` (Cloud Firestore)',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The enforcement configuration for a Firebase service supported by App Check.',
  })

export type GoogleFirebaseAppcheckV1Service = z.infer<typeof GoogleFirebaseAppcheckV1ServiceSchema>

export const GoogleFirebaseAppcheckV1UpdateServiceRequestSchema = z
  .object({
    service: GoogleFirebaseAppcheckV1ServiceSchema.meta({
      description:
        "Required. The Service to update. The Service's `name` field is used to identify the Service to be updated, in the format: ``` projects/{project_number}/services/{service_id} ``` Note that the `service_id` element must be a supported service ID. Currently, the following service IDs are supported: * `firebasestorage.googleapis.com` (Cloud Storage for Firebase) * `firebasedatabase.googleapis.com` (Firebase Realtime Database) * `firestore.googleapis.com` (Cloud Firestore)",
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Required. A comma-separated list of names of fields in the Service to update. Example: `enforcement_mode`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request message for the UpdateService method as well as an individual update message for the BatchUpdateServices method.',
  })

export type GoogleFirebaseAppcheckV1UpdateServiceRequest = z.infer<
  typeof GoogleFirebaseAppcheckV1UpdateServiceRequestSchema
>

export const GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema = z
  .object({
    requests: z
      .array(GoogleFirebaseAppcheckV1UpdateServiceRequestSchema)
      .meta({
        description:
          'Required. The request messages specifying the Services to update. A maximum of 100 objects can be updated in a batch.',
      })
      .exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Optional. A comma-separated list of names of fields in the Services to update. Example: `display_name`. If the `update_mask` field is set in both this request and any of the UpdateServiceRequest messages, they must match or the entire batch fails and no updates will be committed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the BatchUpdateServices method.' })

export type GoogleFirebaseAppcheckV1BatchUpdateServicesRequest = z.infer<
  typeof GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema
>

export const GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema = z
  .object({
    services: z
      .array(GoogleFirebaseAppcheckV1ServiceSchema)
      .meta({ description: 'Service objects after the updates have been applied.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the BatchUpdateServices method.' })

export type GoogleFirebaseAppcheckV1BatchUpdateServicesResponse = z.infer<
  typeof GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema
>

export const GoogleFirebaseAppcheckV1DebugTokenSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Required. A human readable display name used to identify this debug token.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The relative resource name of the debug token, in the format: ``` projects/{project_number}/apps/{app_id}/debugTokens/{debug_token_id} ```',
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'Required. Input only. Immutable. The secret token itself. Must be provided during creation, and must be a UUID4, case insensitive. This field is immutable once set, and cannot be provided during an UpdateDebugToken request. You can, however, delete this debug token using DeleteDebugToken to revoke it. For security reasons, this field will never be populated in any response.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A *debug token* is a secret used during the development or integration testing of an app. It essentially allows the development or integration testing to bypass app attestation while still allowing App Check to enforce protection on supported production Firebase services.',
  })

export type GoogleFirebaseAppcheckV1DebugToken = z.infer<
  typeof GoogleFirebaseAppcheckV1DebugTokenSchema
>

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema = z
  .object({
    artifact: z
      .string()
      .meta({
        description:
          'Required. The artifact returned by a previous call to ExchangeAppAttestAttestation.',
      })
      .exactOptional(),
    assertion: z
      .string()
      .meta({
        description:
          'Required. The CBOR-encoded assertion returned by the client-side App Attest API.',
      })
      .exactOptional(),
    challenge: z
      .string()
      .meta({
        description:
          'Required. A one-time challenge returned by an immediately prior call to GenerateAppAttestChallenge.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the ExchangeAppAttestAssertion method.' })

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequest = z.infer<
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema = z
  .object({
    attestationStatement: z
      .string()
      .meta({
        description:
          'Required. The App Attest statement returned by the client-side App Attest API. This is a base64url encoded CBOR object in the JSON response.',
      })
      .exactOptional(),
    challenge: z
      .string()
      .meta({
        description:
          'Required. A one-time challenge returned by an immediately prior call to GenerateAppAttestChallenge.',
      })
      .exactOptional(),
    keyId: z
      .string()
      .meta({ description: 'Required. The key ID generated by App Attest for the client app.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the ExchangeAppAttestAttestation method.' })

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequest = z.infer<
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema = z
  .object({
    appCheckToken: GoogleFirebaseAppcheckV1AppCheckTokenSchema.meta({
      description: 'Encapsulates an App Check token.',
    }).exactOptional(),
    artifact: z
      .string()
      .meta({
        description: 'An artifact that can be used in future calls to ExchangeAppAttestAssertion.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ExchangeAppAttestAttestation method.' })

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponse = z.infer<
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema
>

export const GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema = z
  .object({
    customToken: z
      .string()
      .meta({
        description:
          "Required. A custom token signed using your project's Admin SDK service account credentials.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the ExchangeCustomToken method.' })

export type GoogleFirebaseAppcheckV1ExchangeCustomTokenRequest = z.infer<
  typeof GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema = z
  .object({
    debugToken: z
      .string()
      .meta({
        description:
          'Required. A debug token secret. This string must match a debug token secret previously created using CreateDebugToken.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the ExchangeDebugToken method.' })

export type GoogleFirebaseAppcheckV1ExchangeDebugTokenRequest = z.infer<
  typeof GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema = z
  .object({
    deviceToken: z
      .string()
      .meta({
        description:
          "Required. The `device_token` as returned by Apple's client-side [DeviceCheck API](https://developer.apple.com/documentation/devicecheck/dcdevice). This is the base64 encoded `Data` (Swift) or `NSData` (ObjC) object.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the ExchangeDeviceCheckToken method.' })

export type GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequest = z.infer<
  typeof GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema = z
  .object({
    playIntegrityToken: z
      .string()
      .meta({
        description:
          'Required. The [integrity verdict response token from Play Integrity](https://developer.android.com/google/play/integrity/verdict#decrypt-verify) issued to your app.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the ExchangePlayIntegrityToken method.' })

export type GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequest = z.infer<
  typeof GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema = z
  .object({
    recaptchaEnterpriseToken: z
      .string()
      .meta({
        description:
          'Required. The reCAPTCHA token as returned by the [reCAPTCHA Enterprise JavaScript API](https://cloud.google.com/recaptcha-enterprise/docs/instrument-web-pages).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the ExchangeRecaptchaEnterpriseToken method.' })

export type GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequest = z.infer<
  typeof GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema = z
  .object({
    recaptchaV3Token: z
      .string()
      .meta({
        description:
          'Required. The reCAPTCHA token as returned by the [reCAPTCHA v3 JavaScript API](https://developers.google.com/recaptcha/docs/v3).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the ExchangeRecaptchaV3Token method.' })

export type GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequest = z.infer<
  typeof GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema = z
  .object({
    safetyNetToken: z
      .string()
      .meta({
        description:
          'Required. The [SafetyNet attestation response](https://developer.android.com/training/safetynet/attestation#request-attestation-step) issued to your app.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the ExchangeSafetyNetToken method.' })

export type GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequest = z.infer<
  typeof GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema = z
  .object({})
  .meta({ description: 'Request message for the GenerateAppAttestChallenge method.' })

export type GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequest = z.infer<
  typeof GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema
>

export const GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema = z
  .object({
    challenge: z
      .string()
      .meta({
        description: 'A one-time use challenge for the client to pass to the App Attest API.',
      })
      .exactOptional(),
    ttl: z
      .string()
      .meta({
        description:
          'The duration from the time this challenge is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the GenerateAppAttestChallenge method.' })

export type GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponse = z.infer<
  typeof GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema
>

export const GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema = z
  .object({})
  .meta({ description: 'Request message for the GeneratePlayIntegrityChallenge method.' })

export type GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequest = z.infer<
  typeof GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema
>

export const GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema = z
  .object({
    challenge: z
      .string()
      .meta({
        description:
          'A one-time use [challenge](https://developer.android.com/google/play/integrity/verdict#protect-against-replay-attacks) for the client to pass to the Play Integrity API.',
      })
      .exactOptional(),
    ttl: z
      .string()
      .meta({
        description:
          'The duration from the time this challenge is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the GeneratePlayIntegrityChallenge method.' })

export type GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponse = z.infer<
  typeof GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema
>

export const GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema = z
  .object({
    debugTokens: z
      .array(GoogleFirebaseAppcheckV1DebugTokenSchema)
      .meta({ description: 'The DebugTokens retrieved.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty or omitted, then this response is the last page of results. This token can be used in a subsequent call to ListDebugTokens to find the next group of DebugTokens. Page tokens are short-lived and should not be persisted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ListDebugTokens method.' })

export type GoogleFirebaseAppcheckV1ListDebugTokensResponse = z.infer<
  typeof GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema
>

export const GoogleFirebaseAppcheckV1ListServicesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty or omitted, then this response is the last page of results. This token can be used in a subsequent call to ListServices to find the next group of Services. Page tokens are short-lived and should not be persisted.',
      })
      .exactOptional(),
    services: z
      .array(GoogleFirebaseAppcheckV1ServiceSchema)
      .meta({ description: 'The Services retrieved.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ListServices method.' })

export type GoogleFirebaseAppcheckV1ListServicesResponse = z.infer<
  typeof GoogleFirebaseAppcheckV1ListServicesResponseSchema
>

export const GoogleFirebaseAppcheckV1PublicJwkSchema = z
  .object({
    alg: z
      .string()
      .meta({
        description:
          'See [section 4.4 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.4).',
      })
      .exactOptional(),
    e: z
      .string()
      .meta({
        description:
          'See [section 6.3.1.2 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1.2).',
      })
      .exactOptional(),
    kid: z
      .string()
      .meta({
        description:
          'See [section 4.5 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.5).',
      })
      .exactOptional(),
    kty: z
      .string()
      .meta({
        description:
          'See [section 4.1 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.1).',
      })
      .exactOptional(),
    n: z
      .string()
      .meta({
        description:
          'See [section 6.3.1.1 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1.1).',
      })
      .exactOptional(),
    use: z
      .string()
      .meta({
        description:
          'See [section 4.2 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.2).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A JWK as specified by [section 4 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4) and [section 6.3.1 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1).',
  })

export type GoogleFirebaseAppcheckV1PublicJwk = z.infer<
  typeof GoogleFirebaseAppcheckV1PublicJwkSchema
>

export const GoogleFirebaseAppcheckV1PublicJwkSetSchema = z
  .object({
    keys: z
      .array(GoogleFirebaseAppcheckV1PublicJwkSchema)
      .meta({
        description:
          'The set of public keys. See [section 5.1 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-5).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The currently active set of public keys that can be used to verify App Check tokens. This object is a JWK set as specified by [section 5 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-5). For security, the response **must not** be cached for longer than six hours.',
  })

export type GoogleFirebaseAppcheckV1PublicJwkSet = z.infer<
  typeof GoogleFirebaseAppcheckV1PublicJwkSetSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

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
  param: z.object({ app: z.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangeAppAttestAttestationHandler = defineHandler({
  param: z.object({ app: z.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema,
  response: GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema,
})

export const postV1AppExchangeCustomTokenHandler = defineHandler({
  param: z.object({ app: z.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangeDebugTokenHandler = defineHandler({
  param: z.object({ app: z.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangeDeviceCheckTokenHandler = defineHandler({
  param: z.object({ app: z.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangePlayIntegrityTokenHandler = defineHandler({
  param: z.object({ app: z.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangeRecaptchaEnterpriseTokenHandler = defineHandler({
  param: z.object({ app: z.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangeRecaptchaV3TokenHandler = defineHandler({
  param: z.object({ app: z.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppExchangeSafetyNetTokenHandler = defineHandler({
  param: z.object({ app: z.string() }),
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
  json: GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema,
  response: GoogleFirebaseAppcheckV1AppCheckTokenSchema,
})

export const postV1AppGenerateAppAttestChallengeHandler = defineHandler({
  param: z.object({ app: z.string() }),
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
  json: GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema,
  response: GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema,
})

export const postV1AppGeneratePlayIntegrityChallengeHandler = defineHandler({
  param: z.object({ app: z.string() }),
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
  json: GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema,
  response: GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema,
})

export const getV1NameHandler = defineHandler({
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
  response: GoogleFirebaseAppcheckV1ServiceSchema,
})

export const deleteV1NameHandler = defineHandler({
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
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
  json: GoogleFirebaseAppcheckV1ServiceSchema,
  response: GoogleFirebaseAppcheckV1ServiceSchema,
})

export const getV1ParentAppsAppAttestConfigBatchGetHandler = defineHandler({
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
    names: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema,
})

export const getV1ParentAppsDeviceCheckConfigBatchGetHandler = defineHandler({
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
    names: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema,
})

export const getV1ParentAppsPlayIntegrityConfigBatchGetHandler = defineHandler({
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
    names: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema,
})

export const getV1ParentAppsRecaptchaEnterpriseConfigBatchGetHandler = defineHandler({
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
    names: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema,
})

export const getV1ParentAppsRecaptchaV3ConfigBatchGetHandler = defineHandler({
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
    names: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema,
})

export const getV1ParentAppsSafetyNetConfigBatchGetHandler = defineHandler({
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
    names: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema,
})

export const getV1ParentDebugTokensHandler = defineHandler({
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
  response: GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema,
})

export const postV1ParentDebugTokensHandler = defineHandler({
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
  json: GoogleFirebaseAppcheckV1DebugTokenSchema,
  response: GoogleFirebaseAppcheckV1DebugTokenSchema,
})

export const getV1ParentServicesHandler = defineHandler({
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
  response: GoogleFirebaseAppcheckV1ListServicesResponseSchema,
})

export const postV1ParentServicesBatchUpdateHandler = defineHandler({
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
  json: GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema,
  response: GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema,
})
