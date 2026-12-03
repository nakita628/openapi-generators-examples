import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddProfilePermissionResponseSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  ServiceLimitExceededExceptionSchema,
  ConflictExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServiceErrorExceptionSchema,
  GetSigningProfileResponseSchema,
  ListProfilePermissionsResponseSchema,
  ListSigningProfilesResponseSchema,
  SigningProfileStatusSchema,
  PutSigningProfileResponseSchema,
  CertificateArnSchema,
  IntegerSchema,
  ValidityTypeSchema,
  SigningConfigurationOverridesSchema,
  ImageFormatSchema,
  SigningParameterValueSchema,
  TagValueSchema,
  RemoveProfilePermissionResponseSchema,
} from '../components'

export const signingProfilesHandler = new Hono()
  .get(
    '/signing-profiles/:profileName/permissions',
    describeRoute({
      operationId: 'ListProfilePermissions',
      description: 'Lists the cross-account permissions associated with a signing profile.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListProfilePermissionsResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
      }),
    ),
    validator('query', z.object({ nextToken: z.string().exactOptional() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signing-profiles/:profileName/permissions',
    describeRoute({
      operationId: 'AddProfilePermission',
      description: 'Adds cross-account permissions to a signing profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AddProfilePermissionResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ServiceLimitExceededException',
          content: {
            'application/json': { schema: resolver(ServiceLimitExceededExceptionSchema) },
          },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '486': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        profileVersion: z
          .string()
          .regex(/^[a-zA-Z0-9]{10}$/)
          .length(10)
          .meta({ description: 'The version of the signing profile.' })
          .exactOptional(),
        action: z
          .string()
          .meta({
            description: 'The AWS Signer action permitted as part of cross-account permissions.',
          }),
        principal: z
          .string()
          .meta({
            description:
              'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
          }),
        revisionId: z
          .string()
          .meta({ description: 'A unique identifier for the current profile revision.' })
          .exactOptional(),
        statementId: z
          .string()
          .meta({ description: 'A unique identifier for the cross-account permission statement.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signing-profiles/:profileName',
    describeRoute({
      operationId: 'GetSigningProfile',
      description: 'Returns information on a specific signing profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSigningProfileResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
      }),
    ),
    validator(
      'query',
      z.object({
        profileOwner: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signing-profiles/:profileName',
    describeRoute({
      operationId: 'PutSigningProfile',
      description:
        'Creates a signing profile. A signing profile is a code signing template that can be used to carry out a pre-defined signing job. For more information, see <a href="http://docs.aws.amazon.com/signer/latest/developerguide/gs-profile.html">http://docs.aws.amazon.com/signer/latest/developerguide/gs-profile.html</a> ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PutSigningProfileResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        signingMaterial: z
          .object({
            certificateArn: z
              .intersection(
                CertificateArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The ACM certificate that is used to sign your code.' })
          .exactOptional(),
        signatureValidityPeriod: z
          .object({
            value: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: 'The numerical value of the time unit for signature validity.',
                  }),
              )
              .exactOptional(),
            type: z
              .intersection(
                ValidityTypeSchema,
                z.any().meta({ description: 'The time unit for signature validity.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The validity period for a signing job.' })
          .exactOptional(),
        platformId: z
          .string()
          .meta({ description: 'The ID of the signing platform to be created.' }),
        overrides: z
          .object({
            signingConfiguration: z
              .intersection(
                SigningConfigurationOverridesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
                  }),
              )
              .exactOptional(),
            signingImageFormat: z
              .intersection(
                ImageFormatSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Any overrides that are applied to the signing configuration of a code signing platform.',
          })
          .exactOptional(),
        signingParameters: z
          .record(z.string(), SigningParameterValueSchema)
          .meta({
            description:
              'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description: 'Tags to be associated with the signing profile that is being created.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signing-profiles/:profileName',
    describeRoute({
      operationId: 'CancelSigningProfile',
      description:
        'Changes the state of an <code>ACTIVE</code> signing profile to <code>CANCELED</code>. A canceled profile is still viewable with the <code>ListSigningProfiles</code> operation, but it cannot perform new signing jobs, and is deleted two years after cancelation.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signing-profiles',
    describeRoute({
      operationId: 'ListSigningProfiles',
      description:
        'Lists all available signing profiles in your AWS account. Returns only profiles with an <code>ACTIVE</code> status unless the <code>includeCanceled</code> request field is set to <code>true</code>. If additional jobs remain to be listed, code signing returns a <code>nextToken</code> value. Use this value in subsequent calls to <code>ListSigningJobs</code> to fetch the remaining values. You can continue calling <code>ListSigningJobs</code> with your <code>maxResults</code> parameter and with new values that code signing returns in the <code>nextToken</code> parameter until all of your signing jobs have been returned.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListSigningProfilesResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        includeCanceled: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        platformId: z.string().exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SigningProfileStatusSchema),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signing-profiles/:profileName/permissions/:statementId#revisionId',
    describeRoute({
      operationId: 'RemoveProfilePermission',
      description: 'Removes cross-account permissions from a signing profile.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(RemoveProfilePermissionResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        statementId: z.string(),
      }),
    ),
    validator('query', z.object({ revisionId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signing-profiles/:profileName/revoke',
    describeRoute({
      operationId: 'RevokeSigningProfile',
      description:
        'Changes the state of a signing profile to REVOKED. This indicates that signatures generated using the signing profile after an effective start date are no longer valid.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        profileVersion: z
          .string()
          .regex(/^[a-zA-Z0-9]{10}$/)
          .length(10)
          .meta({ description: 'The version of the signing profile to be revoked.' }),
        reason: z
          .string()
          .min(1)
          .max(500)
          .meta({ description: 'The reason for revoking a signing profile.' }),
        effectiveTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
