import { Elysia } from 'elysia'
import {
  FunctionCompileRequestSchema,
  FunctionCompileResponseSchema,
  FunctionDeploymentCodeRequestSchema,
  FunctionDeploymentRequestSchema,
  FunctionDeploymentResponseSchema,
  FunctionDeploymentResultResponseSchema,
  FunctionDeploymentTemplateRequestSchema,
  FunctionDryrunCreateResponseSchema,
  FunctionDryrunRequestSchema,
  FunctionDryrunResponseSchema,
  FunctionDryrunStatusSchema,
  RunnableFunctionTypeSchema,
  StdErrorSchema,
} from '../../components/schemas'
import { FunctionsModel } from './model'

export const functions = new Elysia()
  .model({
    FunctionCompileRequest: FunctionCompileRequestSchema,
    FunctionCompileResponse: FunctionCompileResponseSchema,
    FunctionDeploymentCodeRequest: FunctionDeploymentCodeRequestSchema,
    FunctionDeploymentRequest: FunctionDeploymentRequestSchema,
    FunctionDeploymentResponse: FunctionDeploymentResponseSchema,
    FunctionDeploymentResultResponse: FunctionDeploymentResultResponseSchema,
    FunctionDeploymentTemplateRequest: FunctionDeploymentTemplateRequestSchema,
    FunctionDryrunCreateResponse: FunctionDryrunCreateResponseSchema,
    FunctionDryrunRequest: FunctionDryrunRequestSchema,
    FunctionDryrunResponse: FunctionDryrunResponseSchema,
    FunctionDryrunStatus: FunctionDryrunStatusSchema,
    RunnableFunctionType: RunnableFunctionTypeSchema,
    StdError: StdErrorSchema,
  })
  .post('/functions/compile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FunctionCompileRequest',
    response: {
      200: 'FunctionCompileResponse',
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      500: 'StdError',
      503: 'StdError',
      504: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Compile a function',
      description: 'Compiles TypeScript function source code and returns the bundled JavaScript.',
      operationId: 'compileFunction',
    },
  })
  .post('/functions/dryruns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FunctionDryrunRequest',
    response: {
      202: 'FunctionDryrunCreateResponse',
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
      500: 'StdError',
      503: 'StdError',
      504: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Dry run a function',
      description:
        'Starts an asynchronous dry run for TypeScript function source code against a connection without deploying it.',
      operationId: 'createFunctionDryrun',
    },
  })
  .get('/functions/dryruns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.getFunctionDryrunParams,
    response: {
      200: 'FunctionDryrunResponse',
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Get dry run results',
      description: 'Returns the status and result of an asynchronous function dry run.',
      operationId: 'getFunctionDryrun',
    },
  })
  .post('/functions/deployments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FunctionDeploymentRequest',
    response: {
      202: 'FunctionDeploymentResponse',
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
      409: FunctionsModel.createFunctionDeploymentResponse409,
      500: 'StdError',
      503: 'StdError',
      504: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Create a function deployment',
      description:
        'Deploys a function to an existing integration. Use `type: function` to deploy submitted TypeScript\nsource code, or `type: template` to deploy a template from the provider catalog. Requires an API key with the\n`environment:deploy` scope.\n',
      operationId: 'createFunctionDeployment',
    },
  })
  .get('/functions/deployments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.getFunctionDeploymentParams,
    response: {
      200: 'FunctionDeploymentResultResponse',
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Get a function deployment',
      description: 'Returns the status and result of an asynchronous function deployment.',
      operationId: 'getFunctionDeployment',
    },
  })
