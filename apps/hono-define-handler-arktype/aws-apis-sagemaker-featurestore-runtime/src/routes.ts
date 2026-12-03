import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ValueAsStringSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 358400 || ctx.mustBe('at most 358400 characters'))

export type ValueAsString = typeof ValueAsStringSchema.infer

export const FeatureNameSchema = type('string')
  .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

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
}).describe('The value associated with a feature.')

export type FeatureValue = typeof FeatureValueSchema.infer

export const RecordSchema = type(type(FeatureValueSchema).array()).and(type('unknown[] >= 1'))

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
}).describe('The output of Records that have been retrieved in a batch.')

export type BatchGetRecordResultDetail = typeof BatchGetRecordResultDetailSchema.infer

export const BatchGetRecordResultDetailsSchema = type(
  type(BatchGetRecordResultDetailSchema).array(),
).and(type('unknown[] >= 0'))

export type BatchGetRecordResultDetails = typeof BatchGetRecordResultDetailsSchema.infer

export const MessageSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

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
}).describe('The error that has occurred when attempting to retrieve a batch of Records.')

export type BatchGetRecordError = typeof BatchGetRecordErrorSchema.infer

export const BatchGetRecordErrorsSchema = type(type(BatchGetRecordErrorSchema).array()).and(
  type('unknown[] >= 0'),
)

export type BatchGetRecordErrors = typeof BatchGetRecordErrorsSchema.infer

export const FeatureGroupNameSchema = type('string')
  .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type FeatureGroupName = typeof FeatureGroupNameSchema.infer

export const RecordIdentifiersSchema = type(type(ValueAsStringSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type RecordIdentifiers = typeof RecordIdentifiersSchema.infer

export const FeatureNamesSchema = type(type(FeatureNameSchema).array()).and(type('unknown[] >= 1'))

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
}).describe('The identifier that identifies the batch of Records you are retrieving in a batch.')

export type BatchGetRecordIdentifier = typeof BatchGetRecordIdentifierSchema.infer

export const UnprocessedIdentifiersSchema = type(type(BatchGetRecordIdentifierSchema).array()).and(
  type('unknown[] >= 0'),
)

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
})

export type BatchGetRecordResponse = typeof BatchGetRecordResponseSchema.infer

export const ValidationErrorSchema = type('unknown')

export type ValidationError = typeof ValidationErrorSchema.infer

export const InternalFailureSchema = type('unknown')

export type InternalFailure = typeof InternalFailureSchema.infer

export const ServiceUnavailableSchema = type('unknown')

export type ServiceUnavailable = typeof ServiceUnavailableSchema.infer

export const AccessForbiddenSchema = type('unknown')

export type AccessForbidden = typeof AccessForbiddenSchema.infer

export const TargetStoreSchema = type("'OnlineStore' | 'OfflineStore'")

export type TargetStore = typeof TargetStoreSchema.infer

export const GetRecordResponseSchema = type({
  'Record?': type(RecordSchema).and(
    type('unknown').describe('The record you requested. A list of <code>FeatureValues</code>.'),
  ),
})

export type GetRecordResponse = typeof GetRecordResponseSchema.infer

export const ResourceNotFoundSchema = type('unknown')

export type ResourceNotFound = typeof ResourceNotFoundSchema.infer

export const BatchGetRecordIdentifiersSchema = type(
  type(BatchGetRecordIdentifierSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type BatchGetRecordIdentifiers = typeof BatchGetRecordIdentifiersSchema.infer

export const BatchGetRecordRequestSchema = type({
  Identifiers: type(BatchGetRecordIdentifiersSchema).and(
    type('unknown').describe(
      'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
    ),
  ),
})

export type BatchGetRecordRequest = typeof BatchGetRecordRequestSchema.infer

export const TargetStoresSchema = type(type(TargetStoreSchema).array()).and(
  type('1 <= unknown[] <= 2'),
)

export type TargetStores = typeof TargetStoresSchema.infer

export const DeletionModeSchema = type("'SoftDelete' | 'HardDelete'")

export type DeletionMode = typeof DeletionModeSchema.infer

export const DeleteRecordRequestSchema = type({})

export type DeleteRecordRequest = typeof DeleteRecordRequestSchema.infer

export const GetRecordRequestSchema = type({})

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
})

export type PutRecordRequest = typeof PutRecordRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postBatchGetRecordHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Identifiers: type(type(BatchGetRecordIdentifierSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchGetRecordResponseSchema['~standard'] },
})

export const deleteFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringEventTimeHandler =
  defineHandler({
    param: {
      '~standard': type({
        FeatureGroupName: type('string')
          .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        RecordIdentifierValueAsString: type('string')
          .and(/.*/)
          .narrow(
            (data, ctx) => [...data].length <= 358400 || ctx.mustBe('at most 358400 characters'),
          ),
        EventTime: type('string')
          .and(/.*/)
          .narrow(
            (data, ctx) => [...data].length <= 358400 || ctx.mustBe('at most 358400 characters'),
          ),
        'TargetStores?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TargetStoreSchema).array()).and(type('1 <= unknown[] <= 2')),
        ),
        'DeletionMode?': "'SoftDelete' | 'HardDelete'",
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
  })

export const getFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringHandler = defineHandler({
  param: {
    '~standard': type({
      FeatureGroupName: type('string')
        .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      RecordIdentifierValueAsString: type('string')
        .and(/.*/)
        .narrow(
          (data, ctx) => [...data].length <= 358400 || ctx.mustBe('at most 358400 characters'),
        ),
      'FeatureName?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FeatureNameSchema).array()).and(type('unknown[] >= 1')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRecordResponseSchema['~standard'] },
})

export const putFeatureGroupFeatureGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      FeatureGroupName: type('string')
        .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Record: type(type(FeatureValueSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
        ),
      'TargetStores?': type(type(TargetStoreSchema).array())
        .and(type('1 <= unknown[] <= 2'))
        .describe(
          "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
        ),
    })['~standard'],
  },
})
