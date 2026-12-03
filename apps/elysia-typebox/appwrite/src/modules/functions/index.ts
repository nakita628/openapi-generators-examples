import { Elysia, t } from 'elysia'
import {
  DeploymentSchema,
  DeploymentListSchema,
  ExecutionSchema,
  ExecutionListSchema,
  FunctionSchema,
  FunctionListSchema,
  HeadersSchema,
  RuntimeSchema,
  RuntimeListSchema,
  SpecificationSchema,
  SpecificationListSchema,
  VariableSchema,
  VariableListSchema,
} from '../../components/schemas'
import { FunctionsModel } from './model'

export const functions = new Elysia()
  .model({
    Deployment: DeploymentSchema,
    DeploymentList: DeploymentListSchema,
    Execution: ExecutionSchema,
    ExecutionList: ExecutionListSchema,
    Function: FunctionSchema,
    FunctionList: FunctionListSchema,
    Headers: HeadersSchema,
    Runtime: RuntimeSchema,
    RuntimeList: RuntimeListSchema,
    Specification: SpecificationSchema,
    SpecificationList: SpecificationListSchema,
    Variable: VariableSchema,
    VariableList: VariableListSchema,
  })
  .get('/functions', ({ query }) => { throw new Error('Not implemented') }, {
    query: FunctionsModel.functionsListQuery,
    response: { 200: 'FunctionList' },
    detail: {
      tags: ['functions'],
      summary: 'List functions',
      description:
        "Get a list of all the project's functions. You can use the query params to filter your results.",
      operationId: 'functionsList',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/functions', ({ body }) => { throw new Error('Not implemented') }, {
    body: FunctionsModel.functionsCreateBody,
    response: { 201: 'Function' },
    detail: {
      tags: ['functions'],
      summary: 'Create function',
      description:
        'Create a new function. You can pass a list of [permissions](https://appwrite.io/docs/permissions) to allow different project users or team with access to execute the function using the client API.',
      operationId: 'functionsCreate',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/functions/runtimes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RuntimeList' },
    detail: {
      tags: ['functions'],
      summary: 'List runtimes',
      description: 'Get a list of all runtimes that are currently active on your instance.',
      operationId: 'functionsListRuntimes',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/functions/specifications', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SpecificationList' },
    detail: {
      tags: ['functions'],
      summary: 'List specifications',
      description: 'List allowed function specifications for this instance.',
      operationId: 'functionsListSpecifications',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/functions/:functionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsGetParams,
    response: { 200: 'Function' },
    detail: {
      tags: ['functions'],
      summary: 'Get function',
      description: 'Get a function by its unique ID.',
      operationId: 'functionsGet',
      security: [{ Project: [], Key: [] }],
    },
  })
  .put('/functions/:functionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsUpdateParams,
    body: FunctionsModel.functionsUpdateBody,
    response: { 200: 'Function' },
    detail: {
      tags: ['functions'],
      summary: 'Update function',
      description: 'Update function by its unique ID.',
      operationId: 'functionsUpdate',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/functions/:functionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsDeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['functions'],
      summary: 'Delete function',
      description: 'Delete a function by its unique ID.',
      operationId: 'functionsDelete',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/functions/:functionId/deployment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsUpdateFunctionDeploymentParams,
    body: FunctionsModel.functionsUpdateFunctionDeploymentBody,
    response: { 200: 'Function' },
    detail: {
      tags: ['functions'],
      summary: "Update function's deployment",
      description:
        'Update the function active deployment. Use this endpoint to switch the code deployment that should be used when visitor opens your function.',
      operationId: 'functionsUpdateFunctionDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/functions/:functionId/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsListDeploymentsParams,
    query: FunctionsModel.functionsListDeploymentsQuery,
    response: { 200: 'DeploymentList' },
    detail: {
      tags: ['functions'],
      summary: 'List deployments',
      description:
        "Get a list of all the function's code deployments. You can use the query params to filter your results.",
      operationId: 'functionsListDeployments',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/functions/:functionId/deployments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsCreateDeploymentParams,
    body: FunctionsModel.functionsCreateDeploymentBody,
    response: { 202: 'Deployment' },
    detail: {
      tags: ['functions'],
      summary: 'Create deployment',
      description:
        'Create a new function code deployment. Use this endpoint to upload a new version of your code function. To execute your newly uploaded code, you\'ll need to update the function\'s deployment to use your new deployment UID.\n\nThis endpoint accepts a tar.gz file compressed with your code. Make sure to include any dependencies your code has within the compressed file. You can learn more about code packaging in the [Appwrite Cloud Functions tutorial](https://appwrite.io/docs/functions).\n\nUse the "command" param to set the entrypoint used to execute your code.',
      operationId: 'functionsCreateDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/functions/:functionId/deployments/duplicate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsCreateDuplicateDeploymentParams,
    body: FunctionsModel.functionsCreateDuplicateDeploymentBody,
    response: { 202: 'Deployment' },
    detail: {
      tags: ['functions'],
      summary: 'Create duplicate deployment',
      description:
        "Create a new build for an existing function deployment. This endpoint allows you to rebuild a deployment with the updated function configuration, including its entrypoint and build commands if they have been modified. The build process will be queued and executed asynchronously. The original deployment's code will be preserved and used for the new build.",
      operationId: 'functionsCreateDuplicateDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/functions/:functionId/deployments/template', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsCreateTemplateDeploymentParams,
    body: FunctionsModel.functionsCreateTemplateDeploymentBody,
    response: { 202: 'Deployment' },
    detail: {
      tags: ['functions'],
      summary: 'Create template deployment',
      description:
        'Create a deployment based on a template.\n\nUse this endpoint with combination of [listTemplates](https://appwrite.io/docs/server/functions#listTemplates) to find the template details.',
      operationId: 'functionsCreateTemplateDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/functions/:functionId/deployments/vcs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsCreateVcsDeploymentParams,
    body: FunctionsModel.functionsCreateVcsDeploymentBody,
    response: { 202: 'Deployment' },
    detail: {
      tags: ['functions'],
      summary: 'Create VCS deployment',
      description:
        'Create a deployment when a function is connected to VCS.\n\nThis endpoint lets you create deployment from a branch, commit, or a tag.',
      operationId: 'functionsCreateVcsDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/functions/:functionId/deployments/:deploymentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsGetDeploymentParams,
    response: { 200: 'Deployment' },
    detail: {
      tags: ['functions'],
      summary: 'Get deployment',
      description: 'Get a function deployment by its unique ID.',
      operationId: 'functionsGetDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/functions/:functionId/deployments/:deploymentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsDeleteDeploymentParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['functions'],
      summary: 'Delete deployment',
      description: 'Delete a code deployment by its unique ID.',
      operationId: 'functionsDeleteDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/functions/:functionId/deployments/:deploymentId/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsGetDeploymentDownloadParams,
    query: FunctionsModel.functionsGetDeploymentDownloadQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['functions'],
      summary: 'Get deployment download',
      description:
        "Get a function deployment content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.",
      operationId: 'functionsGetDeploymentDownload',
      security: [{ Project: [], Key: [], JWT: [] }],
    },
  })
  .patch('/functions/:functionId/deployments/:deploymentId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsUpdateDeploymentStatusParams,
    response: { 200: 'Deployment' },
    detail: {
      tags: ['functions'],
      summary: 'Update deployment status',
      description:
        "Cancel an ongoing function deployment build. If the build is already in progress, it will be stopped and marked as canceled. If the build hasn't started yet, it will be marked as canceled without executing. You cannot cancel builds that have already completed (status 'ready') or failed. The response includes the final build status and details.",
      operationId: 'functionsUpdateDeploymentStatus',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/functions/:functionId/executions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsListExecutionsParams,
    query: FunctionsModel.functionsListExecutionsQuery,
    response: { 200: 'ExecutionList' },
    detail: {
      tags: ['functions'],
      summary: 'List executions',
      description:
        'Get a list of all the current user function execution logs. You can use the query params to filter your results.',
      operationId: 'functionsListExecutions',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .post('/functions/:functionId/executions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsCreateExecutionParams,
    body: FunctionsModel.functionsCreateExecutionBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['functions'],
      summary: 'Create execution',
      description:
        'Trigger a function execution. The returned object will return you the current execution status. You can ping the `Get Execution` endpoint to get updates on the current execution status. Once this endpoint is called, your function execution process will start asynchronously.',
      operationId: 'functionsCreateExecution',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/functions/:functionId/executions/:executionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsGetExecutionParams,
    response: { 200: 'Execution' },
    detail: {
      tags: ['functions'],
      summary: 'Get execution',
      description: 'Get a function execution log by its unique ID.',
      operationId: 'functionsGetExecution',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .delete('/functions/:functionId/executions/:executionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsDeleteExecutionParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['functions'],
      summary: 'Delete execution',
      description: 'Delete a function execution by its unique ID.',
      operationId: 'functionsDeleteExecution',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/functions/:functionId/variables', ({ params }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsListVariablesParams,
    response: { 200: 'VariableList' },
    detail: {
      tags: ['functions'],
      summary: 'List variables',
      description: 'Get a list of all variables of a specific function.',
      operationId: 'functionsListVariables',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/functions/:functionId/variables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsCreateVariableParams,
    body: FunctionsModel.functionsCreateVariableBody,
    response: { 201: 'Variable' },
    detail: {
      tags: ['functions'],
      summary: 'Create variable',
      description:
        'Create a new function environment variable. These variables can be accessed in the function at runtime as environment variables.',
      operationId: 'functionsCreateVariable',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/functions/:functionId/variables/:variableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsGetVariableParams,
    response: { 200: 'Variable' },
    detail: {
      tags: ['functions'],
      summary: 'Get variable',
      description: 'Get a variable by its unique ID.',
      operationId: 'functionsGetVariable',
      security: [{ Project: [], Key: [] }],
    },
  })
  .put('/functions/:functionId/variables/:variableId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsUpdateVariableParams,
    body: FunctionsModel.functionsUpdateVariableBody,
    response: { 200: 'Variable' },
    detail: {
      tags: ['functions'],
      summary: 'Update variable',
      description: 'Update variable by its unique ID.',
      operationId: 'functionsUpdateVariable',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/functions/:functionId/variables/:variableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.functionsDeleteVariableParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['functions'],
      summary: 'Delete variable',
      description: 'Delete a variable by its unique ID.',
      operationId: 'functionsDeleteVariable',
      security: [{ Project: [], Key: [] }],
    },
  })
