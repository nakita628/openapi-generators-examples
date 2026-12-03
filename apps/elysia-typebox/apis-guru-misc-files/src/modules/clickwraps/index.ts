import { Elysia, t } from 'elysia'
import { ClickwrapEntitySchema } from '../../components/schemas'
import { ClickwrapsModel } from './model'

export const clickwraps = new Elysia()
  .model({ ClickwrapEntity: ClickwrapEntitySchema })
  .get('/clickwraps', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClickwrapsModel.GetClickwrapsQuery,
    response: {
      200: ClickwrapsModel.GetClickwrapsResponse200,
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
      tags: ['clickwraps'],
      summary: 'List Clickwraps',
      description: 'List Clickwraps',
      operationId: 'GetClickwraps',
    },
  })
  .post('/clickwraps', ({ body }) => { throw new Error('Not implemented') }, {
    body: ClickwrapsModel.PostClickwrapsBody,
    response: {
      201: 'ClickwrapEntity',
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
      tags: ['clickwraps'],
      summary: 'Create Clickwrap',
      description: 'Create Clickwrap',
      operationId: 'PostClickwraps',
    },
  })
  .get('/clickwraps/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClickwrapsModel.GetClickwrapsIdParams,
    response: {
      200: 'ClickwrapEntity',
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
      tags: ['clickwraps'],
      summary: 'Show Clickwrap',
      description: 'Show Clickwrap',
      operationId: 'GetClickwrapsId',
    },
  })
  .delete('/clickwraps/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClickwrapsModel.DeleteClickwrapsIdParams,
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
      tags: ['clickwraps'],
      summary: 'Delete Clickwrap',
      description: 'Delete Clickwrap',
      operationId: 'DeleteClickwrapsId',
    },
  })
  .patch('/clickwraps/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClickwrapsModel.PatchClickwrapsIdParams,
    body: ClickwrapsModel.PatchClickwrapsIdBody,
    response: {
      200: 'ClickwrapEntity',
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
      tags: ['clickwraps'],
      summary: 'Update Clickwrap',
      description: 'Update Clickwrap',
      operationId: 'PatchClickwrapsId',
    },
  })
