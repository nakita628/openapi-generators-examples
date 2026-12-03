import { Elysia, t } from 'elysia'
import {
  DeploymentSchema,
  DeploymentListSchema,
  ExecutionSchema,
  ExecutionListSchema,
  FrameworkSchema,
  FrameworkAdapterSchema,
  FrameworkListSchema,
  HeadersSchema,
  SiteSchema,
  SiteListSchema,
  SpecificationSchema,
  SpecificationListSchema,
  VariableSchema,
  VariableListSchema,
} from '../../components/schemas'
import { SitesModel } from './model'

export const sites = new Elysia()
  .model({
    Deployment: DeploymentSchema,
    DeploymentList: DeploymentListSchema,
    Execution: ExecutionSchema,
    ExecutionList: ExecutionListSchema,
    Framework: FrameworkSchema,
    FrameworkAdapter: FrameworkAdapterSchema,
    FrameworkList: FrameworkListSchema,
    Headers: HeadersSchema,
    Site: SiteSchema,
    SiteList: SiteListSchema,
    Specification: SpecificationSchema,
    SpecificationList: SpecificationListSchema,
    Variable: VariableSchema,
    VariableList: VariableListSchema,
  })
  .get('/sites', ({ query }) => { throw new Error('Not implemented') }, {
    query: SitesModel.sitesListQuery,
    response: { 200: 'SiteList' },
    detail: {
      tags: ['sites'],
      summary: 'List sites',
      description:
        "Get a list of all the project's sites. You can use the query params to filter your results.",
      operationId: 'sitesList',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/sites', ({ body }) => { throw new Error('Not implemented') }, {
    body: SitesModel.sitesCreateBody,
    response: { 201: 'Site' },
    detail: {
      tags: ['sites'],
      summary: 'Create site',
      description: 'Create a new site.',
      operationId: 'sitesCreate',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/sites/frameworks', () => { throw new Error('Not implemented') }, {
    response: { 200: 'FrameworkList' },
    detail: {
      tags: ['sites'],
      summary: 'List frameworks',
      description:
        'Get a list of all frameworks that are currently available on the server instance.',
      operationId: 'sitesListFrameworks',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/sites/specifications', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SpecificationList' },
    detail: {
      tags: ['sites'],
      summary: 'List specifications',
      description: 'List allowed site specifications for this instance.',
      operationId: 'sitesListSpecifications',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/sites/:siteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesGetParams,
    response: { 200: 'Site' },
    detail: {
      tags: ['sites'],
      summary: 'Get site',
      description: 'Get a site by its unique ID.',
      operationId: 'sitesGet',
      security: [{ Project: [], Key: [] }],
    },
  })
  .put('/sites/:siteId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesUpdateParams,
    body: SitesModel.sitesUpdateBody,
    response: { 200: 'Site' },
    detail: {
      tags: ['sites'],
      summary: 'Update site',
      description: 'Update site by its unique ID.',
      operationId: 'sitesUpdate',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/sites/:siteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesDeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['sites'],
      summary: 'Delete site',
      description: 'Delete a site by its unique ID.',
      operationId: 'sitesDelete',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/sites/:siteId/deployment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesUpdateSiteDeploymentParams,
    body: SitesModel.sitesUpdateSiteDeploymentBody,
    response: { 200: 'Site' },
    detail: {
      tags: ['sites'],
      summary: "Update site's deployment",
      description:
        'Update the site active deployment. Use this endpoint to switch the code deployment that should be used when visitor opens your site.',
      operationId: 'sitesUpdateSiteDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/sites/:siteId/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesListDeploymentsParams,
    query: SitesModel.sitesListDeploymentsQuery,
    response: { 200: 'DeploymentList' },
    detail: {
      tags: ['sites'],
      summary: 'List deployments',
      description:
        "Get a list of all the site's code deployments. You can use the query params to filter your results.",
      operationId: 'sitesListDeployments',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/sites/:siteId/deployments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesCreateDeploymentParams,
    body: SitesModel.sitesCreateDeploymentBody,
    response: { 202: 'Deployment' },
    detail: {
      tags: ['sites'],
      summary: 'Create deployment',
      description:
        "Create a new site code deployment. Use this endpoint to upload a new version of your site code. To activate your newly uploaded code, you'll need to update the function's deployment to use your new deployment ID.",
      operationId: 'sitesCreateDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/sites/:siteId/deployments/duplicate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesCreateDuplicateDeploymentParams,
    body: SitesModel.sitesCreateDuplicateDeploymentBody,
    response: { 202: 'Deployment' },
    detail: {
      tags: ['sites'],
      summary: 'Create duplicate deployment',
      description:
        "Create a new build for an existing site deployment. This endpoint allows you to rebuild a deployment with the updated site configuration, including its commands and output directory if they have been modified. The build process will be queued and executed asynchronously. The original deployment's code will be preserved and used for the new build.",
      operationId: 'sitesCreateDuplicateDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/sites/:siteId/deployments/template', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesCreateTemplateDeploymentParams,
    body: SitesModel.sitesCreateTemplateDeploymentBody,
    response: { 202: 'Deployment' },
    detail: {
      tags: ['sites'],
      summary: 'Create template deployment',
      description:
        'Create a deployment based on a template.\n\nUse this endpoint with combination of [listTemplates](https://appwrite.io/docs/server/sites#listTemplates) to find the template details.',
      operationId: 'sitesCreateTemplateDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/sites/:siteId/deployments/vcs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesCreateVcsDeploymentParams,
    body: SitesModel.sitesCreateVcsDeploymentBody,
    response: { 202: 'Deployment' },
    detail: {
      tags: ['sites'],
      summary: 'Create VCS deployment',
      description:
        'Create a deployment when a site is connected to VCS.\n\nThis endpoint lets you create deployment from a branch, commit, or a tag.',
      operationId: 'sitesCreateVcsDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/sites/:siteId/deployments/:deploymentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesGetDeploymentParams,
    response: { 200: 'Deployment' },
    detail: {
      tags: ['sites'],
      summary: 'Get deployment',
      description: 'Get a site deployment by its unique ID.',
      operationId: 'sitesGetDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/sites/:siteId/deployments/:deploymentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesDeleteDeploymentParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['sites'],
      summary: 'Delete deployment',
      description: 'Delete a site deployment by its unique ID.',
      operationId: 'sitesDeleteDeployment',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/sites/:siteId/deployments/:deploymentId/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesGetDeploymentDownloadParams,
    query: SitesModel.sitesGetDeploymentDownloadQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['sites'],
      summary: 'Get deployment download',
      description:
        "Get a site deployment content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.",
      operationId: 'sitesGetDeploymentDownload',
      security: [{ Project: [], Key: [], JWT: [] }],
    },
  })
  .patch('/sites/:siteId/deployments/:deploymentId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesUpdateDeploymentStatusParams,
    response: { 200: 'Deployment' },
    detail: {
      tags: ['sites'],
      summary: 'Update deployment status',
      description:
        "Cancel an ongoing site deployment build. If the build is already in progress, it will be stopped and marked as canceled. If the build hasn't started yet, it will be marked as canceled without executing. You cannot cancel builds that have already completed (status 'ready') or failed. The response includes the final build status and details.",
      operationId: 'sitesUpdateDeploymentStatus',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/sites/:siteId/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesListLogsParams,
    query: SitesModel.sitesListLogsQuery,
    response: { 200: 'ExecutionList' },
    detail: {
      tags: ['sites'],
      summary: 'List logs',
      description:
        'Get a list of all site logs. You can use the query params to filter your results.',
      operationId: 'sitesListLogs',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/sites/:siteId/logs/:logId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesGetLogParams,
    response: { 200: 'Execution' },
    detail: {
      tags: ['sites'],
      summary: 'Get log',
      description: 'Get a site request log by its unique ID.',
      operationId: 'sitesGetLog',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/sites/:siteId/logs/:logId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesDeleteLogParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['sites'],
      summary: 'Delete log',
      description: 'Delete a site log by its unique ID.',
      operationId: 'sitesDeleteLog',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/sites/:siteId/variables', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesListVariablesParams,
    response: { 200: 'VariableList' },
    detail: {
      tags: ['sites'],
      summary: 'List variables',
      description: 'Get a list of all variables of a specific site.',
      operationId: 'sitesListVariables',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/sites/:siteId/variables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesCreateVariableParams,
    body: SitesModel.sitesCreateVariableBody,
    response: { 201: 'Variable' },
    detail: {
      tags: ['sites'],
      summary: 'Create variable',
      description:
        'Create a new site variable. These variables can be accessed during build and runtime (server-side rendering) as environment variables.',
      operationId: 'sitesCreateVariable',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/sites/:siteId/variables/:variableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesGetVariableParams,
    response: { 200: 'Variable' },
    detail: {
      tags: ['sites'],
      summary: 'Get variable',
      description: 'Get a variable by its unique ID.',
      operationId: 'sitesGetVariable',
      security: [{ Project: [], Key: [] }],
    },
  })
  .put('/sites/:siteId/variables/:variableId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesUpdateVariableParams,
    body: SitesModel.sitesUpdateVariableBody,
    response: { 200: 'Variable' },
    detail: {
      tags: ['sites'],
      summary: 'Update variable',
      description: 'Update variable by its unique ID.',
      operationId: 'sitesUpdateVariable',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/sites/:siteId/variables/:variableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.sitesDeleteVariableParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['sites'],
      summary: 'Delete variable',
      description: 'Delete a variable by its unique ID.',
      operationId: 'sitesDeleteVariable',
      security: [{ Project: [], Key: [] }],
    },
  })
