import { Elysia, t } from 'elysia'
import {
  NotebookInstanceNameSchema,
  StopNotebookInstanceInputSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStopnotebookinstanceModel } from './model'

export const xAmzTargetSagemakerStopnotebookinstance = new Elysia()
  .model({
    NotebookInstanceName: NotebookInstanceNameSchema,
    StopNotebookInstanceInput: StopNotebookInstanceInputSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StopNotebookInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStopnotebookinstanceModel.StopNotebookInstanceHeaders,
    body: 'StopNotebookInstanceInput',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Terminates the ML compute instance. Before terminating the instance, SageMaker disconnects the ML storage volume from it. SageMaker preserves the ML storage volume. SageMaker stops charging you for the ML compute instance when you call <code>StopNotebookInstance</code>.</p> <p>To access data on the ML storage volume for a notebook instance that has been terminated, call the <code>StartNotebookInstance</code> API. <code>StartNotebookInstance</code> launches another ML compute instance, configures it, and attaches the preserved ML storage volume so you can continue your work. </p>',
      operationId: 'StopNotebookInstance',
    },
  })
