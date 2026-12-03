import { Elysia, t } from 'elysia'
import { AutomationEntitySchema } from '../../components/schemas'
import { AutomationsModel } from './model'

export const automations = new Elysia()
  .model({ AutomationEntity: AutomationEntitySchema })
  .get('/automations', ({ query }) => { throw new Error('Not implemented') }, {
    query: AutomationsModel.GetAutomationsQuery,
    response: {
      200: AutomationsModel.GetAutomationsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['automations'],
      summary: 'List Automations',
      description: 'List Automations',
      operationId: 'GetAutomations',
    },
  })
  .post('/automations', ({ body }) => { throw new Error('Not implemented') }, {
    body: AutomationsModel.PostAutomationsBody,
    response: {
      201: 'AutomationEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['automations'],
      summary: 'Create Automation',
      description: 'Create Automation',
      operationId: 'PostAutomations',
    },
  })
  .get('/automations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.GetAutomationsIdParams,
    response: {
      200: 'AutomationEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['automations'],
      summary: 'Show Automation',
      description: 'Show Automation',
      operationId: 'GetAutomationsId',
    },
  })
  .delete('/automations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.DeleteAutomationsIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['automations'],
      summary: 'Delete Automation',
      description: 'Delete Automation',
      operationId: 'DeleteAutomationsId',
    },
  })
  .patch('/automations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.PatchAutomationsIdParams,
    body: AutomationsModel.PatchAutomationsIdBody,
    response: {
      200: 'AutomationEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['automations'],
      summary: 'Update Automation',
      description: 'Update Automation',
      operationId: 'PatchAutomationsId',
    },
  })
