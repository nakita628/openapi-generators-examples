import { Elysia } from 'elysia'
import {
  DeleteHumanTaskUiRequestSchema,
  DeleteHumanTaskUiResponseSchema,
  HumanTaskUiNameSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletehumantaskuiModel } from './model'

export const xAmzTargetSagemakerDeletehumantaskui = new Elysia()
  .model({
    DeleteHumanTaskUiRequest: DeleteHumanTaskUiRequestSchema,
    DeleteHumanTaskUiResponse: DeleteHumanTaskUiResponseSchema,
    HumanTaskUiName: HumanTaskUiNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteHumanTaskUi', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletehumantaskuiModel.DeleteHumanTaskUiHeaders,
    body: 'DeleteHumanTaskUiRequest',
    response: { 200: 'DeleteHumanTaskUiResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>Use this operation to delete a human task user interface (worker task template).</p> <p> To see a list of human task user interfaces (work task templates) in your account, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListHumanTaskUis.html">ListHumanTaskUis</a>. When you delete a worker task template, it no longer appears when you call <code>ListHumanTaskUis</code>.</p>',
      operationId: 'DeleteHumanTaskUi',
    },
  })
