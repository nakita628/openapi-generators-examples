import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ValueAsStringSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400))

export type ValueAsString = v.InferOutput<typeof ValueAsStringSchema>

export const FeatureNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type FeatureName = v.InferOutput<typeof FeatureNameSchema>

export const FeatureValueSchema = v.pipe(
  v.object({
    FeatureName: v.intersect([
      FeatureNameSchema,
      v.pipe(v.any(), v.description('The name of a feature that a feature value corresponds to.')),
    ]),
    ValueAsString: v.intersect([
      ValueAsStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value associated with a feature, in string format. Note that features types can be String, Integral, or Fractional. This value represents all three types as a string.',
        ),
      ),
    ]),
  }),
  v.description('The value associated with a feature.'),
)

export type FeatureValue = v.InferOutput<typeof FeatureValueSchema>

export const RecordSchema = v.pipe(v.array(FeatureValueSchema), v.minLength(1))

export type Record = v.InferOutput<typeof RecordSchema>

export const BatchGetRecordResultDetailSchema = v.pipe(
  v.object({
    FeatureGroupName: v.intersect([
      ValueAsStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>FeatureGroupName</code> containing Records you retrieved in a batch.',
        ),
      ),
    ]),
    RecordIdentifierValueAsString: v.intersect([
      ValueAsStringSchema,
      v.pipe(v.any(), v.description('The value of the record identifier in string format.')),
    ]),
    Record: v.intersect([
      RecordSchema,
      v.pipe(v.any(), v.description('The <code>Record</code> retrieved.')),
    ]),
  }),
  v.description('The output of Records that have been retrieved in a batch.'),
)

export type BatchGetRecordResultDetail = v.InferOutput<typeof BatchGetRecordResultDetailSchema>

export const BatchGetRecordResultDetailsSchema = v.pipe(
  v.array(BatchGetRecordResultDetailSchema),
  v.minLength(0),
)

export type BatchGetRecordResultDetails = v.InferOutput<typeof BatchGetRecordResultDetailsSchema>

export const MessageSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type Message = v.InferOutput<typeof MessageSchema>

export const BatchGetRecordErrorSchema = v.pipe(
  v.object({
    FeatureGroupName: v.intersect([
      ValueAsStringSchema,
      v.pipe(v.any(), v.description('The name of the feature group that the record belongs to.')),
    ]),
    RecordIdentifierValueAsString: v.intersect([
      ValueAsStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value for the <code>RecordIdentifier</code> in string format of a Record from a <code>FeatureGroup</code> that is causing an error when attempting to be retrieved.',
        ),
      ),
    ]),
    ErrorCode: v.intersect([
      ValueAsStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The error code of an error that has occurred when attempting to retrieve a batch of Records. For more information on errors, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_feature_store_GetRecord.html#API_feature_store_GetRecord_Errors">Errors</a>.',
        ),
      ),
    ]),
    ErrorMessage: v.intersect([
      MessageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The error message of an error that has occurred when attempting to retrieve a record in the batch.',
        ),
      ),
    ]),
  }),
  v.description('The error that has occurred when attempting to retrieve a batch of Records.'),
)

export type BatchGetRecordError = v.InferOutput<typeof BatchGetRecordErrorSchema>

export const BatchGetRecordErrorsSchema = v.pipe(v.array(BatchGetRecordErrorSchema), v.minLength(0))

export type BatchGetRecordErrors = v.InferOutput<typeof BatchGetRecordErrorsSchema>

export const FeatureGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type FeatureGroupName = v.InferOutput<typeof FeatureGroupNameSchema>

