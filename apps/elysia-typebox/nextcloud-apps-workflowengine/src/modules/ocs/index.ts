import { Elysia } from 'elysia'
import { CheckSchema, OCSMetaSchema, OperatorSchema, RuleSchema } from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({ Check: CheckSchema, OCSMeta: OCSMetaSchema, Operator: OperatorSchema, Rule: RuleSchema })
  .get('/ocs/v2.php/apps/workflowengine/api/v1/workflows/global', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.globalWorkflowsIndexHeaders,
    response: {
      200: OcsModel.globalWorkflowsIndexResponse200,
      401: OcsModel.globalWorkflowsIndexResponse401,
      403: OcsModel.globalWorkflowsIndexResponse403,
    },
    detail: {
      tags: ['global_workflows'],
      summary: 'Retrieve all configured workflow rules',
      description: 'This endpoint requires admin access',
      operationId: 'global_workflows-index',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/workflowengine/api/v1/workflows/global', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.globalWorkflowsCreateHeaders,
    body: OcsModel.globalWorkflowsCreateBody,
    response: {
      200: OcsModel.globalWorkflowsCreateResponse200,
      400: OcsModel.globalWorkflowsCreateResponse400,
      401: OcsModel.globalWorkflowsCreateResponse401,
      403: OcsModel.globalWorkflowsCreateResponse403,
    },
    detail: {
      tags: ['global_workflows'],
      summary: 'Create a workflow',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'global_workflows-create',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.globalWorkflowsShowParams,
    headers: OcsModel.globalWorkflowsShowHeaders,
    response: {
      200: OcsModel.globalWorkflowsShowResponse200,
      401: OcsModel.globalWorkflowsShowResponse401,
      403: OcsModel.globalWorkflowsShowResponse403,
    },
    detail: {
      tags: ['global_workflows'],
      summary: 'Retrieve a specific workflow',
      description: 'This endpoint requires admin access',
      operationId: 'global_workflows-show',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/:id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.globalWorkflowsUpdateParams,
      headers: OcsModel.globalWorkflowsUpdateHeaders,
      body: OcsModel.globalWorkflowsUpdateBody,
      response: {
        200: OcsModel.globalWorkflowsUpdateResponse200,
        400: OcsModel.globalWorkflowsUpdateResponse400,
        401: OcsModel.globalWorkflowsUpdateResponse401,
        403: OcsModel.globalWorkflowsUpdateResponse403,
      },
      detail: {
        tags: ['global_workflows'],
        summary: 'Modify a workflow',
        description:
          'This endpoint requires admin access\nThis endpoint requires password confirmation',
        operationId: 'global_workflows-update',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/:id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.globalWorkflowsDestroyParams,
      headers: OcsModel.globalWorkflowsDestroyHeaders,
      response: {
        200: OcsModel.globalWorkflowsDestroyResponse200,
        401: OcsModel.globalWorkflowsDestroyResponse401,
        403: OcsModel.globalWorkflowsDestroyResponse403,
      },
      detail: {
        tags: ['global_workflows'],
        summary: 'Delete a workflow',
        description:
          'This endpoint requires admin access\nThis endpoint requires password confirmation',
        operationId: 'global_workflows-destroy',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/workflowengine/api/v1/workflows/user', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.userWorkflowsIndexHeaders,
    response: {
      200: OcsModel.userWorkflowsIndexResponse200,
      401: OcsModel.userWorkflowsIndexResponse401,
    },
    detail: {
      tags: ['user_workflows'],
      summary: 'Retrieve all configured workflow rules',
      operationId: 'user_workflows-index',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/workflowengine/api/v1/workflows/user', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.userWorkflowsCreateHeaders,
    body: OcsModel.userWorkflowsCreateBody,
    response: {
      200: OcsModel.userWorkflowsCreateResponse200,
      400: OcsModel.userWorkflowsCreateResponse400,
      401: OcsModel.userWorkflowsCreateResponse401,
    },
    detail: {
      tags: ['user_workflows'],
      summary: 'Create a workflow',
      description: 'This endpoint requires password confirmation',
      operationId: 'user_workflows-create',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.userWorkflowsShowParams,
    headers: OcsModel.userWorkflowsShowHeaders,
    response: {
      200: OcsModel.userWorkflowsShowResponse200,
      401: OcsModel.userWorkflowsShowResponse401,
    },
    detail: {
      tags: ['user_workflows'],
      summary: 'Retrieve a specific workflow',
      operationId: 'user_workflows-show',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/:id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.userWorkflowsUpdateParams,
      headers: OcsModel.userWorkflowsUpdateHeaders,
      body: OcsModel.userWorkflowsUpdateBody,
      response: {
        200: OcsModel.userWorkflowsUpdateResponse200,
        400: OcsModel.userWorkflowsUpdateResponse400,
        401: OcsModel.userWorkflowsUpdateResponse401,
        403: OcsModel.userWorkflowsUpdateResponse403,
      },
      detail: {
        tags: ['user_workflows'],
        summary: 'Modify a workflow',
        description: 'This endpoint requires password confirmation',
        operationId: 'user_workflows-update',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/:id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.userWorkflowsDestroyParams,
      headers: OcsModel.userWorkflowsDestroyHeaders,
      response: {
        200: OcsModel.userWorkflowsDestroyResponse200,
        401: OcsModel.userWorkflowsDestroyResponse401,
        403: OcsModel.userWorkflowsDestroyResponse403,
      },
      detail: {
        tags: ['user_workflows'],
        summary: 'Delete a workflow',
        description: 'This endpoint requires password confirmation',
        operationId: 'user_workflows-destroy',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
