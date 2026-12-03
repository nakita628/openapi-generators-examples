import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ValueAsStringSchema = z.string().regex(/.*/).max(358400).meta({ ref: 'ValueAsString' })

export type ValueAsString = z.infer<typeof ValueAsStringSchema>

export const FeatureNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
  .min(1)
  .max(64)
  .meta({ ref: 'FeatureName' })

export type FeatureName = z.infer<typeof FeatureNameSchema>

export const FeatureValueSchema = z
  .object({
    FeatureName: z.intersection(
      FeatureNameSchema,
      z.any().meta({ description: 'The name of a feature that a feature value corresponds to.' }),
    ),
    ValueAsString: z.intersection(
      ValueAsStringSchema,
      z
        .any()
        .meta({
          description:
            'The value associated with a feature, in string format. Note that features types can be String, Integral, or Fractional. This value represents all three types as a string.',
        }),
    ),
  })
  .meta({ description: 'The value associated with a feature.' })
  .meta({ ref: 'FeatureValue' })

export type FeatureValue = z.infer<typeof FeatureValueSchema>

export const RecordSchema = z.array(FeatureValueSchema).min(1).meta({ ref: 'Record' })

export type Record = z.infer<typeof RecordSchema>

export const BatchGetRecordResultDetailSchema = z
  .object({
    FeatureGroupName: z.intersection(
      ValueAsStringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>FeatureGroupName</code> containing Records you retrieved in a batch.',
        }),
    ),
    RecordIdentifierValueAsString: z.intersection(
      ValueAsStringSchema,
      z.any().meta({ description: 'The value of the record identifier in string format.' }),
    ),
    Record: z.intersection(
      RecordSchema,
      z.any().meta({ description: 'The <code>Record</code> retrieved.' }),
    ),
  })
  .meta({ description: 'The output of Records that have been retrieved in a batch.' })
  .meta({ ref: 'BatchGetRecordResultDetail' })

export type BatchGetRecordResultDetail = z.infer<typeof BatchGetRecordResultDetailSchema>

export const BatchGetRecordResultDetailsSchema = z
  .array(BatchGetRecordResultDetailSchema)
  .min(0)
  .meta({ ref: 'BatchGetRecordResultDetails' })

export type BatchGetRecordResultDetails = z.infer<typeof BatchGetRecordResultDetailsSchema>

export const MessageSchema = z.string().max(2048).meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const BatchGetRecordErrorSchema = z
  .object({
    FeatureGroupName: z.intersection(
      ValueAsStringSchema,
      z.any().meta({ description: 'The name of the feature group that the record belongs to.' }),
    ),
    RecordIdentifierValueAsString: z.intersection(
      ValueAsStringSchema,
      z
        .any()
        .meta({
          description:
            'The value for the <code>RecordIdentifier</code> in string format of a Record from a <code>FeatureGroup</code> that is causing an error when attempting to be retrieved.',
        }),
    ),
    ErrorCode: z.intersection(
      ValueAsStringSchema,
      z
        .any()
        .meta({
          description:
            'The error code of an error that has occurred when attempting to retrieve a batch of Records. For more information on errors, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_feature_store_GetRecord.html#API_feature_store_GetRecord_Errors">Errors</a>.',
        }),
    ),
    ErrorMessage: z.intersection(
      MessageSchema,
      z
        .any()
        .meta({
          description:
            'The error message of an error that has occurred when attempting to retrieve a record in the batch.',
        }),
    ),
  })
  .meta({
    description: 'The error that has occurred when attempting to retrieve a batch of Records.',
  })
  .meta({ ref: 'BatchGetRecordError' })

export type BatchGetRecordError = z.infer<typeof BatchGetRecordErrorSchema>

export const BatchGetRecordErrorsSchema = z
  .array(BatchGetRecordErrorSchema)
  .min(0)
  .meta({ ref: 'BatchGetRecordErrors' })

export type BatchGetRecordErrors = z.infer<typeof BatchGetRecordErrorsSchema>

export const FeatureGroupNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
  .min(1)
  .max(64)
  .meta({ ref: 'FeatureGroupName' })

export type FeatureGroupName = z.infer<typeof FeatureGroupNameSchema>

export const RecordIdentifiersSchema = z
  .array(ValueAsStringSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'RecordIdentifiers' })

export type RecordIdentifiers = z.infer<typeof RecordIdentifiersSchema>

export const FeatureNamesSchema = z.array(FeatureNameSchema).min(1).meta({ ref: 'FeatureNames' })

export type FeatureNames = z.infer<typeof FeatureNamesSchema>

