import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ValueAsStringSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 358400 || ctx.mustBe('at most 358400 characters'))
  .configure({ ref: 'ValueAsString' })

export type ValueAsString = typeof ValueAsStringSchema.infer

export const FeatureNameSchema = type('string')
  .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'FeatureName' })

export type FeatureName = typeof FeatureNameSchema.infer

export const FeatureValueSchema = type({
  FeatureName: type(FeatureNameSchema).and(
    type('unknown').describe('The name of a feature that a feature value corresponds to.'),
  ),
  ValueAsString: type(ValueAsStringSchema).and(
    type('unknown').describe(
      'The value associated with a feature, in string format. Note that features types can be String, Integral, or Fractional. This value represents all three types as a string.',
    ),
  ),
})
  .describe('The value associated with a feature.')
  .configure({ ref: 'FeatureValue' })

export type FeatureValue = typeof FeatureValueSchema.infer

export const RecordSchema = type(type(FeatureValueSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'Record' })

export type Record = typeof RecordSchema.infer

export const BatchGetRecordResultDetailSchema = type({
  FeatureGroupName: type(ValueAsStringSchema).and(
    type('unknown').describe(
      'The <code>FeatureGroupName</code> containing Records you retrieved in a batch.',
    ),
  ),
  RecordIdentifierValueAsString: type(ValueAsStringSchema).and(
    type('unknown').describe('The value of the record identifier in string format.'),
  ),
  Record: type(RecordSchema).and(type('unknown').describe('The <code>Record</code> retrieved.')),
})
  .describe('The output of Records that have been retrieved in a batch.')
  .configure({ ref: 'BatchGetRecordResultDetail' })

export type BatchGetRecordResultDetail = typeof BatchGetRecordResultDetailSchema.infer

export const BatchGetRecordResultDetailsSchema = type(
  type(BatchGetRecordResultDetailSchema).array(),
)
  .and(type('unknown[] >= 0'))
  .configure({ ref: 'BatchGetRecordResultDetails' })

export type BatchGetRecordResultDetails = typeof BatchGetRecordResultDetailsSchema.infer

export const MessageSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const BatchGetRecordErrorSchema = type({
  FeatureGroupName: type(ValueAsStringSchema).and(
    type('unknown').describe('The name of the feature group that the record belongs to.'),
  ),
  RecordIdentifierValueAsString: type(ValueAsStringSchema).and(
    type('unknown').describe(
      'The value for the <code>RecordIdentifier</code> in string format of a Record from a <code>FeatureGroup</code> that is causing an error when attempting to be retrieved.',
    ),
  ),
  ErrorCode: type(ValueAsStringSchema).and(
    type('unknown').describe(
      'The error code of an error that has occurred when attempting to retrieve a batch of Records. For more information on errors, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_feature_store_GetRecord.html#API_feature_store_GetRecord_Errors">Errors</a>.',
    ),
  ),
  ErrorMessage: type(MessageSchema).and(
    type('unknown').describe(
      'The error message of an error that has occurred when attempting to retrieve a record in the batch.',
    ),
  ),
})
  .describe('The error that has occurred when attempting to retrieve a batch of Records.')
  .configure({ ref: 'BatchGetRecordError' })

export type BatchGetRecordError = typeof BatchGetRecordErrorSchema.infer

export const BatchGetRecordErrorsSchema = type(type(BatchGetRecordErrorSchema).array())
  .and(type('unknown[] >= 0'))
  .configure({ ref: 'BatchGetRecordErrors' })

export type BatchGetRecordErrors = typeof BatchGetRecordErrorsSchema.infer

export const FeatureGroupNameSchema = type('string')
  .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'FeatureGroupName' })

export type FeatureGroupName = typeof FeatureGroupNameSchema.infer

export const RecordIdentifiersSchema = type(type(ValueAsStringSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'RecordIdentifiers' })

export type RecordIdentifiers = typeof RecordIdentifiersSchema.infer

export const FeatureNamesSchema = type(type(FeatureNameSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'FeatureNames' })

export type FeatureNames = typeof FeatureNamesSchema.infer

export const BatchGetRecordIdentifierSchema = type({
  FeatureGroupName: type(FeatureGroupNameSchema).and(
    type('unknown').describe(
      'A <code>FeatureGroupName</code> containing Records you are retrieving in a batch.',
    ),
  ),
  RecordIdentifiersValueAsString: type(RecordIdentifiersSchema).and(
    type('unknown').describe('The value for a list of record identifiers in string format.'),
  ),
  'FeatureNames?': type(FeatureNamesSchema).and(
    type('unknown').describe(
      'List of names of Features to be retrieved. If not specified, the latest value for all the Features are returned.',
    ),
  ),
})
  .describe('The identifier that identifies the batch of Records you are retrieving in a batch.')
  .configure({ ref: 'BatchGetRecordIdentifier' })

