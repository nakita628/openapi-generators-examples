import { Elysia, t } from 'elysia'
import {
  MaintenanceWindowSchema,
  PaginationSchema,
  ReferenceSchema,
  ServiceReferenceSchema,
  TeamReferenceSchema,
  UserReferenceSchema,
} from '../../components/schemas'
import { MaintenanceWindowsModel } from './model'

export const maintenanceWindows = new Elysia()
  .model({
    MaintenanceWindow: MaintenanceWindowSchema,
    Pagination: PaginationSchema,
    Reference: ReferenceSchema,
    ServiceReference: ServiceReferenceSchema,
    TeamReference: TeamReferenceSchema,
    UserReference: UserReferenceSchema,
  })
  .get('/maintenance_windows', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MaintenanceWindowsModel.listMaintenanceWindowsQuery,
    headers: MaintenanceWindowsModel.listMaintenanceWindowsHeaders,
    response: {
      200: MaintenanceWindowsModel.listMaintenanceWindowsResponse200,
      400: MaintenanceWindowsModel.listMaintenanceWindowsResponse400,
      401: MaintenanceWindowsModel.listMaintenanceWindowsResponse401,
      403: MaintenanceWindowsModel.listMaintenanceWindowsResponse403,
      429: MaintenanceWindowsModel.listMaintenanceWindowsResponse429,
    },
    detail: {
      tags: ['Maintenance Windows'],
      summary: 'List maintenance windows',
      description:
        'List existing maintenance windows, optionally filtered by service and/or team, or whether they are from the past, present or future.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'listMaintenanceWindows',
    },
  })
  .post('/maintenance_windows', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MaintenanceWindowsModel.createMaintenanceWindowHeaders,
    body: MaintenanceWindowsModel.createMaintenanceWindowBody,
    response: {
      201: MaintenanceWindowsModel.createMaintenanceWindowResponse201,
      400: MaintenanceWindowsModel.createMaintenanceWindowResponse400,
      401: MaintenanceWindowsModel.createMaintenanceWindowResponse401,
      403: MaintenanceWindowsModel.createMaintenanceWindowResponse403,
      429: MaintenanceWindowsModel.createMaintenanceWindowResponse429,
    },
    detail: {
      tags: ['Maintenance Windows'],
      summary: 'Create a maintenance window',
      description:
        'Create a new maintenance window for the specified services. No new incidents will be created for a service that is in maintenance.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'createMaintenanceWindow',
    },
  })
  .get('/maintenance_windows/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: MaintenanceWindowsModel.getMaintenanceWindowParams,
    query: MaintenanceWindowsModel.getMaintenanceWindowQuery,
    headers: MaintenanceWindowsModel.getMaintenanceWindowHeaders,
    response: {
      200: MaintenanceWindowsModel.getMaintenanceWindowResponse200,
      401: MaintenanceWindowsModel.getMaintenanceWindowResponse401,
      403: MaintenanceWindowsModel.getMaintenanceWindowResponse403,
      404: MaintenanceWindowsModel.getMaintenanceWindowResponse404,
      429: MaintenanceWindowsModel.getMaintenanceWindowResponse429,
    },
    detail: {
      tags: ['Maintenance Windows'],
      summary: 'Get a maintenance window',
      description:
        'Get an existing maintenance window.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'getMaintenanceWindow',
    },
  })
  .put('/maintenance_windows/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: MaintenanceWindowsModel.updateMaintenanceWindowParams,
    headers: MaintenanceWindowsModel.updateMaintenanceWindowHeaders,
    body: MaintenanceWindowsModel.updateMaintenanceWindowBody,
    response: {
      200: MaintenanceWindowsModel.updateMaintenanceWindowResponse200,
      400: MaintenanceWindowsModel.updateMaintenanceWindowResponse400,
      401: MaintenanceWindowsModel.updateMaintenanceWindowResponse401,
      403: MaintenanceWindowsModel.updateMaintenanceWindowResponse403,
      404: MaintenanceWindowsModel.updateMaintenanceWindowResponse404,
      429: MaintenanceWindowsModel.updateMaintenanceWindowResponse429,
    },
    detail: {
      tags: ['Maintenance Windows'],
      summary: 'Update a maintenance window',
      description:
        'Update an existing maintenance window.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'updateMaintenanceWindow',
    },
  })
  .delete('/maintenance_windows/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MaintenanceWindowsModel.deleteMaintenanceWindowParams,
    headers: MaintenanceWindowsModel.deleteMaintenanceWindowHeaders,
    response: {
      204: t.Void(),
      401: MaintenanceWindowsModel.deleteMaintenanceWindowResponse401,
      403: MaintenanceWindowsModel.deleteMaintenanceWindowResponse403,
      404: MaintenanceWindowsModel.deleteMaintenanceWindowResponse404,
      405: t.Void(),
      429: MaintenanceWindowsModel.deleteMaintenanceWindowResponse429,
    },
    detail: {
      tags: ['Maintenance Windows'],
      summary: 'Delete or end a maintenance window',
      description:
        "Delete an existing maintenance window if it's in the future, or end it if it's currently on-going. If the maintenance window has already ended it cannot be deleted.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.write`\n",
      operationId: 'deleteMaintenanceWindow',
    },
  })
