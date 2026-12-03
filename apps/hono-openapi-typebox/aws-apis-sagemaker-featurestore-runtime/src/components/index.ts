import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ValueAsStringSchema = Type.String({
  ref: 'ValueAsString',
  pattern: '.*',
  maxLength: 358400,
})

export type ValueAsString = Static<typeof ValueAsStringSchema>

export const FeatureNameSchema = Type.String({
  ref: 'FeatureName',
  pattern: '^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}',
  minLength: 1,
  maxLength: 64,
})

export type FeatureName = Static<typeof FeatureNameSchema>

export const FeatureValueSchema = Type.Object(
  {
    FeatureName: Type.Intersect([
      FeatureNameSchema,
      Type.Any({ description: 'The name of a feature that a feature value corresponds to.' }),
    ]),
    ValueAsString: Type.Intersect([
      ValueAsStringSchema,
      Type.Any({
        description:
          'The value associated with a feature, in string format. Note that features types can be String, Integral, or Fractional. This value represents all three types as a string.',
      }),
    ]),
  },
  { ref: 'FeatureValue', description: 'The value associated with a feature.' },
)

export type FeatureValue = Static<typeof FeatureValueSchema>

export const RecordSchema = Type.Array(FeatureValueSchema, { ref: 'Record', minItems: 1 })

export type Record = Static<typeof RecordSchema>

export const BatchGetRecordResultDetailSchema = Type.Object(
  {
    FeatureGroupName: Type.Intersect([
      ValueAsStringSchema,
      Type.Any({
        description:
          'The <code>FeatureGroupName</code> containing Records you retrieved in a batch.',
      }),
    ]),
    RecordIdentifierValueAsString: Type.Intersect([
      ValueAsStringSchema,
      Type.Any({ description: 'The value of the record identifier in string format.' }),
    ]),
    Record: Type.Intersect([
      RecordSchema,
      Type.Any({ description: 'The <code>Record</code> retrieved.' }),
    ]),
  },
  {
    ref: 'BatchGetRecordResultDetail',
    description: 'The output of Records that have been retrieved in a batch.',
  },
)

export type BatchGetRecordResultDetail = Static<typeof BatchGetRecordResultDetailSchema>

export const BatchGetRecordResultDetailsSchema = Type.Array(BatchGetRecordResultDetailSchema, {
  ref: 'BatchGetRecordResultDetails',
  minItems: 0,
})

export type BatchGetRecordResultDetails = Static<typeof BatchGetRecordResultDetailsSchema>

export const MessageSchema = Type.String({ ref: 'Message', maxLength: 2048 })

export type Message = Static<typeof MessageSchema>

export const BatchGetRecordErrorSchema = Type.Object(
  {
    FeatureGroupName: Type.Intersect([
      ValueAsStringSchema,
      Type.Any({ description: 'The name of the feature group that the record belongs to.' }),
    ]),
    RecordIdentifierValueAsString: Type.Intersect([
      ValueAsStringSchema,
      Type.Any({
        description:
          'The value for the <code>RecordIdentifier</code> in string format of a Record from a <code>FeatureGroup</code> that is causing an error when attempting to be retrieved.',
      }),
    ]),
    ErrorCode: Type.Intersect([
      ValueAsStringSchema,
      Type.Any({
        description:
          'The error code of an error that has occurred when attempting to retrieve a batch of Records. For more information on errors, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_feature_store_GetRecord.html#API_feature_store_GetRecord_Errors">Errors</a>.',
      }),
    ]),
    ErrorMessage: Type.Intersect([
      MessageSchema,
      Type.Any({
        description:
          'The error message of an error that has occurred when attempting to retrieve a record in the batch.',
      }),
    ]),
  },
  {
    ref: 'BatchGetRecordError',
    description: 'The error that has occurred when attempting to retrieve a batch of Records.',
  },
)

export type BatchGetRecordError = Static<typeof BatchGetRecordErrorSchema>

export const BatchGetRecordErrorsSchema = Type.Array(BatchGetRecordErrorSchema, {
  ref: 'BatchGetRecordErrors',
  minItems: 0,
})

export type BatchGetRecordErrors = Static<typeof BatchGetRecordErrorsSchema>

export const FeatureGroupNameSchema = Type.String({
  ref: 'FeatureGroupName',
  pattern: '^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}',
  minLength: 1,
  maxLength: 64,
})

export type FeatureGroupName = Static<typeof FeatureGroupNameSchema>

export const RecordIdentifiersSchema = Type.Array(ValueAsStringSchema, {
  ref: 'RecordIdentifiers',
  minItems: 1,
  maxItems: 100,
})

export type RecordIdentifiers = Static<typeof RecordIdentifiersSchema>

export const FeatureNamesSchema = Type.Array(FeatureNameSchema, {
  ref: 'FeatureNames',
  minItems: 1,
})

export type FeatureNames = Static<typeof FeatureNamesSchema>