export type BatchGetRecordIdentifier = typeof BatchGetRecordIdentifierSchema.infer

export const UnprocessedIdentifiersSchema = type(type(BatchGetRecordIdentifierSchema).array())
  .and(type('unknown[] >= 0'))
  .configure({ ref: 'UnprocessedIdentifiers' })

export type UnprocessedIdentifiers = typeof UnprocessedIdentifiersSchema.infer

export const BatchGetRecordResponseSchema = type({
  Records: type(BatchGetRecordResultDetailsSchema).and(
    type('unknown').describe('A list of Records you requested to be retrieved in batch.'),
  ),
  Errors: type(BatchGetRecordErrorsSchema).and(
    type('unknown').describe(
      'A list of errors that have occurred when retrieving a batch of Records.',
    ),
  ),
  UnprocessedIdentifiers: type(UnprocessedIdentifiersSchema).and(
    type('unknown').describe(
      'A unprocessed list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name.',
    ),
  ),
}).configure({ ref: 'BatchGetRecordResponse' })

export type BatchGetRecordResponse = typeof BatchGetRecordResponseSchema.infer

export const ValidationErrorSchema = type('unknown').configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const InternalFailureSchema = type('unknown').configure({ ref: 'InternalFailure' })

export type InternalFailure = typeof InternalFailureSchema.infer

export const ServiceUnavailableSchema = type('unknown').configure({ ref: 'ServiceUnavailable' })

export type ServiceUnavailable = typeof ServiceUnavailableSchema.infer

export const AccessForbiddenSchema = type('unknown').configure({ ref: 'AccessForbidden' })

export type AccessForbidden = typeof AccessForbiddenSchema.infer

export const TargetStoreSchema = type("'OnlineStore' | 'OfflineStore'").configure({
  ref: 'TargetStore',
})

export type TargetStore = typeof TargetStoreSchema.infer

export const GetRecordResponseSchema = type({
  'Record?': type(RecordSchema).and(
    type('unknown').describe('The record you requested. A list of <code>FeatureValues</code>.'),
  ),
}).configure({ ref: 'GetRecordResponse' })

export type GetRecordResponse = typeof GetRecordResponseSchema.infer

export const ResourceNotFoundSchema = type('unknown').configure({ ref: 'ResourceNotFound' })

export type ResourceNotFound = typeof ResourceNotFoundSchema.infer

export const BatchGetRecordIdentifiersSchema = type(type(BatchGetRecordIdentifierSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'BatchGetRecordIdentifiers' })

export type BatchGetRecordIdentifiers = typeof BatchGetRecordIdentifiersSchema.infer

export const BatchGetRecordRequestSchema = type({
  Identifiers: type(BatchGetRecordIdentifiersSchema).and(
    type('unknown').describe(
      'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
    ),
  ),
}).configure({ ref: 'BatchGetRecordRequest' })

export type BatchGetRecordRequest = typeof BatchGetRecordRequestSchema.infer

export const TargetStoresSchema = type(type(TargetStoreSchema).array())
  .and(type('1 <= unknown[] <= 2'))
  .configure({ ref: 'TargetStores' })

export type TargetStores = typeof TargetStoresSchema.infer

export const DeletionModeSchema = type("'SoftDelete' | 'HardDelete'").configure({
  ref: 'DeletionMode',
})

export type DeletionMode = typeof DeletionModeSchema.infer

export const DeleteRecordRequestSchema = type({}).configure({ ref: 'DeleteRecordRequest' })

export type DeleteRecordRequest = typeof DeleteRecordRequestSchema.infer

export const GetRecordRequestSchema = type({}).configure({ ref: 'GetRecordRequest' })

export type GetRecordRequest = typeof GetRecordRequestSchema.infer

export const PutRecordRequestSchema = type({
  Record: type(RecordSchema).and(
    type('unknown').describe(
      '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
    ),
  ),
  'TargetStores?': type(TargetStoresSchema).and(
    type('unknown').describe(
      "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
    ),
  ),
}).configure({ ref: 'PutRecordRequest' })

export type PutRecordRequest = typeof PutRecordRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
