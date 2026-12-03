import { Elysia, t } from 'elysia'
import {
  NotebookInstanceNameSchema,
  ResourceLimitExceededSchema,
  StartNotebookInstanceInputSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStartnotebookinstanceModel } from './model'

export const xAmzTargetSagemakerStartnotebookinstance = new Elysia()
  .model({
    NotebookInstanceName: NotebookInstanceNameSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    StartNotebookInstanceInput: StartNotebookInstanceInputSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StartNotebookInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStartnotebookinstanceModel.StartNotebookInstanceHeaders,
    body: 'StartNotebookInstanceInput',
    response: { 200: t.Void(), 480: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description:
        "Launches an ML compute instance with the latest version of the libraries and attaches your ML storage volume. After configuring the notebook instance, SageMaker sets the notebook instance status to <code>InService</code>. A notebook instance's status must be <code>InService</code> before you can connect to your Jupyter notebook. ",
      operationId: 'StartNotebookInstance',
    },
  })
