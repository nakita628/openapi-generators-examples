import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleFirebaseAppcheckV1AppAttestConfigSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The relative resource name of the App Attest configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/appAttestConfig ```',
    }),
  ),
  tokenTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the duration for which App Check tokens exchanged from App Attest artifacts will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
    }),
  ),
}).annotate({
  description:
    "An app's App Attest configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangeAppAttestAttestation and ExchangeAppAttestAssertion, such as its ttl. Note that the Team ID registered with your app is used as part of the validation process. Please register it via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.iosApps/patch).",
})

export type GoogleFirebaseAppcheckV1AppAttestConfig = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1AppAttestConfigSchema
>

export const GoogleFirebaseAppcheckV1AppCheckTokenSchema = Schema.Struct({
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The App Check token. App Check tokens are signed [JWTs](https://tools.ietf.org/html/rfc7519) containing claims that identify the attested app and Firebase project. This token is used to access Firebase services protected by App Check. These tokens can also be [verified by your own custom backends](https://firebase.google.com/docs/app-check/custom-resource-backend) using the Firebase Admin SDK.',
    }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The duration from the time this token is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
    }),
  ),
}).annotate({
  description:
    'Encapsulates an *App Check token*, which are used to access Firebase services protected by App Check.',
})

export type GoogleFirebaseAppcheckV1AppCheckToken = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1AppCheckTokenSchema
>

export const GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema = Schema.Struct({
  configs: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppcheckV1AppAttestConfigSchema).annotate({
      description: 'AppAttestConfigs retrieved.',
    }),
  ),
}).annotate({ description: 'Response message for the BatchGetAppAttestConfigs method.' })

export type GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1DeviceCheckConfigSchema = Schema.Struct({
  keyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The key identifier of a private key enabled with DeviceCheck, created in your Apple Developer account.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The relative resource name of the DeviceCheck configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/deviceCheckConfig ```',
    }),
  ),
  privateKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Input only. The contents of the private key (`.p8`) file associated with the key specified by `key_id`. For security reasons, this field will never be populated in any response.',
    }),
  ),
  privateKeySet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the `private_key` field was previously set. Since we will never return the `private_key` field, this field is the only way to find out whether it was previously set.',
      readOnly: true,
    }),
  ),
  tokenTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the duration for which App Check tokens exchanged from DeviceCheck tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
    }),
  ),
}).annotate({
  description:
    "An app's DeviceCheck configuration object. This configuration is used by ExchangeDeviceCheckToken to validate device tokens issued to apps by DeviceCheck. It also controls certain properties of the returned `AppCheckToken`, such as its ttl. Note that the Team ID registered with your app is used as part of the validation process. Please register it via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.iosApps/patch).",
})

export type GoogleFirebaseAppcheckV1DeviceCheckConfig = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1DeviceCheckConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema = Schema.Struct({
  configs: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppcheckV1DeviceCheckConfigSchema).annotate({
      description: 'DeviceCheckConfigs retrieved.',
    }),
  ),
}).annotate({ description: 'Response message for the BatchGetDeviceCheckConfigs method.' })

export type GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The relative resource name of the Play Integrity configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/playIntegrityConfig ```',
    }),
  ),
  tokenTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the duration for which App Check tokens exchanged from Play Integrity tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
    }),
  ),
}).annotate({
  description:
    "An app's Play Integrity configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangePlayIntegrityToken, such as its ttl. Note that your registered SHA-256 certificate fingerprints are used to validate tokens issued by the Play Integrity API; please register them via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v1beta1/projects.androidApps.sha/create).",
})

export type GoogleFirebaseAppcheckV1PlayIntegrityConfig = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema = Schema.Struct({
  configs: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema).annotate({
      description: 'PlayIntegrityConfigs retrieved.',
    }),
  ),
}).annotate({ description: 'Response message for the BatchGetPlayIntegrityConfigs method.' })

export type GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The relative resource name of the reCAPTCHA Enterprise configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/recaptchaEnterpriseConfig ```',
    }),
  ),
  siteKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The score-based site key [created in reCAPTCHA Enterprise](https://cloud.google.com/recaptcha-enterprise/docs/create-key#creating_a_site_key) used to [invoke reCAPTCHA and generate the reCAPTCHA tokens](https://cloud.google.com/recaptcha-enterprise/docs/instrument-web-pages) for your application. Important: This is *not* the `site_secret` (as it is in reCAPTCHA v3), but rather your score-based reCAPTCHA Enterprise site key.',
    }),
  ),
  tokenTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the duration for which App Check tokens exchanged from reCAPTCHA Enterprise tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
    }),
  ),
}).annotate({
  description:
    "An app's reCAPTCHA Enterprise configuration object. This configuration is used by ExchangeRecaptchaEnterpriseToken to validate reCAPTCHA tokens issued to apps by reCAPTCHA Enterprise. It also controls certain properties of the returned `AppCheckToken`, such as its ttl.",
})

