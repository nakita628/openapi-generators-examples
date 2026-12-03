import { Elysia, t } from 'elysia'
import { DeleteModelInputSchema, ModelNameSchema } from '../../components/schemas'
import { XAmzTargetSagemakerDeletemodelModel } from './model'

export const xAmzTargetSagemakerDeletemodel = new Elysia()
  .model({ DeleteModelInput: DeleteModelInputSchema, ModelName: ModelNameSchema })
  .post('/#X-Amz-Target=SageMaker.DeleteModel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletemodelModel.DeleteModelHeaders,
    body: 'DeleteModelInput',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes a model. The <code>DeleteModel</code> API deletes only the model entry that was created in SageMaker when you called the <code>CreateModel</code> API. It does not delete model artifacts, inference code, or the IAM role that you specified when creating the model. ',
      operationId: 'DeleteModel',
    },
  })
