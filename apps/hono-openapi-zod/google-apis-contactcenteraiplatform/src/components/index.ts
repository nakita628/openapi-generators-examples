import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AdminUserSchema = z
  .object({
    familyName: z
      .string()
      .meta({ description: 'Optional. Last/family name of the first admin user.' })
      .exactOptional(),
    givenName: z
      .string()
      .meta({ description: 'Optional. First/given name of the first admin user.' })
      .exactOptional(),
  })
  .meta({ description: 'Message storing info about the first admin user. Next ID: 3' })
  .meta({ ref: 'AdminUser' })

export type AdminUser = z.infer<typeof AdminUserSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })
  .meta({ ref: 'CancelOperationRequest' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const InstanceConfigSchema = z
  .object({
    instanceSize: z
      .enum([
        'INSTANCE_SIZE_UNSPECIFIED',
        'STANDARD_SMALL',
        'STANDARD_MEDIUM',
        'STANDARD_LARGE',
        'STANDARD_XLARGE',
        'STANDARD_2XLARGE',
        'STANDARD_3XLARGE',
      ])
      .meta({ description: 'The instance size of this the instance configuration.' })
      .exactOptional(),
  })
  .meta({ description: 'Message storing the instance configuration.' })
  .meta({ ref: 'InstanceConfig' })

export type InstanceConfig = z.infer<typeof InstanceConfigSchema>

export const SAMLParamsSchema = z
  .object({
    certificate: z.string().meta({ description: 'SAML certificate' }).exactOptional(),
    entityId: z.string().meta({ description: 'Entity id URL' }).exactOptional(),
    ssoUri: z.string().meta({ description: 'Single sign-on URL' }).exactOptional(),
    userEmail: z
      .string()
      .meta({ description: 'Email address of the first admin users.' })
      .exactOptional(),
  })
  .meta({ description: 'Message storing SAML params to enable Google as IDP.' })
  .meta({ ref: 'SAMLParams' })

export type SAMLParams = z.infer<typeof SAMLParamsSchema>

export const URIsSchema = z
  .object({
    chatBotUri: z
      .string()
      .meta({ description: 'Chat Bot Uri of the ContactCenter' })
      .exactOptional(),
    mediaUri: z.string().meta({ description: 'Media Uri of the ContactCenter.' }).exactOptional(),
    rootUri: z.string().meta({ description: 'Root Uri of the ContactCenter.' }).exactOptional(),
    virtualAgentStreamingServiceUri: z
      .string()
      .meta({ description: 'Virtual Agent Streaming Service Uri of the ContactCenter.' })
      .exactOptional(),
  })
  .meta({ description: 'Message storing the URIs of the ContactCenter.' })
  .meta({ ref: 'URIs' })

export type URIs = z.infer<typeof URIsSchema>

export const ContactCenterSchema = z
  .object({
    adminUser: AdminUserSchema.meta({
      description: 'Optional. Info about the first admin user, such as given name and family name.',
    }).exactOptional(),
    ccaipManagedUsers: z
      .boolean()
      .meta({
        description:
          'Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. [Output only] Create time stamp', readOnly: true })
      .exactOptional(),
    customerDomainPrefix: z
      .string()
      .meta({
        description:
          'Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. A user friendly name for the ContactCenter.' })
      .exactOptional(),
    instanceConfig: InstanceConfigSchema.meta({
      description: 'The configuration of this instance, it is currently immutable once created.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels as key value pairs' })
      .exactOptional(),
    name: z.string().meta({ description: 'name of resource' }).exactOptional(),
    samlParams: SAMLParamsSchema.meta({
      description: 'Optional. Params that sets up Google as IdP.',
    }).exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'STATE_DEPLOYING',
        'STATE_DEPLOYED',
        'STATE_TERMINATING',
        'STATE_FAILED',
        'STATE_TERMINATING_FAILED',
        'STATE_TERMINATED',
      ])
      .meta({ description: 'Output only. The state of this contact center.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. [Output only] Update time stamp', readOnly: true })
      .exactOptional(),
    uris: URIsSchema.meta({
      description: 'Output only. URIs to access the deployed ContactCenters.',
      readOnly: true,
    }).exactOptional(),
    userEmail: z
      .string()
      .meta({ description: 'Optional. Email address of the first admin user.' })
      .exactOptional(),
  })
  .meta({ description: 'Message describing ContactCenter object Next ID: 14' })
  .meta({ ref: 'ContactCenter' })

export type ContactCenter = z.infer<typeof ContactCenterSchema>

export const ContactCenterQuotaSchema = z
  .object({
    contactCenterCountLimit: z
      .int32()
      .meta({ description: 'Reflects the count limit of contact centers on a billing account.' })
      .exactOptional(),
    contactCenterCountSum: z
      .int32()
      .meta({ description: 'Reflects the count sum of contact centers on a billing account.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a quota for contact centers.' })
  .meta({ ref: 'ContactCenterQuota' })

export type ContactCenterQuota = z.infer<typeof ContactCenterQuotaSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .meta({ ref: 'Empty' })

export type Empty = z.infer<typeof EmptySchema>

export const ListContactCentersResponseSchema = z
  .object({
    contactCenters: z
      .array(ContactCenterSchema)
      .meta({ description: 'The list of ContactCenter' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results the server should return.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Message for response to listing ContactCenters' })
  .meta({ ref: 'ListContactCentersResponse' })

export type ListContactCentersResponse = z.infer<typeof ListContactCentersResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud location.' })
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })
  .meta({ ref: 'ListLocationsResponse' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })
  .meta({ ref: 'Operation' })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })
  .meta({ ref: 'ListOperationsResponse' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    contactCenter: ContactCenterSchema.meta({
      description: 'Contact center information for this request',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    requestedCancellation: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })
  .meta({ ref: 'OperationMetadata' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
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
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
