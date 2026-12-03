import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ValueAsStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400)),
  v.metadata({ ref: 'ValueAsString' }),
)

export type ValueAsString = v.InferOutput<typeof ValueAsStringSchema>

export const FeatureNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
    v.minCodePoints(1),
    v.maxCodePoints(64),
  ),
  v.metadata({ ref: 'FeatureName' }),
)

export type FeatureName = v.InferOutput<typeof FeatureNameSchema>

export const FeatureValueSchema = v.pipe(
  v.pipe(
    v.object({
      FeatureName: v.intersect([
        FeatureNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of a feature that a feature value corresponds to.'),
        ),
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
  ),
  v.metadata({ ref: 'FeatureValue' }),
)

export type FeatureValue = v.InferOutput<typeof FeatureValueSchema>

export const RecordSchema = v.pipe(
  v.pipe(v.array(FeatureValueSchema), v.minLength(1)),
  v.metadata({ ref: 'Record' }),
)

export type Record = v.InferOutput<typeof RecordSchema>

export const BatchGetRecordResultDetailSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchGetRecordResultDetail' }),
)

export type BatchGetRecordResultDetail = v.InferOutput<typeof BatchGetRecordResultDetailSchema>

export const BatchGetRecordResultDetailsSchema = v.pipe(
  v.pipe(v.array(BatchGetRecordResultDetailSchema), v.minLength(0)),
  v.metadata({ ref: 'BatchGetRecordResultDetails' }),
)

export type BatchGetRecordResultDetails = v.InferOutput<typeof BatchGetRecordResultDetailsSchema>

export const MessageSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const BatchGetRecordErrorSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchGetRecordError' }),
)

export type BatchGetRecordError = v.InferOutput<typeof BatchGetRecordErrorSchema>

export const BatchGetRecordErrorsSchema = v.pipe(
  v.pipe(v.array(BatchGetRecordErrorSchema), v.minLength(0)),
  v.metadata({ ref: 'BatchGetRecordErrors' }),
)

export type BatchGetRecordErrors = v.InferOutput<typeof BatchGetRecordErrorsSchema>

export const FeatureGroupNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
    v.minCodePoints(1),
    v.maxCodePoints(64),
  ),
  v.metadata({ ref: 'FeatureGroupName' }),
)

export type FeatureGroupName = v.InferOutput<typeof FeatureGroupNameSchema>

export const RecordIdentifiersSchema = v.pipe(
  v.pipe(v.array(ValueAsStringSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'RecordIdentifiers' }),
)

export type RecordIdentifiers = v.InferOutput<typeof RecordIdentifiersSchema>

export const FeatureNamesSchema = v.pipe(
  v.pipe(v.array(FeatureNameSchema), v.minLength(1)),
  v.metadata({ ref: 'FeatureNames' }),
)

export type FeatureNames = v.InferOutput<typeof FeatureNamesSchema>

export const BatchGetRecordIdentifierSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchGetRecordIdentifier' }),
)

export type BatchGetRecordIdentifier = v.InferOutput<typeof BatchGetRecordIdentifierSchema>

export const UnprocessedIdentifiersSchema = v.pipe(
  v.pipe(v.array(BatchGetRecordIdentifierSchema), v.minLength(0)),
  v.metadata({ ref: 'UnprocessedIdentifiers' }),
)

export type UnprocessedIdentifiers = v.InferOutput<typeof UnprocessedIdentifiersSchema>

export const BatchGetRecordResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BatchGetRecordResponse' }),
)

export type BatchGetRecordResponse = v.InferOutput<typeof BatchGetRecordResponseSchema>

export const ValidationErrorSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationError' }))

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const InternalFailureSchema = v.pipe(v.any(), v.metadata({ ref: 'InternalFailure' }))

export type InternalFailure = v.InferOutput<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = v.pipe(v.any(), v.metadata({ ref: 'ServiceUnavailable' }))

export type ServiceUnavailable = v.InferOutput<typeof ServiceUnavailableSchema>

export const AccessForbiddenSchema = v.pipe(v.any(), v.metadata({ ref: 'AccessForbidden' }))

export type AccessForbidden = v.InferOutput<typeof AccessForbiddenSchema>

export const TargetStoreSchema = v.pipe(
  v.picklist(['OnlineStore', 'OfflineStore']),
  v.metadata({ ref: 'TargetStore' }),
)

export type TargetStore = v.InferOutput<typeof TargetStoreSchema>

export const GetRecordResponseSchema = v.pipe(
  v.partial(
    v.object({
      Record: v.intersect([
        RecordSchema,
        v.pipe(
          v.any(),
          v.description('The record you requested. A list of <code>FeatureValues</code>.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRecordResponse' }),
)

export type GetRecordResponse = v.InferOutput<typeof GetRecordResponseSchema>

export const ResourceNotFoundSchema = v.pipe(v.any(), v.metadata({ ref: 'ResourceNotFound' }))

export type ResourceNotFound = v.InferOutput<typeof ResourceNotFoundSchema>

export const BatchGetRecordIdentifiersSchema = v.pipe(
  v.pipe(v.array(BatchGetRecordIdentifierSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'BatchGetRecordIdentifiers' }),
)

export type BatchGetRecordIdentifiers = v.InferOutput<typeof BatchGetRecordIdentifiersSchema>

export const BatchGetRecordRequestSchema = v.pipe(
  v.object({
    Identifiers: v.intersect([
      BatchGetRecordIdentifiersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchGetRecordRequest' }),
)

export type BatchGetRecordRequest = v.InferOutput<typeof BatchGetRecordRequestSchema>

export const TargetStoresSchema = v.pipe(
  v.pipe(v.array(TargetStoreSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'TargetStores' }),
)

export type TargetStores = v.InferOutput<typeof TargetStoresSchema>

export const DeletionModeSchema = v.pipe(
  v.picklist(['SoftDelete', 'HardDelete']),
  v.metadata({ ref: 'DeletionMode' }),
)

export type DeletionMode = v.InferOutput<typeof DeletionModeSchema>

export const DeleteRecordRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteRecordRequest' }),
)

export type DeleteRecordRequest = v.InferOutput<typeof DeleteRecordRequestSchema>

export const GetRecordRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetRecordRequest' }),
)

export type GetRecordRequest = v.InferOutput<typeof GetRecordRequestSchema>

export const PutRecordRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PutRecordRequest' }),
)

export type PutRecordRequest = v.InferOutput<typeof PutRecordRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
