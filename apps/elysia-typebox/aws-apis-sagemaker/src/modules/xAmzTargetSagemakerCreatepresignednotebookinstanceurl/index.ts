import { Elysia } from 'elysia'
import {
  CreatePresignedNotebookInstanceUrlInputSchema,
  CreatePresignedNotebookInstanceUrlOutputSchema,
  NotebookInstanceNameSchema,
  NotebookInstanceUrlSchema,
  SessionExpirationDurationInSecondsSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreatepresignednotebookinstanceurlModel } from './model'

export const xAmzTargetSagemakerCreatepresignednotebookinstanceurl = new Elysia()
  .model({
    CreatePresignedNotebookInstanceUrlInput: CreatePresignedNotebookInstanceUrlInputSchema,
    CreatePresignedNotebookInstanceUrlOutput: CreatePresignedNotebookInstanceUrlOutputSchema,
    NotebookInstanceName: NotebookInstanceNameSchema,
    NotebookInstanceUrl: NotebookInstanceUrlSchema,
    SessionExpirationDurationInSeconds: SessionExpirationDurationInSecondsSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSagemakerCreatepresignednotebookinstanceurlModel.CreatePresignedNotebookInstanceUrlHeaders,
    body: 'CreatePresignedNotebookInstanceUrlInput',
    response: { 200: 'CreatePresignedNotebookInstanceUrlOutput' },
    detail: {
      tags: [],
      description:
        '<p>Returns a URL that you can use to connect to the Jupyter server from a notebook instance. In the SageMaker console, when you choose <code>Open</code> next to a notebook instance, SageMaker opens a new tab showing the Jupyter server home page from the notebook instance. The console uses this API to get the URL and show the page.</p> <p> The IAM role or user used to call this API defines the permissions to access the notebook instance. Once the presigned URL is created, no additional permission is required to access this URL. IAM authorization policies for this API are also enforced for every HTTP request and WebSocket frame that attempts to connect to the notebook instance.</p> <p>You can restrict access to this API and to the URL that it returns to a list of IP addresses that you specify. Use the <code>NotIpAddress</code> condition operator and the <code>aws:SourceIP</code> condition context key to specify the list of IP addresses that you want to have access to the notebook instance. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/security_iam_id-based-policy-examples.html#nbi-ip-filter">Limit Access to a Notebook Instance by IP Address</a>.</p> <note> <p>The URL that you get from a call to <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreatePresignedNotebookInstanceUrl.html">CreatePresignedNotebookInstanceUrl</a> is valid only for 5 minutes. If you try to use the URL after the 5-minute limit expires, you are directed to the Amazon Web Services console sign-in page.</p> </note>',
      operationId: 'CreatePresignedNotebookInstanceUrl',
    },
  })
