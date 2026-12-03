import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DownloadModelResponseSchema,
  EmptySchema,
  ListModelsResponseSchema,
  ModelStateSchema,
  OperationSchema,
  TfLiteModelSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta2Router = t.router({
  getV1beta2Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta2Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta2Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'activeOperations?': type(OperationSchema)
          .array()
          .describe(
            'Output only. Lists operation ids associated with this model whose status is NOT done.',
          ),
        'createTime?': type('string').describe(
          'Output only. Timestamp when this model was created in Firebase ML.',
        ),
        'displayName?': type('string').describe(
          'Required. The name of the model to create. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores(_) and ASCII digits 0-9. It must start with a letter.',
        ),
        'etag?': type('string').describe(
          'Output only. See RFC7232 https://tools.ietf.org/html/rfc7232#section-2.3',
        ),
        'modelHash?': type('string').describe(
          'Output only. The model_hash will change if a new file is available for download.',
        ),
        'state?': ModelStateSchema.describe(
          'State common to all model types. Includes publishing and validation information.',
        ),
        'tags?': type('string[]').describe(
          'User defined tags which can be used to group/filter models during listing',
        ),
        'tfliteModel?': TfLiteModelSchema.describe('A TFLite Model'),
        'updateTime?': type('string').describe(
          'Output only. Timestamp when this model was updated in Firebase ML.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta2NameDownload: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(DownloadModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta2ParentModels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta2ParentModels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'activeOperations?': type(OperationSchema)
          .array()
          .describe(
            'Output only. Lists operation ids associated with this model whose status is NOT done.',
          ),
        'createTime?': type('string').describe(
          'Output only. Timestamp when this model was created in Firebase ML.',
        ),
        'displayName?': type('string').describe(
          'Required. The name of the model to create. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores(_) and ASCII digits 0-9. It must start with a letter.',
        ),
        'etag?': type('string').describe(
          'Output only. See RFC7232 https://tools.ietf.org/html/rfc7232#section-2.3',
        ),
        'modelHash?': type('string').describe(
          'Output only. The model_hash will change if a new file is available for download.',
        ),
        'name?': type('string').describe(
          'The resource name of the Model. Model names have the form `projects/{project_id}/models/{model_id}` The name is ignored when creating a model.',
        ),
        'state?': ModelStateSchema.describe(
          'State common to all model types. Includes publishing and validation information.',
        ),
        'tags?': type('string[]').describe(
          'User defined tags which can be used to group/filter models during listing',
        ),
        'tfliteModel?': TfLiteModelSchema.describe('A TFLite Model'),
        'updateTime?': type('string').describe(
          'Output only. Timestamp when this model was updated in Firebase ML.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