export const BatchGetRecordIdentifierSchema = z
  .object({
    FeatureGroupName: z.intersection(
      FeatureGroupNameSchema,
      z
        .any()
        .meta({
          description:
            'A <code>FeatureGroupName</code> containing Records you are retrieving in a batch.',
        }),
    ),
    RecordIdentifiersValueAsString: z.intersection(
      RecordIdentifiersSchema,
      z.any().meta({ description: 'The value for a list of record identifiers in string format.' }),
    ),
    FeatureNames: z
      .intersection(
        FeatureNamesSchema,
        z
          .any()
          .meta({
            description:
              'List of names of Features to be retrieved. If not specified, the latest value for all the Features are returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The identifier that identifies the batch of Records you are retrieving in a batch.',
  })
  .meta({ ref: 'BatchGetRecordIdentifier' })

export type BatchGetRecordIdentifier = z.infer<typeof BatchGetRecordIdentifierSchema>

export const UnprocessedIdentifiersSchema = z
  .array(BatchGetRecordIdentifierSchema)
  .min(0)
  .meta({ ref: 'UnprocessedIdentifiers' })

export type UnprocessedIdentifiers = z.infer<typeof UnprocessedIdentifiersSchema>

export const BatchGetRecordResponseSchema = z
  .object({
    Records: z.intersection(
      BatchGetRecordResultDetailsSchema,
      z.any().meta({ description: 'A list of Records you requested to be retrieved in batch.' }),
    ),
    Errors: z.intersection(
      BatchGetRecordErrorsSchema,
      z
        .any()
        .meta({
          description: 'A list of errors that have occurred when retrieving a batch of Records.',
        }),
    ),
    UnprocessedIdentifiers: z.intersection(
      UnprocessedIdentifiersSchema,
      z
        .any()
        .meta({
          description:
            'A unprocessed list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name.',
        }),
    ),
  })
  .meta({ ref: 'BatchGetRecordResponse' })

export type BatchGetRecordResponse = z.infer<typeof BatchGetRecordResponseSchema>

export const ValidationErrorSchema = z.any().meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const InternalFailureSchema = z.any().meta({ ref: 'InternalFailure' })

export type InternalFailure = z.infer<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = z.any().meta({ ref: 'ServiceUnavailable' })

export type ServiceUnavailable = z.infer<typeof ServiceUnavailableSchema>

export const AccessForbiddenSchema = z.any().meta({ ref: 'AccessForbidden' })

export type AccessForbidden = z.infer<typeof AccessForbiddenSchema>

export const TargetStoreSchema = z
  .enum(['OnlineStore', 'OfflineStore'])
  .meta({ ref: 'TargetStore' })

export type TargetStore = z.infer<typeof TargetStoreSchema>

export const GetRecordResponseSchema = z
  .object({
    Record: z
      .intersection(
        RecordSchema,
        z
          .any()
          .meta({ description: 'The record you requested. A list of <code>FeatureValues</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetRecordResponse' })

export type GetRecordResponse = z.infer<typeof GetRecordResponseSchema>

export const ResourceNotFoundSchema = z.any().meta({ ref: 'ResourceNotFound' })

export type ResourceNotFound = z.infer<typeof ResourceNotFoundSchema>

export const BatchGetRecordIdentifiersSchema = z
  .array(BatchGetRecordIdentifierSchema)
  .min(1)
  .max(10)
  .meta({ ref: 'BatchGetRecordIdentifiers' })

export type BatchGetRecordIdentifiers = z.infer<typeof BatchGetRecordIdentifiersSchema>

export const BatchGetRecordRequestSchema = z
  .object({
    Identifiers: z.intersection(
      BatchGetRecordIdentifiersSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
        }),
    ),
  })
  .meta({ ref: 'BatchGetRecordRequest' })

export type BatchGetRecordRequest = z.infer<typeof BatchGetRecordRequestSchema>

export const TargetStoresSchema = z
  .array(TargetStoreSchema)
  .min(1)
  .max(2)
  .meta({ ref: 'TargetStores' })

export type TargetStores = z.infer<typeof TargetStoresSchema>

export const DeletionModeSchema = z.enum(['SoftDelete', 'HardDelete']).meta({ ref: 'DeletionMode' })

export type DeletionMode = z.infer<typeof DeletionModeSchema>

export const DeleteRecordRequestSchema = z.object({}).meta({ ref: 'DeleteRecordRequest' })

export type DeleteRecordRequest = z.infer<typeof DeleteRecordRequestSchema>

export const GetRecordRequestSchema = z.object({}).meta({ ref: 'GetRecordRequest' })

export type GetRecordRequest = z.infer<typeof GetRecordRequestSchema>

export const PutRecordRequestSchema = z
  .object({
    Record: z.intersection(
      RecordSchema,
      z
        .any()
        .meta({
          description:
            '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
        }),
    ),
    TargetStores: z
      .intersection(
        TargetStoresSchema,
        z
          .any()
          .meta({
            description:
              "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutRecordRequest' })

export type PutRecordRequest = z.infer<typeof PutRecordRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
