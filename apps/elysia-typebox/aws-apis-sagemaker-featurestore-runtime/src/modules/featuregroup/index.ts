import { Elysia, t } from 'elysia'
import {
  AccessForbiddenSchema,
  FeatureNameSchema,
  FeatureValueSchema,
  InternalFailureSchema,
  ServiceUnavailableSchema,
  TargetStoreSchema,
  ValidationErrorSchema,
  ValueAsStringSchema,
} from '../../components/schemas'
import { FeaturegroupModel } from './model'

export const featuregroup = new Elysia()
  .model({
    AccessForbidden: AccessForbiddenSchema,
    FeatureName: FeatureNameSchema,
    FeatureValue: FeatureValueSchema,
    InternalFailure: InternalFailureSchema,
    ServiceUnavailable: ServiceUnavailableSchema,
    TargetStore: TargetStoreSchema,
    ValidationError: ValidationErrorSchema,
    ValueAsString: ValueAsStringSchema,
  })
  .put('/FeatureGroup/:FeatureGroupName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FeaturegroupModel.PutRecordParams,
    headers: FeaturegroupModel.PutRecordHeaders,
    body: FeaturegroupModel.PutRecordBody,
    response: {
      200: t.Void(),
      480: 'ValidationError',
      481: 'InternalFailure',
      482: 'ServiceUnavailable',
      483: 'AccessForbidden',
    },
    detail: {
      tags: [],
      description:
        'Used for data ingestion into the <code>FeatureStore</code>. The <code>PutRecord</code> API writes to both the <code>OnlineStore</code> and <code>OfflineStore</code>. If the record is the latest record for the <code>recordIdentifier</code>, the record is written to both the <code>OnlineStore</code> and <code>OfflineStore</code>. If the record is a historic record, it is written only to the <code>OfflineStore</code>.',
      operationId: 'PutRecord',
    },
  })