export const BatchGetRecordIdentifierSchema = Type.Object(
  {
    FeatureGroupName: Type.Intersect([
      FeatureGroupNameSchema,
      Type.Any({
        description:
          'A <code>FeatureGroupName</code> containing Records you are retrieving in a batch.',
      }),
    ]),
    RecordIdentifiersValueAsString: Type.Intersect([
      RecordIdentifiersSchema,
      Type.Any({ description: 'The value for a list of record identifiers in string format.' }),
    ]),
    FeatureNames: Type.Optional(
      Type.Intersect([
        FeatureNamesSchema,
        Type.Any({
          description:
            'List of names of Features to be retrieved. If not specified, the latest value for all the Features are returned.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetRecordIdentifier',
    description:
      'The identifier that identifies the batch of Records you are retrieving in a batch.',
  },
)

export type BatchGetRecordIdentifier = Static<typeof BatchGetRecordIdentifierSchema>

export const UnprocessedIdentifiersSchema = Type.Array(BatchGetRecordIdentifierSchema, {
  ref: 'UnprocessedIdentifiers',
  minItems: 0,
})

export type UnprocessedIdentifiers = Static<typeof UnprocessedIdentifiersSchema>

export const BatchGetRecordResponseSchema = Type.Object(
  {
    Records: Type.Intersect([
      BatchGetRecordResultDetailsSchema,
      Type.Any({ description: 'A list of Records you requested to be retrieved in batch.' }),
    ]),
    Errors: Type.Intersect([
      BatchGetRecordErrorsSchema,
      Type.Any({
        description: 'A list of errors that have occurred when retrieving a batch of Records.',
      }),
    ]),
    UnprocessedIdentifiers: Type.Intersect([
      UnprocessedIdentifiersSchema,
      Type.Any({
        description:
          'A unprocessed list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name.',
      }),
    ]),
  },
  { ref: 'BatchGetRecordResponse' },
)

export type BatchGetRecordResponse = Static<typeof BatchGetRecordResponseSchema>

export const ValidationErrorSchema = Type.Any({ ref: 'ValidationError' })

export type ValidationError = Static<typeof ValidationErrorSchema>

export const InternalFailureSchema = Type.Any({ ref: 'InternalFailure' })

export type InternalFailure = Static<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = Type.Any({ ref: 'ServiceUnavailable' })

export type ServiceUnavailable = Static<typeof ServiceUnavailableSchema>

export const AccessForbiddenSchema = Type.Any({ ref: 'AccessForbidden' })

export type AccessForbidden = Static<typeof AccessForbiddenSchema>

export const TargetStoreSchema = Type.Union(
  [Type.Literal('OnlineStore'), Type.Literal('OfflineStore')],
  { ref: 'TargetStore' },
)

export type TargetStore = Static<typeof TargetStoreSchema>

export const GetRecordResponseSchema = Type.Object(
  {
    Record: Type.Optional(
      Type.Intersect([
        RecordSchema,
        Type.Any({
          description: 'The record you requested. A list of <code>FeatureValues</code>.',
        }),
      ]),
    ),
  },
  { ref: 'GetRecordResponse' },
)

export type GetRecordResponse = Static<typeof GetRecordResponseSchema>

export const ResourceNotFoundSchema = Type.Any({ ref: 'ResourceNotFound' })

export type ResourceNotFound = Static<typeof ResourceNotFoundSchema>

export const BatchGetRecordIdentifiersSchema = Type.Array(BatchGetRecordIdentifierSchema, {
  ref: 'BatchGetRecordIdentifiers',
  minItems: 1,
  maxItems: 10,
})

export type BatchGetRecordIdentifiers = Static<typeof BatchGetRecordIdentifiersSchema>

export const BatchGetRecordRequestSchema = Type.Object(
  {
    Identifiers: Type.Intersect([
      BatchGetRecordIdentifiersSchema,
      Type.Any({
        description:
          'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
      }),
    ]),
  },
  { ref: 'BatchGetRecordRequest' },
)

export type BatchGetRecordRequest = Static<typeof BatchGetRecordRequestSchema>

export const TargetStoresSchema = Type.Array(TargetStoreSchema, {
  ref: 'TargetStores',
  minItems: 1,
  maxItems: 2,
})

export type TargetStores = Static<typeof TargetStoresSchema>

export const DeletionModeSchema = Type.Union(
  [Type.Literal('SoftDelete'), Type.Literal('HardDelete')],
  { ref: 'DeletionMode' },
)

export type DeletionMode = Static<typeof DeletionModeSchema>

export const DeleteRecordRequestSchema = Type.Object({}, { ref: 'DeleteRecordRequest' })

export type DeleteRecordRequest = Static<typeof DeleteRecordRequestSchema>

export const GetRecordRequestSchema = Type.Object({}, { ref: 'GetRecordRequest' })

export type GetRecordRequest = Static<typeof GetRecordRequestSchema>

export const PutRecordRequestSchema = Type.Object(
  {
    Record: Type.Intersect([
      RecordSchema,
      Type.Any({
        description:
          '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
      }),
    ]),
    TargetStores: Type.Optional(
      Type.Intersect([
        TargetStoresSchema,
        Type.Any({
          description:
            "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
        }),
      ]),
    ),
  },
  { ref: 'PutRecordRequest' },
)

export type PutRecordRequest = Static<typeof PutRecordRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
