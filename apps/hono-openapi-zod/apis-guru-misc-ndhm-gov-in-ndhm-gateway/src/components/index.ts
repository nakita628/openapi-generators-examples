import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const TimestampSchemaSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ' })
  .meta({ ref: 'TimestampSchema' })

export type TimestampSchema = z.infer<typeof TimestampSchemaSchema>

export const PatientAuthPurposeSchema = z
  .enum(['LINK', 'KYC', 'KYC_AND_LINK'])
  .meta({ description: 'what is the purpose of user auth' })
  .meta({ ref: 'PatientAuthPurpose' })

export type PatientAuthPurpose = z.infer<typeof PatientAuthPurposeSchema>

export const PatientAuthRequesterSchema = z
  .object({ id: z.string().meta({ examples: [100005] }), type: z.enum(['HIP', 'HIU']) })
  .meta({ description: 'identification of requester' })
  .meta({ ref: 'PatientAuthRequester' })

export type PatientAuthRequester = z.infer<typeof PatientAuthRequesterSchema>

export const AccessTokenValiditySchema = z
  .object({
    expiry: TimestampSchemaSchema,
    limit: z.int().meta({ description: 'number of times, the token can be used', examples: ['1'] }),
    purpose: PatientAuthPurposeSchema,
    requester: PatientAuthRequesterSchema,
  })
  .meta({ ref: 'AccessTokenValidity' })

export type AccessTokenValidity = z.infer<typeof AccessTokenValiditySchema>

export const AuthConfirmIdentifierTypeSchema = z
  .literal('MOBILE')
  .meta({ ref: 'AuthConfirmIdentifierType' })

export type AuthConfirmIdentifierType = z.infer<typeof AuthConfirmIdentifierTypeSchema>

export const AuthConfirmIdentifierSchema = z
  .object({
    type: AuthConfirmIdentifierTypeSchema,
    value: z.string().meta({ examples: ['+919800083232'] }),
  })
  .meta({ ref: 'AuthConfirmIdentifier' })

export type AuthConfirmIdentifier = z.infer<typeof AuthConfirmIdentifierSchema>

export const AuthMetaSchema = z
  .object({
    expiry: z
      .string()
      .meta({ examples: ['2019-12-30T12:01:55Z'] })
      .exactOptional(),
    hint: z.string().exactOptional(),
  })
  .meta({ ref: 'AuthMeta' })

export type AuthMeta = z.infer<typeof AuthMetaSchema>

export const AuthenticationModeSchema = z
  .enum(['MOBILE_OTP', 'DIRECT', 'DEMOGRAPHICS', 'AADHAAR_OTP'])
  .meta({
    description:
      'Subjected to CM specific capability\n 1. MOBILE_OTP - for SMS OTP\n 2. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS\n 3. AADHAAR_OTP - for auth using OTP sent to Aadhaar number\n 4. DEMOGRAPHICS - for auth using demographic verification.\n',
  })
  .meta({ ref: 'AuthenticationMode' })

export type AuthenticationMode = z.infer<typeof AuthenticationModeSchema>

export const CareContextSchema = z
  .object({ referenceNumber: z.string() })
  .meta({ ref: 'CareContext' })

export type CareContext = z.infer<typeof CareContextSchema>

export const CareContextDefinitionSchema = z
  .object({
    careContextReference: z.string().meta({ examples: ['Episode1'] }),
    patientReference: z.string().meta({ examples: ['batman@tmh'] }),
  })
  .meta({ ref: 'CareContextDefinition' })

export type CareContextDefinition = z.infer<typeof CareContextDefinitionSchema>

export const CareContextRepresentationSchema = z
  .object({ display: z.string(), referenceNumber: z.string() })
  .meta({ ref: 'CareContextRepresentation' })

export type CareContextRepresentation = z.infer<typeof CareContextRepresentationSchema>

export const CertificateOrKeyGetSchemaSchema = z
  .object({
    alg: z.string().exactOptional(),
    e: z.string().exactOptional(),
    kid: z.string().exactOptional(),
    kty: z.string().exactOptional(),
    n: z.string().exactOptional(),
    use: z.string().exactOptional(),
    x5c: z.array(z.string().meta({ description: 'A PKIX certificate [RFC5280]' })).exactOptional(),
    x5t: z.string().exactOptional(),
    'x5t#S256': z.string().exactOptional(),
  })
  .meta({ ref: 'CertificateOrKeyGetSchema' })

export type CertificateOrKeyGetSchema = z.infer<typeof CertificateOrKeyGetSchemaSchema>

export const CertsSchema = z
  .object({ keys: z.array(CertificateOrKeyGetSchemaSchema).exactOptional() })
  .meta({ ref: 'Certs' })

export type Certs = z.infer<typeof CertsSchema>

export const ConsentAcknowledgementSchema = z
  .object({
    consentId: z.string().meta({ examples: ['<consent-artefact-id>'] }),
    status: z.enum(['OK', 'UNKNOWN']),
  })
  .meta({ ref: 'ConsentAcknowledgement' })

export type ConsentAcknowledgement = z.infer<typeof ConsentAcknowledgementSchema>

export const ConsentArtefactReferenceSchema = z
  .object({ id: z.string().meta({ examples: ['<consent-artefact-id>'] }) })
  .meta({ ref: 'ConsentArtefactReference' })

export type ConsentArtefactReference = z.infer<typeof ConsentArtefactReferenceSchema>

