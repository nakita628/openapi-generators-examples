import { Elysia, t } from 'elysia'
import {
  BlueprintWithCursorSchema,
  CursorSchema,
  ErrorSchema,
  SyncWithCursorSchema,
} from '../../components/schemas'
import { BlueprintsModel } from './model'

export const blueprints = new Elysia()
  .model({
    BlueprintWithCursor: BlueprintWithCursorSchema,
    Cursor: CursorSchema,
    Error: ErrorSchema,
    SyncWithCursor: SyncWithCursorSchema,
  })
  .get('/blueprints', ({ query }) => { throw new Error('Not implemented') }, {
    query: BlueprintsModel.listBlueprintsQuery,
    response: {
      200: BlueprintsModel.listBlueprintsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Blueprints'],
      summary: 'List Blueprints',
      description:
        'List Blueprints for the specified workspaces. If no workspaces are provided, returns all Blueprints the API key has access to.\n',
      operationId: 'list-blueprints',
    },
  })
  .post('/blueprints/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: BlueprintsModel.validateBlueprintBody,
    response: {
      200: BlueprintsModel.validateBlueprintResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      413: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Blueprints'],
      summary: 'Validate Blueprint',
      description:
        'Validate a `render.yaml` Blueprint file without creating or modifying any resources. This endpoint checks the syntax and structure of the Blueprint, validates that all required fields are present, and returns a plan indicating the resources that would be created.\n\nRequests to this endpoint use `Content-Type: multipart/form-data`. The request body (including the Blueprint file) cannot exceed 10MB in size.\n',
      operationId: 'validate-blueprint',
    },
  })
  .get('/blueprints/:blueprintId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlueprintsModel.retrieveBlueprintParams,
    response: {
      200: BlueprintsModel.retrieveBlueprintResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Blueprints'],
      summary: 'Retrieve Blueprint',
      description: 'Retrieve the Blueprint with the provided ID.\n',
      operationId: 'retrieve-blueprint',
    },
  })
  .delete('/blueprints/:blueprintId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlueprintsModel.disconnectBlueprintParams,
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Blueprints'],
      summary: 'Disconnect Blueprint',
      description:
        'Disconnect the Blueprint with the provided ID.\n\nDisconnecting a Blueprint stops automatic resource syncing via the associated `render.yaml` file. It does not _delete_ any services or other resources that were managed by the blueprint.\n',
      operationId: 'disconnect-blueprint',
    },
  })
  .patch('/blueprints/:blueprintId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BlueprintsModel.updateBlueprintParams,
    body: BlueprintsModel.updateBlueprintBody,
    response: {
      200: BlueprintsModel.updateBlueprintResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Blueprints'],
      summary: 'Update Blueprint',
      description: 'Update the Blueprint with the provided ID.\n',
      operationId: 'update-blueprint',
    },
  })
  .get('/blueprints/:blueprintId/syncs', ({ query }) => { throw new Error('Not implemented') }, {
    query: BlueprintsModel.listBlueprintSyncsQuery,
    response: {
      200: BlueprintsModel.listBlueprintSyncsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Blueprints'],
      summary: 'List Blueprint syncs',
      description:
        'List syncs for the Blueprint with the provided ID.\nSyncs that are planned but not yet approved (in the `created` state) are not included.\n',
      operationId: 'list-blueprint-syncs',
    },
  })
