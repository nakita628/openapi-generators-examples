import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ValueAsStringSchema = z.string().regex(/.*/).max(358400)

export type ValueAsString = z.infer<typeof ValueAsStringSchema>

export const FeatureNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
  .min(1)
  .max(64)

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

export type FeatureValue = z.infer<typeof FeatureValueSchema>

export const RecordSchema = z.array(FeatureValueSchema).min(1)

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

export type BatchGetRecordResultDetail = z.infer<typeof BatchGetRecordResultDetailSchema>

export const BatchGetRecordResultDetailsSchema = z.array(BatchGetRecordResultDetailSchema).min(0)

export type BatchGetRecordResultDetails = z.infer<typeof BatchGetRecordResultDetailsSchema>

export const MessageSchema = z.string().max(2048)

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

export type BatchGetRecordError = z.infer<typeof BatchGetRecordErrorSchema>

export const BatchGetRecordErrorsSchema = z.array(BatchGetRecordErrorSchema).min(0)

export type BatchGetRecordErrors = z.infer<typeof BatchGetRecordErrorsSchema>

export const FeatureGroupNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
  .min(1)
  .max(64)

export type FeatureGroupName = z.infer<typeof FeatureGroupNameSchema>

export const RecordIdentifiersSchema = z.array(ValueAsStringSchema).min(1).max(100)

export type RecordIdentifiers = z.infer<typeof RecordIdentifiersSchema>

export const FeatureNamesSchema = z.array(FeatureNameSchema).min(1)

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

export type BatchGetRecordIdentifier = z.infer<typeof BatchGetRecordIdentifierSchema>

export const UnprocessedIdentifiersSchema = z.array(BatchGetRecordIdentifierSchema).min(0)

export type UnprocessedIdentifiers = z.infer<typeof UnprocessedIdentifiersSchema>

export const BatchGetRecordResponseSchema = z.object({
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

export type BatchGetRecordResponse = z.infer<typeof BatchGetRecordResponseSchema>

export const ValidationErrorSchema = z.any()

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const InternalFailureSchema = z.any()

export type InternalFailure = z.infer<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = z.any()

export type ServiceUnavailable = z.infer<typeof ServiceUnavailableSchema>

export const AccessForbiddenSchema = z.any()

export type AccessForbidden = z.infer<typeof AccessForbiddenSchema>

export const TargetStoreSchema = z.enum(['OnlineStore', 'OfflineStore'])

export type TargetStore = z.infer<typeof TargetStoreSchema>

export const GetRecordResponseSchema = z.object({
  Record: z
    .intersection(
      RecordSchema,
      z
        .any()
        .meta({ description: 'The record you requested. A list of <code>FeatureValues</code>.' }),
    )
    .exactOptional(),
})

export type GetRecordResponse = z.infer<typeof GetRecordResponseSchema>

export const ResourceNotFoundSchema = z.any()

export type ResourceNotFound = z.infer<typeof ResourceNotFoundSchema>

export const BatchGetRecordIdentifiersSchema = z
  .array(BatchGetRecordIdentifierSchema)
  .min(1)
  .max(10)

export type BatchGetRecordIdentifiers = z.infer<typeof BatchGetRecordIdentifiersSchema>

export const BatchGetRecordRequestSchema = z.object({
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

export type BatchGetRecordRequest = z.infer<typeof BatchGetRecordRequestSchema>

export const TargetStoresSchema = z.array(TargetStoreSchema).min(1).max(2)

export type TargetStores = z.infer<typeof TargetStoresSchema>

export const DeletionModeSchema = z.enum(['SoftDelete', 'HardDelete'])

export type DeletionMode = z.infer<typeof DeletionModeSchema>

export const DeleteRecordRequestSchema = z.object({})

export type DeleteRecordRequest = z.infer<typeof DeleteRecordRequestSchema>

export const GetRecordRequestSchema = z.object({})

export type GetRecordRequest = z.infer<typeof GetRecordRequestSchema>

export const PutRecordRequestSchema = z.object({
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

export type PutRecordRequest = z.infer<typeof PutRecordRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postBatchGetRecordHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Identifiers: z
      .array(BatchGetRecordIdentifierSchema)
      .min(1)
      .max(10)
      .meta({
        description:
          'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
      }),
  }),
  response: BatchGetRecordResponseSchema,
})

export const deleteFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringEventTimeHandler =
  defineHandler({
    param: z.object({
      FeatureGroupName: z
        .string()
        .regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
        .min(1)
        .max(64),
    }),
    query: z.object({
      RecordIdentifierValueAsString: z.string().regex(/.*/).max(358400),
      EventTime: z.string().regex(/.*/).max(358400),
      TargetStores: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TargetStoreSchema).min(1).max(2),
        )
        .exactOptional(),
      DeletionMode: z.enum(['SoftDelete', 'HardDelete']).exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  })

export const getFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringHandler = defineHandler({
  param: z.object({
    FeatureGroupName: z
      .string()
      .regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
      .min(1)
      .max(64),
  }),
  query: z.object({
    RecordIdentifierValueAsString: z.string().regex(/.*/).max(358400),
    FeatureName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(FeatureNameSchema).min(1),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRecordResponseSchema,
})

export const putFeatureGroupFeatureGroupNameHandler = defineHandler({
  param: z.object({
    FeatureGroupName: z
      .string()
      .regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Record: z
      .array(FeatureValueSchema)
      .min(1)
      .meta({
        description:
          '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
      }),
    TargetStores: z
      .array(TargetStoreSchema)
      .min(1)
      .max(2)
      .meta({
        description:
          "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
      })
      .exactOptional(),
  }),
})