export const OrganizationRepresentationSchema = z
  .object({ id: z.string() })
  .meta({ ref: 'OrganizationRepresentation' })

export type OrganizationRepresentation = z.infer<typeof OrganizationRepresentationSchema>

export const HITypeEnumSchema = z
  .enum(['OPConsultation', 'Prescription', 'DischargeSummary', 'DiagnosticReport'])
  .meta({ ref: 'HITypeEnum' })

export type HITypeEnum = z.infer<typeof HITypeEnumSchema>

export const ConsentManagerPatientIDSchema = z
  .object({
    id: z
      .string()
      .meta({ examples: ['hinapatel79@ndhm'] })
      .exactOptional(),
  })
  .meta({ ref: 'ConsentManagerPatientID' })

export type ConsentManagerPatientID = z.infer<typeof ConsentManagerPatientIDSchema>

export const PermissionSchema = z
  .object({
    accessMode: z.enum(['VIEW', 'STORE', 'QUERY', 'STREAM']),
    dataEraseAt: z.iso.datetime({ offset: true }),
    dateRange: z.object({
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
    }),
    frequency: z.object({
      repeats: z.int().exactOptional(),
      unit: z.enum(['HOUR', 'WEEK', 'DAY', 'MONTH', 'YEAR']).exactOptional(),
      value: z.int().exactOptional(),
    }),
  })
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const UsePurposeSchema = z
  .object({
    code: z.string().meta({ description: 'From the fixed set, documented at refUri' }),
    refUri: z.url().exactOptional(),
    text: z.string(),
  })
  .meta({ ref: 'UsePurpose' })

export type UsePurpose = z.infer<typeof UsePurposeSchema>

