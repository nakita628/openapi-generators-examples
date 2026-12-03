import { Elysia, t } from 'elysia'
import {
  DeploySchema,
  ErrorSchema,
  FileSchema,
  FunctionSchema,
  FunctionScheduleSchema,
} from '../../components/schemas'
import { DeploysModel } from './model'

export const deploys = new Elysia()
  .model({
    Deploy: DeploySchema,
    Error: ErrorSchema,
    File: FileSchema,
    Function: FunctionSchema,
    FunctionSchedule: FunctionScheduleSchema,
  })
  .post('/deploys/:deploy_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeploysModel.cancelSiteDeployParams,
    response: { 201: 'Deploy', default: 'Error' },
    detail: { tags: ['deploy'], summary: 'Cancel a deploy', operationId: 'cancelSiteDeploy' },
  })
  .get('/deploys/:deploy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeploysModel.getDeployParams,
    response: { 200: 'Deploy', default: 'Error' },
    detail: { tags: ['deploy'], summary: 'Get a deploy', operationId: 'getDeploy' },
  })
  .delete('/deploys/:deploy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeploysModel.deleteDeployParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['deploy'],
      summary: 'Delete a deploy',
      description: 'Marks a deploy for deletion.',
      operationId: 'deleteDeploy',
    },
  })
  .post('/deploys/:deploy_id/lock', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeploysModel.lockDeployParams,
    response: { 200: 'Deploy', default: 'Error' },
    detail: {
      tags: ['deploy'],
      summary: 'Lock a deploy',
      description:
        "Locks a deploy so that subsequent deploys are built but not published. If the deploy is not the site's published deploy, locking publishes it first. When publishing is gated, the publish and lock are queued and the API responds with 202 Accepted and the deploy; poll `getDeploy` to follow it.",
      operationId: 'lockDeploy',
    },
  })
  .post('/deploys/:deploy_id/unlock', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeploysModel.unlockDeployParams,
    response: { 200: 'Deploy', default: 'Error' },
    detail: { tags: ['deploy'], summary: 'Unlock a deploy', operationId: 'unlockDeploy' },
  })
  .put('/deploys/:deploy_id/files/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DeploysModel.uploadDeployFileParams,
    query: DeploysModel.uploadDeployFileQuery,
    body: DeploysModel.uploadDeployFileBody,
    response: { 200: 'File', default: 'Error' },
    detail: { tags: ['file'], summary: 'Upload a deploy file', operationId: 'uploadDeployFile' },
  })
  .put('/deploys/:deploy_id/functions/:name', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: DeploysModel.uploadDeployFunctionParams,
    query: DeploysModel.uploadDeployFunctionQuery,
    headers: DeploysModel.uploadDeployFunctionHeaders,
    body: DeploysModel.uploadDeployFunctionBody,
    response: { 200: 'Function', default: 'Error' },
    detail: {
      tags: ['function'],
      summary: 'Upload a deploy function',
      operationId: 'uploadDeployFunction',
    },
  })
  .put('/deploys/:deploy_id/server/:code_sha', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: DeploysModel.uploadDeployServerParams,
    query: DeploysModel.uploadDeployServerQuery,
    headers: DeploysModel.uploadDeployServerHeaders,
    body: DeploysModel.uploadDeployServerBody,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['deploy'],
      summary: "Upload a deploy's Netlify Server bundle",
      description:
        "Uploads the deploy's Netlify Server bundle, addressed by the digest the deploy\ndeclared in its `server` property.\n",
      operationId: 'uploadDeployServer',
    },
  })
  .put('/deploys/:deploy_id/edge_functions/:code_sha', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DeploysModel.uploadDeployEdgeFunctionParams,
    headers: DeploysModel.uploadDeployEdgeFunctionHeaders,
    body: DeploysModel.uploadDeployEdgeFunctionBody,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['edgeFunction'],
      summary: "Upload a deploy's edge functions bundle",
      operationId: 'uploadDeployEdgeFunction',
    },
  })