export const RecordIdentifiersSchema = v.pipe(
  v.array(ValueAsStringSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type RecordIdentifiers = v.InferOutput<typeof RecordIdentifiersSchema>

export const FeatureNamesSchema = v.pipe(v.array(FeatureNameSchema), v.minLength(1))

export type FeatureNames = v.InferOutput<typeof FeatureNamesSchema>

export const BatchGetRecordIdentifierSchema = v.pipe(
  v.object({
    FeatureGroupName: v.intersect([
      FeatureGroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>FeatureGroupName</code> containing Records you are retrieving in a batch.',
        ),
      ),
    ]),
    RecordIdentifiersValueAsString: v.intersect([
      RecordIdentifiersSchema,
      v.pipe(
        v.any(),
        v.description('The value for a list of record identifiers in string format.'),
      ),
    ]),
    FeatureNames: v.optional(
      v.intersect([
        FeatureNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of names of Features to be retrieved. If not specified, the latest value for all the Features are returned.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The identifier that identifies the batch of Records you are retrieving in a batch.',
  ),
)

export type BatchGetRecordIdentifier = v.InferOutput<typeof BatchGetRecordIdentifierSchema>

export const UnprocessedIdentifiersSchema = v.pipe(
  v.array(BatchGetRecordIdentifierSchema),
  v.minLength(0),
)

export type UnprocessedIdentifiers = v.InferOutput<typeof UnprocessedIdentifiersSchema>

export const BatchGetRecordResponseSchema = v.object({
  Records: v.intersect([
    BatchGetRecordResultDetailsSchema,
    v.pipe(v.any(), v.description('A list of Records you requested to be retrieved in batch.')),
  ]),
  Errors: v.intersect([
    BatchGetRecordErrorsSchema,
    v.pipe(
      v.any(),
      v.description('A list of errors that have occurred when retrieving a batch of Records.'),
    ),
  ]),
  UnprocessedIdentifiers: v.intersect([
    UnprocessedIdentifiersSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unprocessed list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name.',
      ),
    ),
  ]),
})

export type BatchGetRecordResponse = v.InferOutput<typeof BatchGetRecordResponseSchema>

export const ValidationErrorSchema = v.any()

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const InternalFailureSchema = v.any()

export type InternalFailure = v.InferOutput<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = v.any()

export type ServiceUnavailable = v.InferOutput<typeof ServiceUnavailableSchema>

export const AccessForbiddenSchema = v.any()

export type AccessForbidden = v.InferOutput<typeof AccessForbiddenSchema>

export const TargetStoreSchema = v.picklist(['OnlineStore', 'OfflineStore'])

export type TargetStore = v.InferOutput<typeof TargetStoreSchema>

export const GetRecordResponseSchema = v.partial(
  v.object({
    Record: v.intersect([
      RecordSchema,
      v.pipe(
        v.any(),
        v.description('The record you requested. A list of <code>FeatureValues</code>.'),
      ),
    ]),
  }),
)

export type GetRecordResponse = v.InferOutput<typeof GetRecordResponseSchema>

export const ResourceNotFoundSchema = v.any()

export type ResourceNotFound = v.InferOutput<typeof ResourceNotFoundSchema>

export const BatchGetRecordIdentifiersSchema = v.pipe(
  v.array(BatchGetRecordIdentifierSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type BatchGetRecordIdentifiers = v.InferOutput<typeof BatchGetRecordIdentifiersSchema>

export const BatchGetRecordRequestSchema = v.object({
  Identifiers: v.intersect([
    BatchGetRecordIdentifiersSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
      ),
    ),
  ]),
})

export type BatchGetRecordRequest = v.InferOutput<typeof BatchGetRecordRequestSchema>

export const TargetStoresSchema = v.pipe(v.array(TargetStoreSchema), v.minLength(1), v.maxLength(2))

export type TargetStores = v.InferOutput<typeof TargetStoresSchema>

export const DeletionModeSchema = v.picklist(['SoftDelete', 'HardDelete'])

export type DeletionMode = v.InferOutput<typeof DeletionModeSchema>

export const DeleteRecordRequestSchema = v.partial(v.object({}))

export type DeleteRecordRequest = v.InferOutput<typeof DeleteRecordRequestSchema>

export const GetRecordRequestSchema = v.partial(v.object({}))

export type GetRecordRequest = v.InferOutput<typeof GetRecordRequestSchema>

export const PutRecordRequestSchema = v.object({
  Record: v.intersect([
    RecordSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
      ),
    ),
  ]),
  TargetStores: v.optional(
    v.intersect([
      TargetStoresSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
        ),
      ),
    ]),
  ),
})

export type PutRecordRequest = v.InferOutput<typeof PutRecordRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postBatchGetRecordHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Identifiers: v.pipe(
      v.pipe(v.array(BatchGetRecordIdentifierSchema), v.minLength(1), v.maxLength(10)),
      v.description(
        'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
      ),
    ),
  }),
  response: BatchGetRecordResponseSchema,
})

export const deleteFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringEventTimeHandler =
  defineHandler({
    param: v.object({
      FeatureGroupName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
    }),
    query: v.object({
      RecordIdentifierValueAsString: v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400)),
      EventTime: v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400)),
      TargetStores: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TargetStoreSchema),
          v.minLength(1),
          v.maxLength(2),
        ),
      ),
      DeletionMode: v.optional(v.picklist(['SoftDelete', 'HardDelete'])),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  })

export const getFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringHandler = defineHandler({
  param: v.object({
    FeatureGroupName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.object({
    RecordIdentifierValueAsString: v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400)),
    FeatureName: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(FeatureNameSchema),
        v.minLength(1),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetRecordResponseSchema,
})

export const putFeatureGroupFeatureGroupNameHandler = defineHandler({
  param: v.object({
    FeatureGroupName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Record: v.pipe(
      v.pipe(v.array(FeatureValueSchema), v.minLength(1)),
      v.description(
        '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
      ),
    ),
    TargetStores: v.optional(
      v.pipe(
        v.pipe(v.array(TargetStoreSchema), v.minLength(1), v.maxLength(2)),
        v.description(
          "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
        ),
      ),
    ),
  }),
})