export type GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfig = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema =
  Schema.Struct({
    configs: Schema.optionalKey(
      Schema.Array(GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema).annotate({
        description: 'RecaptchaEnterpriseConfigs retrieved.',
      }),
    ),
  }).annotate({
    description: 'Response message for the BatchGetRecaptchaEnterpriseConfigs method.',
  })

export type GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The relative resource name of the reCAPTCHA v3 configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/recaptchaV3Config ```',
    }),
  ),
  siteSecret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Input only. The site secret used to identify your service for reCAPTCHA v3 verification. For security reasons, this field will never be populated in any response.',
    }),
  ),
  siteSecretSet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the `site_secret` field was previously set. Since we will never return the `site_secret` field, this field is the only way to find out whether it was previously set.',
      readOnly: true,
    }),
  ),
  tokenTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the duration for which App Check tokens exchanged from reCAPTCHA tokens will be valid. If unset, a default value of 1 day is assumed. Must be between 30 minutes and 7 days, inclusive.',
    }),
  ),
}).annotate({
  description:
    "An app's reCAPTCHA v3 configuration object. This configuration is used by ExchangeRecaptchaV3Token to validate reCAPTCHA tokens issued to apps by reCAPTCHA v3. It also controls certain properties of the returned `AppCheckToken`, such as its ttl.",
})

export type GoogleFirebaseAppcheckV1RecaptchaV3Config = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema = Schema.Struct({
  configs: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema).annotate({
      description: 'RecaptchaV3Configs retrieved.',
    }),
  ),
}).annotate({ description: 'Response message for the BatchGetRecaptchaV3Configs method.' })

export type GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1SafetyNetConfigSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The relative resource name of the SafetyNet configuration object, in the format: ``` projects/{project_number}/apps/{app_id}/safetyNetConfig ```',
    }),
  ),
  tokenTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the duration for which App Check tokens exchanged from SafetyNet tokens will be valid. If unset, a default value of 1 hour is assumed. Must be between 30 minutes and 7 days, inclusive.',
    }),
  ),
}).annotate({
  description:
    "An app's SafetyNet configuration object. This configuration controls certain properties of the `AppCheckToken` returned by ExchangeSafetyNetToken, such as its ttl. Note that your registered SHA-256 certificate fingerprints are used to validate tokens issued by SafetyNet; please register them via the Firebase Console or programmatically via the [Firebase Management Service](https://firebase.google.com/docs/projects/api/reference/rest/v11/projects.androidApps.sha/create).",
})

export type GoogleFirebaseAppcheckV1SafetyNetConfig = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1SafetyNetConfigSchema
>

export const GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema = Schema.Struct({
  configs: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppcheckV1SafetyNetConfigSchema).annotate({
      description: 'SafetyNetConfigs retrieved.',
    }),
  ),
}).annotate({ description: 'Response message for the BatchGetSafetyNetConfigs method.' })

export type GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema
>

export const GoogleFirebaseAppcheckV1ServiceSchema = Schema.Struct({
  enforcementMode: Schema.optionalKey(
    Schema.Literals(['OFF', 'UNENFORCED', 'ENFORCED']).annotate({
      description: 'Required. The App Check enforcement mode for this service.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The relative resource name of the service configuration object, in the format: ``` projects/{project_number}/services/{service_id} ``` Note that the `service_id` element must be a supported service ID. Currently, the following service IDs are supported: * `firebasestorage.googleapis.com` (Cloud Storage for Firebase) * `firebasedatabase.googleapis.com` (Firebase Realtime Database) * `firestore.googleapis.com` (Cloud Firestore)',
    }),
  ),
}).annotate({
  description: 'The enforcement configuration for a Firebase service supported by App Check.',
})

export type GoogleFirebaseAppcheckV1Service = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1ServiceSchema
>

export const GoogleFirebaseAppcheckV1UpdateServiceRequestSchema = Schema.Struct({
  service: Schema.optionalKey(
    GoogleFirebaseAppcheckV1ServiceSchema.annotate({
      description:
        "Required. The Service to update. The Service's `name` field is used to identify the Service to be updated, in the format: ``` projects/{project_number}/services/{service_id} ``` Note that the `service_id` element must be a supported service ID. Currently, the following service IDs are supported: * `firebasestorage.googleapis.com` (Cloud Storage for Firebase) * `firebasedatabase.googleapis.com` (Firebase Realtime Database) * `firestore.googleapis.com` (Cloud Firestore)",
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A comma-separated list of names of fields in the Service to update. Example: `enforcement_mode`.',
    }),
  ),
}).annotate({
  description:
    'Request message for the UpdateService method as well as an individual update message for the BatchUpdateServices method.',
})

export type GoogleFirebaseAppcheckV1UpdateServiceRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1UpdateServiceRequestSchema
>

export const GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppcheckV1UpdateServiceRequestSchema).annotate({
      description:
        'Required. The request messages specifying the Services to update. A maximum of 100 objects can be updated in a batch.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A comma-separated list of names of fields in the Services to update. Example: `display_name`. If the `update_mask` field is set in both this request and any of the UpdateServiceRequest messages, they must match or the entire batch fails and no updates will be committed.',
    }),
  ),
}).annotate({ description: 'Request message for the BatchUpdateServices method.' })

export type GoogleFirebaseAppcheckV1BatchUpdateServicesRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema
>

export const GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema = Schema.Struct({
  services: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppcheckV1ServiceSchema).annotate({
      description: 'Service objects after the updates have been applied.',
    }),
  ),
}).annotate({ description: 'Response message for the BatchUpdateServices method.' })

export type GoogleFirebaseAppcheckV1BatchUpdateServicesResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema
>

export const GoogleFirebaseAppcheckV1DebugTokenSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. A human readable display name used to identify this debug token.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The relative resource name of the debug token, in the format: ``` projects/{project_number}/apps/{app_id}/debugTokens/{debug_token_id} ```',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Input only. Immutable. The secret token itself. Must be provided during creation, and must be a UUID4, case insensitive. This field is immutable once set, and cannot be provided during an UpdateDebugToken request. You can, however, delete this debug token using DeleteDebugToken to revoke it. For security reasons, this field will never be populated in any response.',
    }),
  ),
}).annotate({
  description:
    'A *debug token* is a secret used during the development or integration testing of an app. It essentially allows the development or integration testing to bypass app attestation while still allowing App Check to enforce protection on supported production Firebase services.',
})

export type GoogleFirebaseAppcheckV1DebugToken = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1DebugTokenSchema
>

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema = Schema.Struct({
  artifact: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The artifact returned by a previous call to ExchangeAppAttestAttestation.',
    }),
  ),
  assertion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The CBOR-encoded assertion returned by the client-side App Attest API.',
    }),
  ),
  challenge: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A one-time challenge returned by an immediately prior call to GenerateAppAttestChallenge.',
    }),
  ),
}).annotate({ description: 'Request message for the ExchangeAppAttestAssertion method.' })

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema = Schema.Struct({
  attestationStatement: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The App Attest statement returned by the client-side App Attest API. This is a base64url encoded CBOR object in the JSON response.',
    }),
  ),
  challenge: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A one-time challenge returned by an immediately prior call to GenerateAppAttestChallenge.',
    }),
  ),
  keyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The key ID generated by App Attest for the client app.',
    }),
  ),
}).annotate({ description: 'Request message for the ExchangeAppAttestAttestation method.' })

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema = Schema.Struct({
  appCheckToken: Schema.optionalKey(
    GoogleFirebaseAppcheckV1AppCheckTokenSchema.annotate({
      description: 'Encapsulates an App Check token.',
    }),
  ),
  artifact: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An artifact that can be used in future calls to ExchangeAppAttestAssertion.',
    }),
  ),
}).annotate({ description: 'Response message for the ExchangeAppAttestAttestation method.' })

export type GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema
>

export const GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema = Schema.Struct({
  customToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. A custom token signed using your project's Admin SDK service account credentials.",
    }),
  ),
}).annotate({ description: 'Request message for the ExchangeCustomToken method.' })

export type GoogleFirebaseAppcheckV1ExchangeCustomTokenRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema = Schema.Struct({
  debugToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A debug token secret. This string must match a debug token secret previously created using CreateDebugToken.',
    }),
  ),
}).annotate({ description: 'Request message for the ExchangeDebugToken method.' })

export type GoogleFirebaseAppcheckV1ExchangeDebugTokenRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema = Schema.Struct({
  deviceToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The `device_token` as returned by Apple's client-side [DeviceCheck API](https://developer.apple.com/documentation/devicecheck/dcdevice). This is the base64 encoded `Data` (Swift) or `NSData` (ObjC) object.",
    }),
  ),
}).annotate({ description: 'Request message for the ExchangeDeviceCheckToken method.' })

export type GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema = Schema.Struct({
  playIntegrityToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The [integrity verdict response token from Play Integrity](https://developer.android.com/google/play/integrity/verdict#decrypt-verify) issued to your app.',
    }),
  ),
}).annotate({ description: 'Request message for the ExchangePlayIntegrityToken method.' })

export type GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema = Schema.Struct({
  recaptchaEnterpriseToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The reCAPTCHA token as returned by the [reCAPTCHA Enterprise JavaScript API](https://cloud.google.com/recaptcha-enterprise/docs/instrument-web-pages).',
    }),
  ),
}).annotate({ description: 'Request message for the ExchangeRecaptchaEnterpriseToken method.' })

export type GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema = Schema.Struct({
  recaptchaV3Token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The reCAPTCHA token as returned by the [reCAPTCHA v3 JavaScript API](https://developers.google.com/recaptcha/docs/v3).',
    }),
  ),
}).annotate({ description: 'Request message for the ExchangeRecaptchaV3Token method.' })

export type GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema
>

export const GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema = Schema.Struct({
  safetyNetToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The [SafetyNet attestation response](https://developer.android.com/training/safetynet/attestation#request-attestation-step) issued to your app.',
    }),
  ),
}).annotate({ description: 'Request message for the ExchangeSafetyNetToken method.' })

export type GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema
>

export const GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request message for the GenerateAppAttestChallenge method.' })

export type GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema
>

export const GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema = Schema.Struct({
  challenge: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A one-time use challenge for the client to pass to the App Attest API.',
    }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The duration from the time this challenge is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
    }),
  ),
}).annotate({ description: 'Response message for the GenerateAppAttestChallenge method.' })

export type GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema
>

export const GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request message for the GeneratePlayIntegrityChallenge method.' })

export type GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema
>

export const GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema = Schema.Struct({
  challenge: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A one-time use [challenge](https://developer.android.com/google/play/integrity/verdict#protect-against-replay-attacks) for the client to pass to the Play Integrity API.',
    }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The duration from the time this challenge is minted until its expiration. This field is intended to ease client-side token management, since the client may have clock skew, but is still able to accurately measure a duration.',
    }),
  ),
}).annotate({ description: 'Response message for the GeneratePlayIntegrityChallenge method.' })

export type GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema
>

export const GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema = Schema.Struct({
  debugTokens: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppcheckV1DebugTokenSchema).annotate({
      description: 'The DebugTokens retrieved.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty or omitted, then this response is the last page of results. This token can be used in a subsequent call to ListDebugTokens to find the next group of DebugTokens. Page tokens are short-lived and should not be persisted.',
    }),
  ),
}).annotate({ description: 'Response message for the ListDebugTokens method.' })

export type GoogleFirebaseAppcheckV1ListDebugTokensResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema
>

export const GoogleFirebaseAppcheckV1ListServicesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty or omitted, then this response is the last page of results. This token can be used in a subsequent call to ListServices to find the next group of Services. Page tokens are short-lived and should not be persisted.',
    }),
  ),
  services: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppcheckV1ServiceSchema).annotate({
      description: 'The Services retrieved.',
    }),
  ),
}).annotate({ description: 'Response message for the ListServices method.' })

export type GoogleFirebaseAppcheckV1ListServicesResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1ListServicesResponseSchema
>

export const GoogleFirebaseAppcheckV1PublicJwkSchema = Schema.Struct({
  alg: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'See [section 4.4 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.4).',
    }),
  ),
  e: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'See [section 6.3.1.2 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1.2).',
    }),
  ),
  kid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'See [section 4.5 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.5).',
    }),
  ),
  kty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'See [section 4.1 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.1).',
    }),
  ),
  n: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'See [section 6.3.1.1 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1.1).',
    }),
  ),
  use: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'See [section 4.2 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4.2).',
    }),
  ),
}).annotate({
  description:
    'A JWK as specified by [section 4 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-4) and [section 6.3.1 of RFC 7518](https://tools.ietf.org/html/rfc7518#section-6.3.1).',
})

export type GoogleFirebaseAppcheckV1PublicJwk = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1PublicJwkSchema
>

export const GoogleFirebaseAppcheckV1PublicJwkSetSchema = Schema.Struct({
  keys: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppcheckV1PublicJwkSchema).annotate({
      description:
        'The set of public keys. See [section 5.1 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-5).',
    }),
  ),
}).annotate({
  description:
    'The currently active set of public keys that can be used to verify App Check tokens. This object is a JWK set as specified by [section 5 of RFC 7517](https://tools.ietf.org/html/rfc7517#section-5). For security, the response **must not** be cached for longer than six hours.',
})

export type GoogleFirebaseAppcheckV1PublicJwkSet = Schema.Schema.Type<
  typeof GoogleFirebaseAppcheckV1PublicJwkSetSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1ExchangeAppAttestAssertionRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1AppCheckTokenSchema),
})

export const postV1AppExchangeAppAttestAttestationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema,
  ),
})

export const postV1AppExchangeCustomTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1ExchangeCustomTokenRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1AppCheckTokenSchema),
})

export const postV1AppExchangeDebugTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1ExchangeDebugTokenRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1AppCheckTokenSchema),
})

export const postV1AppExchangeDeviceCheckTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1ExchangeDeviceCheckTokenRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1AppCheckTokenSchema),
})

export const postV1AppExchangePlayIntegrityTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1ExchangePlayIntegrityTokenRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1AppCheckTokenSchema),
})

export const postV1AppExchangeRecaptchaEnterpriseTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleFirebaseAppcheckV1ExchangeRecaptchaEnterpriseTokenRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1AppCheckTokenSchema),
})

export const postV1AppExchangeRecaptchaV3TokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1ExchangeRecaptchaV3TokenRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1AppCheckTokenSchema),
})

export const postV1AppExchangeSafetyNetTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1ExchangeSafetyNetTokenRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1AppCheckTokenSchema),
})

export const postV1AppGenerateAppAttestChallengeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1GenerateAppAttestChallengeRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema,
  ),
})

export const postV1AppGeneratePlayIntegrityChallengeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema,
  ),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1ServiceSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1ServiceSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1ServiceSchema),
})

export const getV1ParentAppsAppAttestConfigBatchGetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      names: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema,
  ),
})

export const getV1ParentAppsDeviceCheckConfigBatchGetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      names: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema,
  ),
})

export const getV1ParentAppsPlayIntegrityConfigBatchGetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      names: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema,
  ),
})

export const getV1ParentAppsRecaptchaEnterpriseConfigBatchGetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      names: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema,
  ),
})

export const getV1ParentAppsRecaptchaV3ConfigBatchGetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      names: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema,
  ),
})

export const getV1ParentAppsSafetyNetConfigBatchGetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      names: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema,
  ),
})

export const getV1ParentDebugTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema),
})

export const postV1ParentDebugTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1DebugTokenSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1DebugTokenSchema),
})

export const getV1ParentServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1ListServicesResponseSchema),
})

export const postV1ParentServicesBatchUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema),
})
