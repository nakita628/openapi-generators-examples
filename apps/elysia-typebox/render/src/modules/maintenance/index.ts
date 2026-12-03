import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { MaintenanceModel } from './model'

export const maintenance = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/maintenance', ({ query }) => { throw new Error('Not implemented') }, {
    query: MaintenanceModel.listMaintenanceQuery,
    response: {
      200: MaintenanceModel.listMaintenanceResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Maintenance'],
      summary: 'List maintenance runs',
      description: 'List scheduled and/or recent maintenance runs for specified resources.\n',
      operationId: 'list-maintenance',
    },
  })
  .get('/maintenance/:maintenanceRunID', ({ params }) => { throw new Error('Not implemented') }, {
    params: MaintenanceModel.retrieveMaintenanceParams,
    response: {
      200: MaintenanceModel.retrieveMaintenanceResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Maintenance'],
      summary: 'Retrieve maintenance run',
      description: 'Retrieve the maintenance run with the provided ID.',
      operationId: 'retrieve-maintenance',
    },
  })
  .patch('/maintenance/:maintenanceRunID', ({ body }) => { throw new Error('Not implemented') }, {
    body: MaintenanceModel.updateMaintenanceBody,
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Maintenance'],
      summary: 'Update maintenance run',
      description:
        "Update the maintenance run with the provided ID.\n\nUpdates from this endpoint are asynchronous. To check your update's status, use the [Retrieve maintenance run](https://api-docs.render.com/reference/retrieve-maintenance) endpoint.\n",
      operationId: 'update-maintenance',
    },
  })
  .post('/maintenance/:maintenanceRunID/trigger', () => { throw new Error('Not implemented') }, {
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Maintenance'],
      summary: 'Trigger maintenance run',
      description:
        "Trigger the scheduled maintenance run with the provided ID.\n\nTriggering maintenance is asynchronous. To check whether maintenance has started, use the [Retrieve maintenance run](https://api-docs.render.com/reference/retrieve-maintenance) endpoint.\n\nAs maintenance progresses, the run's `state` will change from `scheduled` to other values, such as `in_progress` and `succeeded`.\n",
      operationId: 'trigger-maintenance',
    },
  })