export const RequesterSchema = z
  .object({
    identifier: z
      .object({
        system: z
          .string()
          .meta({ examples: ['https://www.mciindia.org'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['REGNO'] })
          .exactOptional(),
        value: z
          .string()
          .meta({ examples: ['MH1001'] })
          .exactOptional(),
      })
      .exactOptional(),
    name: z.string().meta({ examples: ['Dr. Manju'] }),
  })
  .meta({ ref: 'Requester' })

export type Requester = z.infer<typeof RequesterSchema>

export const ConsentStatusSchema = z
  .enum(['GRANTED', 'EXPIRED', 'DENIED', 'REQUESTED', 'REVOKED'])
  .meta({ ref: 'ConsentStatus' })

export type ConsentStatus = z.infer<typeof ConsentStatusSchema>

export const ErrorSchema = z
  .object({
    code: z.union([z.literal(1000), z.literal(10001)]).exactOptional(),
    message: z.string().exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const RequestReferenceSchema = z
  .object({ requestId: z.uuid().meta({ description: 'the requestId that was passed' }) })
  .meta({ ref: 'RequestReference' })

export type RequestReference = z.infer<typeof RequestReferenceSchema>

export const ConsentArtefactResponseSchema = z
  .object({
    consent: z
      .object({
        consentDetail: z.object({
          careContexts: z.array(
            z.object({
              careContextReference: z.string().meta({ examples: ['Episode1'] }),
              patientReference: z.string().meta({ examples: ['hinapatel79@hospital'] }),
            }),
          ),
          consentId: z.uuid(),
          consentManager: z.intersection(OrganizationRepresentationSchema, z.any()),
          createdAt: z.iso.datetime({ offset: true }),
          hiTypes: z.array(HITypeEnumSchema),
          hip: z.intersection(OrganizationRepresentationSchema, z.any()),
          hiu: z.intersection(OrganizationRepresentationSchema, z.any()),
          patient: ConsentManagerPatientIDSchema,
          permission: PermissionSchema,
          purpose: UsePurposeSchema,
          requester: RequesterSchema.exactOptional(),
          schemaVersion: z.string().exactOptional(),
        }),
        signature: z
          .string()
          .meta({ examples: ['Signature of CM as defined in W3C standards; Base64 encoded'] }),
        status: ConsentStatusSchema,
      })
      .exactOptional(),
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'ConsentArtefactResponse' })

export type ConsentArtefactResponse = z.infer<typeof ConsentArtefactResponseSchema>

export const ConsentFetchRequestSchema = z
  .object({
    consentId: z.string(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'ConsentFetchRequest' })

export type ConsentFetchRequest = z.infer<typeof ConsentFetchRequestSchema>

export const ConsentRequestSchema = z
  .object({
    consent: z
      .looseObject({
        careContexts: z.array(CareContextDefinitionSchema).exactOptional(),
        hiTypes: z.array(HITypeEnumSchema),
        hip: z.intersection(OrganizationRepresentationSchema, z.any()).exactOptional(),
        hiu: z.intersection(OrganizationRepresentationSchema, z.any()),
        patient: z.intersection(ConsentManagerPatientIDSchema, z.any()),
        permission: PermissionSchema,
        purpose: UsePurposeSchema,
        requester: RequesterSchema,
      })
      .refine((val) => ['consentNotificationUrl'].every((key) => key in val)),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request.',
        examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'ConsentRequest' })

export type ConsentRequest = z.infer<typeof ConsentRequestSchema>

export const ConsentRequestInitResponseSchema = z
  .object({
    consentRequest: z
      .object({
        id: z
          .uuid()
          .meta({
            description: 'id of the consent-request created',
            examples: ['f29f0e59-8388-4698-9fe6-05db67aeac46'],
          }),
      })
      .exactOptional(),
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'ConsentRequestInitResponse' })

export type ConsentRequestInitResponse = z.infer<typeof ConsentRequestInitResponseSchema>

export const ConsentRequestStatusRequestSchema = z
  .object({
    consentRequestId: z.string(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'ConsentRequestStatusRequest' })

export type ConsentRequestStatusRequest = z.infer<typeof ConsentRequestStatusRequestSchema>

export const EndpointSchema = z
  .object({
    address: z.string().exactOptional(),
    connectionType: z.string().exactOptional(),
    use: z.string().exactOptional(),
  })
  .meta({ ref: 'Endpoint' })

export type Endpoint = z.infer<typeof EndpointSchema>

export const ErrorResponseSchema = z
  .object({ error: ErrorSchema.exactOptional() })
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const EventCategoryDetailSchema = z
  .object({ careContext: CareContextDefinitionSchema, hiTypes: z.array(HITypeEnumSchema) })
  .meta({ ref: 'EventCategoryDetail' })

export type EventCategoryDetail = z.infer<typeof EventCategoryDetailSchema>

export const OrganizationReferenceSchema = z
  .object({ id: z.string() })
  .meta({ ref: 'OrganizationReference' })

export type OrganizationReference = z.infer<typeof OrganizationReferenceSchema>

export const HIPConsentNotificationSchema = z
  .object({
    notification: z.object({
      consentDetail: z.object({
        careContexts: z.array(
          z.object({
            careContextReference: z.string().meta({ examples: ['Episode1'] }),
            patientReference: z.string().meta({ examples: ['hinapatel79@hospital'] }),
          }),
        ),
        consentId: z.uuid(),
        consentManager: z.intersection(OrganizationReferenceSchema, z.any()),
        createdAt: z.iso.datetime({ offset: true }),
        hiTypes: z.array(HITypeEnumSchema),
        hip: z.intersection(OrganizationRepresentationSchema, z.any()),
        patient: ConsentManagerPatientIDSchema,
        permission: PermissionSchema,
        purpose: UsePurposeSchema,
        schemaVersion: z.string().exactOptional(),
      }),
      consentId: z.uuid(),
      signature: z
        .string()
        .meta({ examples: ['Signature of CM as defined in W3C standards; Base64 encoded'] }),
      status: ConsentStatusSchema,
    }),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'HIPConsentNotification' })

export type HIPConsentNotification = z.infer<typeof HIPConsentNotificationSchema>

export const HIPConsentNotificationResponseSchema = z
  .object({
    acknowledgement: ConsentAcknowledgementSchema.exactOptional(),
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'HIPConsentNotificationResponse' })

export type HIPConsentNotificationResponse = z.infer<typeof HIPConsentNotificationResponseSchema>

export const ConsentSchema = z.object({ id: z.string() }).meta({ ref: 'consent' })

export type Consent = z.infer<typeof ConsentSchema>

export const DateRangeSchema = z
  .object({ from: z.iso.datetime({ offset: true }), to: z.iso.datetime({ offset: true }) })
  .meta({ ref: 'dateRange' })

export type DateRange = z.infer<typeof DateRangeSchema>

export const KeyObjectSchema = z
  .object({
    expiry: z.iso.datetime({ offset: true }),
    keyValue: z.string(),
    parameters: z.string().meta({ examples: ['Curve25519/32byte random key'] }),
  })
  .meta({ ref: 'keyObject' })

export type KeyObject = z.infer<typeof KeyObjectSchema>

export const KeyMaterialSchema = z
  .object({
    cryptoAlg: z.string().meta({ examples: ['ECDH'] }),
    curve: z.string().meta({ examples: ['Curve25519'] }),
    dhPublicKey: KeyObjectSchema,
    nonce: z.string().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
  })
  .meta({ ref: 'keyMaterial' })

export type KeyMaterial = z.infer<typeof KeyMaterialSchema>

export const UuidSchemaSchema = z
  .uuid()
  .meta({ examples: ['a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d'] })
  .meta({ ref: 'UuidSchema' })

export type UuidSchema = z.infer<typeof UuidSchemaSchema>

export const HIPHIRequestSchema = z
  .object({
    hiRequest: z.object({
      consent: ConsentSchema,
      dataPushUrl: z.string(),
      dateRange: DateRangeSchema,
      keyMaterial: KeyMaterialSchema,
    }),
    requestId: UuidSchemaSchema,
    timestamp: TimestampSchemaSchema,
    transactionId: UuidSchemaSchema,
  })
  .meta({ ref: 'HIPHIRequest' })

export type HIPHIRequest = z.infer<typeof HIPHIRequestSchema>

export const HIPHealthInformationRequestAcknowledgementSchema = z
  .object({
    error: ErrorSchema.exactOptional(),
    hiRequest: z
      .object({ sessionStatus: z.literal('ACKNOWLEDGED'), transactionId: z.uuid() })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'HIPHealthInformationRequestAcknowledgement' })

export type HIPHealthInformationRequestAcknowledgement = z.infer<
  typeof HIPHealthInformationRequestAcknowledgementSchema
>

export const HIRequestSchema = z
  .object({
    hiRequest: z.object({
      consent: ConsentSchema,
      dataPushUrl: z.string(),
      dateRange: DateRangeSchema,
      keyMaterial: KeyMaterialSchema,
    }),
    requestId: UuidSchemaSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'HIRequest' })

export type HIRequest = z.infer<typeof HIRequestSchema>

export const HIUConsentNotificationEventSchema = z
  .object({
    notification: z.object({
      consentArtefacts: z
        .array(ConsentArtefactReferenceSchema)
        .meta({
          description:
            'if the status is GRANTED or REVOKED, then the consentArtefact references (Ids) must be specified.',
        })
        .exactOptional(),
      consentRequestId: z.string().meta({ examples: ['<consent-request-id>'] }),
      status: ConsentStatusSchema,
    }),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'HIUConsentNotificationEvent' })

export type HIUConsentNotificationEvent = z.infer<typeof HIUConsentNotificationEventSchema>

export const HIUConsentNotificationResponseSchema = z
  .object({
    acknowledgement: z.array(ConsentAcknowledgementSchema).exactOptional(),
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'HIUConsentNotificationResponse' })

export type HIUConsentNotificationResponse = z.infer<typeof HIUConsentNotificationResponseSchema>

export const HIUConsentRequestStatusSchema = z
  .object({
    consentRequest: z
      .object({
        consentArtefacts: z.array(ConsentArtefactReferenceSchema).exactOptional(),
        id: z.string().meta({ examples: ['<consent-request-id>'] }),
        status: ConsentStatusSchema,
      })
      .exactOptional(),
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'HIUConsentRequestStatus' })

export type HIUConsentRequestStatus = z.infer<typeof HIUConsentRequestStatusSchema>

export const HIUHealthInformationRequestResponseSchema = z
  .object({
    error: ErrorSchema.exactOptional(),
    hiRequest: z
      .object({
        sessionStatus: z.enum(['REQUESTED', 'ACKNOWLEDGED']),
        transactionId: UuidSchemaSchema,
      })
      .exactOptional(),
    requestId: UuidSchemaSchema,
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'HIUHealthInformationRequestResponse' })

export type HIUHealthInformationRequestResponse = z.infer<
  typeof HIUHealthInformationRequestResponseSchema
>

export const SubscriptionCategorySchema = z.literal('LINK').meta({ ref: 'SubscriptionCategory' })

export type SubscriptionCategory = z.infer<typeof SubscriptionCategorySchema>

export const SubscriptionPeriodSchema = z
  .object({ from: z.iso.datetime({ offset: true }), to: z.iso.datetime({ offset: true }) })
  .meta({ ref: 'SubscriptionPeriod' })

export type SubscriptionPeriod = z.infer<typeof SubscriptionPeriodSchema>

export const HIUSubscriptionContextSchema = z
  .object({
    categories: z.array(SubscriptionCategorySchema),
    hip: OrganizationRepresentationSchema.exactOptional(),
    period: SubscriptionPeriodSchema,
  })
  .meta({ ref: 'HIUSubscriptionContext' })

export type HIUSubscriptionContext = z.infer<typeof HIUSubscriptionContextSchema>

export const HIUSubscriptionSchema = z
  .object({
    hiu: OrganizationRepresentationSchema,
    id: z.string().meta({ examples: ['subscription Id'] }),
    patient: ConsentManagerPatientIDSchema,
    sources: z.array(HIUSubscriptionContextSchema),
  })
  .meta({ ref: 'HIUSubscription' })

export type HIUSubscription = z.infer<typeof HIUSubscriptionSchema>

export const HIUSubscriptionEventContentSchema = z
  .object({
    context: z.array(EventCategoryDetailSchema),
    hip: OrganizationRepresentationSchema,
    patient: ConsentManagerPatientIDSchema,
  })
  .meta({ ref: 'HIUSubscriptionEventContent' })

export type HIUSubscriptionEventContent = z.infer<typeof HIUSubscriptionEventContentSchema>

export const HIUSubscriptionNotificationSchema = z
  .object({
    event: z.object({
      category: SubscriptionCategorySchema,
      content: HIUSubscriptionEventContentSchema,
      id: UuidSchemaSchema,
      published: TimestampSchemaSchema,
      subscriptionId: z.string().meta({ examples: ['subscription Id'] }),
    }),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'HIUSubscriptionNotification' })

export type HIUSubscriptionNotification = z.infer<typeof HIUSubscriptionNotificationSchema>

export const HIUSubscriptionNotificationAcknowledgmentSchema = z
  .object({
    acknowledgement: z
      .object({
        eventId: z.string().meta({ examples: ['subscription event Id'] }),
        status: z.literal('OK'),
      })
      .exactOptional(),
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'HIUSubscriptionNotificationAcknowledgment' })

export type HIUSubscriptionNotificationAcknowledgment = z.infer<
  typeof HIUSubscriptionNotificationAcknowledgmentSchema
>

export const HIUSubscriptionRequestNotificationAcknowledgementSchema = z
  .object({
    acknowledgement: z
      .object({
        status: z.literal('OK'),
        subscriptionRequestId: z.string().meta({ examples: ['subscription Id'] }),
      })
      .exactOptional(),
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'HIUSubscriptionRequestNotificationAcknowledgement' })

export type HIUSubscriptionRequestNotificationAcknowledgement = z.infer<
  typeof HIUSubscriptionRequestNotificationAcknowledgementSchema
>

export const HIUSubscriptionRequestReceiptSchema = z
  .object({
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    subscriptionRequest: z
      .object({
        id: z
          .uuid()
          .meta({
            description: 'id of the consent-request created',
            examples: ['f29f0e59-8388-4698-9fe6-05db67aeac46'],
          }),
      })
      .exactOptional(),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'HIUSubscriptionRequestReceipt' })

export type HIUSubscriptionRequestReceipt = z.infer<typeof HIUSubscriptionRequestReceiptSchema>

export const HealthInformationNotificationSchema = z
  .object({
    notification: z.object({
      consentId: UuidSchemaSchema,
      doneAt: z.iso.datetime({ offset: true }),
      notifier: z.object({
        id: z.string().meta({ examples: ['tmh'] }),
        type: z.enum(['HIU', 'HIP']),
      }),
      statusNotification: z.object({
        hipId: z.string().meta({ examples: ['max'] }),
        sessionStatus: z.enum(['TRANSFERRED', 'FAILED']),
        statusResponses: z
          .array(
            z.object({
              careContextReference: z.string(),
              description: z.string().exactOptional(),
              hiStatus: z.enum(['DELIVERED', 'OK', 'ERRORED']).meta({ examples: ['OK'] }),
            }),
          )
          .exactOptional(),
      }),
      transactionId: UuidSchemaSchema,
    }),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request.',
        examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'HealthInformationNotification' })

export type HealthInformationNotification = z.infer<typeof HealthInformationNotificationSchema>

export const HeartbeatResponseSchema = z
  .object({
    error: ErrorSchema.exactOptional(),
    status: z.enum(['UP', 'DOWN']).exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'HeartbeatResponse' })

export type HeartbeatResponse = z.infer<typeof HeartbeatResponseSchema>

export const IdentifierTypeSchema = z
  .enum(['MOBILE', 'MR', 'NDHM_HEALTH_NUMBER', 'HEALTH_ID'])
  .meta({ ref: 'IdentifierType' })

export type IdentifierType = z.infer<typeof IdentifierTypeSchema>

export const IdentifierSchema = z
  .object({
    type: IdentifierTypeSchema.exactOptional(),
    value: z
      .string()
      .meta({ examples: ['+919800083232'] })
      .exactOptional(),
  })
  .meta({ ref: 'Identifier' })

export type Identifier = z.infer<typeof IdentifierSchema>

export const LinkConfirmationRequestSchema = z
  .object({
    confirmation: z.object({ linkRefNumber: z.string(), token: z.string() }),
    requestId: z.uuid(),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'LinkConfirmationRequest' })

export type LinkConfirmationRequest = z.infer<typeof LinkConfirmationRequestSchema>

export const MetaSchema = z
  .looseObject({
    communicationExpiry: z
      .string()
      .meta({ examples: ['2019-12-30T12:01:55Z'] })
      .exactOptional(),
    communicationHint: z.string().exactOptional(),
    communicationMedium: z.enum(['MOBILE', 'EMAIL']).exactOptional(),
  })
  .refine((val) => ['mode', 'value'].every((key) => key in val))
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const OpenIdConfigurationSchema = z
  .object({
    jwks_uri: z
      .url()
      .meta({ examples: ['https://ndhm-gateway/certs'] })
      .exactOptional(),
  })
  .meta({ ref: 'OpenIdConfiguration' })

export type OpenIdConfiguration = z.infer<typeof OpenIdConfigurationSchema>

export const PatientAddressSchema = z
  .object({
    district: z.string().exactOptional(),
    line: z.string().exactOptional(),
    pincode: z.string().exactOptional(),
    state: z.string().exactOptional(),
  })
  .meta({ ref: 'PatientAddress' })

export type PatientAddress = z.infer<typeof PatientAddressSchema>

export const PatientGenderSchema = z.enum(['M', 'F', 'O', 'U']).meta({ ref: 'PatientGender' })

export type PatientGender = z.infer<typeof PatientGenderSchema>

export const PatientDemographicSchema = z
  .object({
    dateOfBirth: z
      .string()
      .meta({ description: 'date of birth in YYYY-MM-DD format.', examples: ['1972-02-29'] }),
    gender: PatientGenderSchema,
    identifier: AuthConfirmIdentifierSchema.exactOptional(),
    name: z.string().meta({ examples: ['janki das'] }),
  })
  .meta({
    description:
      'Demographic details are only required for demographic auth at this point. Demographic details must be same as registered',
  })
  .meta({ ref: 'PatientDemographic' })

export type PatientDemographic = z.infer<typeof PatientDemographicSchema>

export const PatientAuthConfirmRequestSchema = z
  .object({
    credential: z
      .object({
        authCode: z.string().exactOptional(),
        demographic: PatientDemographicSchema.exactOptional(),
      })
      .meta({
        description:
          'note, demographic details are only required for demographic auth at this point.',
      }),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
    transactionId: z.string(),
  })
  .meta({ ref: 'PatientAuthConfirmRequest' })

export type PatientAuthConfirmRequest = z.infer<typeof PatientAuthConfirmRequestSchema>

export const PatientDemographicResponseSchema = z
  .object({
    address: PatientAddressSchema.exactOptional(),
    gender: PatientGenderSchema,
    id: z
      .string()
      .meta({
        description: 'PHR Identifier of patient at consent manager',
        examples: ['<patient-id>@<consent-manager-id>'],
      }),
    identifiers: z.array(IdentifierSchema).exactOptional(),
    name: z.string().meta({ examples: ['Hina Patel'] }),
    yearOfBirth: z.int().meta({ examples: [2000] }),
  })
  .meta({ ref: 'PatientDemographicResponse' })

export type PatientDemographicResponse = z.infer<typeof PatientDemographicResponseSchema>

export const PatientAuthConfirmResponseSchema = z
  .object({
    auth: z
      .object({
        accessToken: z
          .string()
          .meta({ description: 'access token for initialization of subsequent action.' })
          .exactOptional(),
        patient: PatientDemographicResponseSchema.exactOptional(),
        validity: AccessTokenValiditySchema.exactOptional(),
      })
      .meta({
        description:
          'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
      })
      .exactOptional(),
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'PatientAuthConfirmResponse' })

export type PatientAuthConfirmResponse = z.infer<typeof PatientAuthConfirmResponseSchema>

export const PatientAuthInitRequestSchema = z
  .object({
    query: z.object({
      authMode: AuthenticationModeSchema.exactOptional(),
      id: z
        .string()
        .meta({
          description: 'id  of the patient understood by the CM',
          examples: ['hinapatel@ndhm'],
        }),
      purpose: PatientAuthPurposeSchema,
      requester: PatientAuthRequesterSchema,
    }),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'PatientAuthInitRequest' })

export type PatientAuthInitRequest = z.infer<typeof PatientAuthInitRequestSchema>

export const PatientAuthInitResponseSchema = z
  .object({
    auth: z
      .object({
        meta: AuthMetaSchema.exactOptional(),
        mode: AuthenticationModeSchema,
        transactionId: z.string(),
      })
      .exactOptional(),
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'PatientAuthInitResponse' })

export type PatientAuthInitResponse = z.infer<typeof PatientAuthInitResponseSchema>

export const PatientAuthModeQueryRequestSchema = z
  .object({
    query: z.object({
      id: z.string().meta({ examples: ['hinapatel79@ndhm'] }),
      purpose: PatientAuthPurposeSchema,
      requester: z.object({
        id: z.string().meta({ examples: ['100005'] }),
        type: z.enum(['HIP', 'HIU']),
      }),
    }),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'PatientAuthModeQueryRequest' })

export type PatientAuthModeQueryRequest = z.infer<typeof PatientAuthModeQueryRequestSchema>

export const PatientAuthModeQueryResponseSchema = z
  .object({
    auth: z
      .object({ modes: z.array(AuthenticationModeSchema), purpose: PatientAuthPurposeSchema })
      .exactOptional(),
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'PatientAuthModeQueryResponse' })

export type PatientAuthModeQueryResponse = z.infer<typeof PatientAuthModeQueryResponseSchema>

export const PatientAuthNotificationSchema = z
  .looseObject({
    auth: z
      .object({
        accessToken: z
          .string()
          .meta({ description: 'access token for initialization of subsequent action.' })
          .exactOptional(),
        patient: PatientDemographicResponseSchema.exactOptional(),
        status: z.enum(['GRANTED', 'DENIED']),
        transactionId: z.string().meta({ description: 'transaction id for auth session' }),
        validity: AccessTokenValiditySchema.exactOptional(),
      })
      .meta({
        description:
          'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
      })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .refine((val) => ['transactionId'].every((key) => key in val))
  .meta({ ref: 'PatientAuthNotification' })

export type PatientAuthNotification = z.infer<typeof PatientAuthNotificationSchema>

export const PatientAuthNotificationAcknowledgementSchema = z
  .object({
    acknowledgement: z.object({ status: z.literal('OK') }).exactOptional(),
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'PatientAuthNotificationAcknowledgement' })

export type PatientAuthNotificationAcknowledgement = z.infer<
  typeof PatientAuthNotificationAcknowledgementSchema
>

export const PatientCareContextLinkSchema = z
  .object({
    accessToken: z
      .string()
      .meta({
        description: 'AccessToken fetched in the user auth process for the purpose specified',
      }),
    patient: z.object({
      careContexts: z.array(CareContextRepresentationSchema),
      display: z.string(),
      referenceNumber: z
        .string()
        .meta({ description: 'patient reference id at HIP', examples: ['TMH-PUID-001'] }),
    }),
  })
  .meta({ ref: 'PatientCareContextLink' })

export type PatientCareContextLink = z.infer<typeof PatientCareContextLinkSchema>

export const PatientCareContextLinkRequestSchema = z
  .object({
    link: PatientCareContextLinkSchema,
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'PatientCareContextLinkRequest' })

export type PatientCareContextLinkRequest = z.infer<typeof PatientCareContextLinkRequestSchema>

export const PatientCareContextLinkResponseSchema = z
  .object({
    acknowledgement: z.object({ status: z.literal('SUCCESS') }).exactOptional(),
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'PatientCareContextLinkResponse' })

export type PatientCareContextLinkResponse = z.infer<typeof PatientCareContextLinkResponseSchema>

export const PatientDiscoveryRequestSchema = z
  .object({
    patient: z.object({
      gender: PatientGenderSchema,
      id: z
        .string()
        .meta({
          description: 'Identifier of patient at consent manager',
          examples: ['<patient-id>@<consent-manager-id>'],
        }),
      name: z.string().meta({ examples: ['chandler bing'] }),
      unverifiedIdentifiers: z.array(IdentifierSchema).exactOptional(),
      verifiedIdentifiers: z.array(IdentifierSchema),
      yearOfBirth: z.int().meta({ examples: [2000] }),
    }),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request.',
        examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
      }),
    timestamp: TimestampSchemaSchema,
    transactionId: z
      .uuid()
      .meta({
        description: 'correlation-Id for patient discovery and subsequent care context linkage',
      }),
  })
  .meta({ ref: 'PatientDiscoveryRequest' })

export type PatientDiscoveryRequest = z.infer<typeof PatientDiscoveryRequestSchema>

export const PatientRepresentationSchema = z
  .object({
    careContexts: z.array(CareContextRepresentationSchema).exactOptional(),
    display: z.string(),
    matchedBy: z.array(IdentifierTypeSchema).exactOptional(),
    referenceNumber: z.string(),
  })
  .meta({ ref: 'PatientRepresentation' })

export type PatientRepresentation = z.infer<typeof PatientRepresentationSchema>

export const PatientDiscoveryResultSchema = z
  .object({
    error: ErrorSchema.exactOptional(),
    patient: PatientRepresentationSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
    transactionId: z.uuid(),
  })
  .meta({ ref: 'PatientDiscoveryResult' })

export type PatientDiscoveryResult = z.infer<typeof PatientDiscoveryResultSchema>

export const PatientIdentificationRequestSchema = z
  .object({
    query: z.object({
      patient: z.object({
        id: z
          .string()
          .meta({ examples: ['hinapatel79@ndhm'] })
          .exactOptional(),
      }),
      requester: z.object({
        id: z
          .string()
          .meta({ examples: [100005] })
          .exactOptional(),
        type: z.enum(['HIU', 'HIP']).exactOptional(),
      }),
    }),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'PatientIdentificationRequest' })

export type PatientIdentificationRequest = z.infer<typeof PatientIdentificationRequestSchema>

export const PatientIdentificationResponseSchema = z
  .object({
    error: ErrorSchema.exactOptional(),
    patient: z
      .object({
        id: z.string().meta({ examples: ['hinapatel79@ndhm'] }),
        name: z.string().meta({ examples: ['Hina Patel'] }),
      })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'PatientIdentificationResponse' })

export type PatientIdentificationResponse = z.infer<typeof PatientIdentificationResponseSchema>

export const PatientLinkReferenceRequestSchema = z
  .object({
    patient: z.object({
      careContexts: z.array(CareContextSchema),
      id: z
        .string()
        .meta({
          description: 'Identifier of patient at consent manager',
          examples: ['hinapatel79@ndhm'],
        }),
      referenceNumber: z.string().meta({ examples: ['TMH-PUID-001'] }),
    }),
    requestId: z.uuid(),
    timestamp: TimestampSchemaSchema,
    transactionId: z.uuid(),
  })
  .meta({ ref: 'PatientLinkReferenceRequest' })

export type PatientLinkReferenceRequest = z.infer<typeof PatientLinkReferenceRequestSchema>

export const PatientLinkReferenceResultSchema = z
  .object({
    error: ErrorSchema.exactOptional(),
    link: z
      .object({
        authenticationType: z.enum(['DIRECT', 'MEDIATED']),
        meta: MetaSchema.exactOptional(),
        referenceNumber: z.string(),
      })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
    transactionId: UuidSchemaSchema,
  })
  .meta({ ref: 'PatientLinkReferenceResult' })

export type PatientLinkReferenceResult = z.infer<typeof PatientLinkReferenceResultSchema>

export const PatientLinkResultSchema = z
  .object({
    error: ErrorSchema.exactOptional(),
    patient: z
      .object({
        careContexts: z.array(CareContextRepresentationSchema),
        display: z.string(),
        referenceNumber: z.string(),
      })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'PatientLinkResult' })

export type PatientLinkResult = z.infer<typeof PatientLinkResultSchema>

export const PatientSMSNotifcationRequestSchema = z
  .object({
    notification: z.object({
      careContextInfo: z
        .string()
        .meta({
          description: 'Information about care context or visit for which the SMS is being sent.',
          examples: ['X-Ray on 22nd Dec'],
        }),
      deeplinkUrl: z
        .url()
        .meta({
          description:
            "A link pointing to digital health records of the patient. PHR App's deeplink will be sent in SMS if this field is not provided.",
          examples: ['https://link.to.health.records/ (Optional)'],
        })
        .exactOptional(),
      hip: z.object({
        id: z.string().meta({ description: 'Registered id of the HIP.', examples: ['HIP_001'] }),
        name: z
          .string()
          .meta({
            description:
              "Name of the HIP(Hospital). Hospital's name will be fetched from registry if not provided.",
            examples: ['Max Healthcare (Optional)'],
          })
          .exactOptional(),
      }),
      phoneNo: z
        .string()
        .meta({
          description: 'Phone number of the receiver with country code',
          examples: ['+91-9999999999'],
        }),
      receiverName: z
        .string()
        .meta({
          description:
            "Name of the reciever/patient. Receiver's name will not be sent if not provided.",
          examples: ['Ramesh Singh (Optional)'],
        })
        .exactOptional(),
    }),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'PatientSMSNotifcationRequest' })

export type PatientSMSNotifcationRequest = z.infer<typeof PatientSMSNotifcationRequestSchema>

export const PatientSMSNotifcationResponseSchema = z
  .object({
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    status: z.enum(['ACKNOWLEDGED', 'ERRORED']).exactOptional(),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'PatientSMSNotifcationResponse' })

export type PatientSMSNotifcationResponse = z.infer<typeof PatientSMSNotifcationResponseSchema>

export const ServiceRoleSchema = z
  .enum(['HIP', 'HIU', 'HIP_AND_HIU', 'HEALTH_LOCKER'])
  .meta({ ref: 'ServiceRole' })

export type ServiceRole = z.infer<typeof ServiceRoleSchema>

export const ServiceProfileResponseSchema = z
  .object({
    active: z.boolean().exactOptional(),
    endpoints: z.array(EndpointSchema).exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: ServiceRoleSchema.exactOptional(),
  })
  .meta({ ref: 'ServiceProfileResponse' })

export type ServiceProfileResponse = z.infer<typeof ServiceProfileResponseSchema>

export const SessionRequestSchema = z
  .object({
    clientId: z.string(),
    clientSecret: z.string(),
    grantType: z.enum(['client_credentials', 'refresh_token']),
    refreshToken: z.string().exactOptional(),
  })
  .meta({ ref: 'SessionRequest' })

export type SessionRequest = z.infer<typeof SessionRequestSchema>

export const SessionResponseSchema = z
  .object({
    accessToken: z
      .string()
      .meta({
        examples: [
          'eyJhbGciOiJSUzI1Ni.IsInR5cCIgOiAiSldUIiwia2lkIiA6ICJrVVp.2MXJQMjRyYXN1UW9wU2lWbkdZQUZIVFowYVZGVWpYNXFLMnNibTk0In0',
        ],
      })
      .exactOptional(),
    expiresIn: z
      .int()
      .meta({ description: 'In Minutes', examples: [1800] })
      .exactOptional(),
    refreshExpiresIn: z
      .int()
      .meta({ description: 'In Minutes', examples: [1800] })
      .exactOptional(),
    refreshToken: z
      .string()
      .meta({
        examples: [
          'eyJhbGciOiJSUzI1Ni.IsInR5cCIgOiAiSldUIiwia2lkIiA6ICJrVVp.2MXJQMjRyYXN1UW9wU2lWbkdZQUZIVFowYVZGVWpYNXFLMnNibTk0In0',
        ],
      })
      .exactOptional(),
    tokenType: z
      .string()
      .meta({ examples: ['bearer'] })
      .exactOptional(),
  })
  .meta({ ref: 'SessionResponse' })

export type SessionResponse = z.infer<typeof SessionResponseSchema>

export const ShareProfileAcknowledgementSchema = z
  .object({
    healthId: z.string().meta({ examples: ['<username>@<suffix>'] }),
    status: z.enum(['SUCCESS', 'FAILURE']),
  })
  .meta({ ref: 'ShareProfileAcknowledgement' })

export type ShareProfileAcknowledgement = z.infer<typeof ShareProfileAcknowledgementSchema>

export const ShareProfileRequestSchema = z
  .object({
    patient: z.object({
      hipCode: z
        .string()
        .meta({
          description: 'additional details about HIP retrieved after scanning QR.',
          examples: ['12345 (CounterId)'],
        })
        .exactOptional(),
      userDemographics: z.object({
        address: PatientAddressSchema.exactOptional(),
        dayOfBirth: z.int().exactOptional(),
        gender: PatientGenderSchema,
        healthId: z.string().meta({ examples: ['<username>@<suffix>'] }),
        healthIdNumber: z.string().meta({ examples: ['1111-1111-1111-11'] }),
        identifiers: z.array(IdentifierSchema).exactOptional(),
        monthOfBirth: z.int().exactOptional(),
        name: z.string().meta({ examples: ['Jane Doe'] }),
        yearOfBirth: z.int().meta({ examples: [2000] }),
      }),
    }),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request.',
        examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'ShareProfileRequest' })

export type ShareProfileRequest = z.infer<typeof ShareProfileRequestSchema>

export const ShareProfileResultSchema = z
  .object({
    acknowledgement: ShareProfileAcknowledgementSchema,
    error: ErrorSchema.exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    resp: RequestReferenceSchema,
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'ShareProfileResult' })

export type ShareProfileResult = z.infer<typeof ShareProfileResultSchema>

export const SubscriptionStatusSchema = z
  .enum(['GRANTED', 'DENIED'])
  .meta({ ref: 'SubscriptionStatus' })

export type SubscriptionStatus = z.infer<typeof SubscriptionStatusSchema>

export const SubscriptionApprovalNotificationSchema = z
  .object({
    notification: z.object({
      status: SubscriptionStatusSchema,
      subscription: HIUSubscriptionSchema.exactOptional(),
      subscriptionRequestId: z
        .string()
        .meta({ examples: ['request id of the subscription'] })
        .exactOptional(),
    }),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'SubscriptionApprovalNotification' })

export type SubscriptionApprovalNotification = z.infer<
  typeof SubscriptionApprovalNotificationSchema
>

export const SubscriptionRequestSchema = z
  .object({
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request.',
        examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
      }),
    subscription: z.object({
      categories: z.array(SubscriptionCategorySchema),
      hips: z.array(OrganizationRepresentationSchema).exactOptional(),
      hiu: OrganizationRepresentationSchema,
      patient: ConsentManagerPatientIDSchema,
      period: SubscriptionPeriodSchema,
      purpose: UsePurposeSchema,
    }),
    timestamp: TimestampSchemaSchema,
  })
  .meta({ ref: 'SubscriptionRequest' })

export type SubscriptionRequest = z.infer<typeof SubscriptionRequestSchema>

export const ConsentIdParamsSchema = resolver(z.uuid())
export const ConsentRequestIdParamsSchema = resolver(z.uuid())
export const LinkRefNumberParamsSchema = resolver(UuidSchemaSchema)
export const XCMIDParamsSchema = resolver(z.string())
export const XHIPIDParamsSchema = resolver(z.string())
export const XHIUIDParamsSchema = resolver(z.string())
export const AuthorizationParamsSchema = resolver(z.string())
export const ServiceIdParamsSchema = resolver(z.string())
