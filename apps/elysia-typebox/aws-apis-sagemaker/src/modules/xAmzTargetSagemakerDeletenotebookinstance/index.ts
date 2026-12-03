import { Elysia, t } from 'elysia'
import {
  DeleteNotebookInstanceInputSchema,
  NotebookInstanceNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletenotebookinstanceModel } from './model'

export const xAmzTargetSagemakerDeletenotebookinstance = new Elysia()
  .model({
    DeleteNotebookInstanceInput: DeleteNotebookInstanceInputSchema,
    NotebookInstanceName: NotebookInstanceNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteNotebookInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletenotebookinstanceModel.DeleteNotebookInstanceHeaders,
    body: 'DeleteNotebookInstanceInput',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p> Deletes an SageMaker notebook instance. Before you can delete a notebook instance, you must call the <code>StopNotebookInstance</code> API. </p> <important> <p>When you delete a notebook instance, you lose all of your data. SageMaker removes the ML compute instance, and deletes the ML storage volume and the network interface associated with the notebook instance. </p> </important>',
      operationId: 'DeleteNotebookInstance',
    },
  })
