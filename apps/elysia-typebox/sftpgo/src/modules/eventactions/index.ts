import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  BaseEventActionSchema,
  BaseEventActionOptionsSchema,
  EventActionCommandConfigSchema,
  EventActionDataRetentionConfigSchema,
  EventActionEmailConfigSchema,
  EventActionFilesystemConfigSchema,
  EventActionFsCompressSchema,
  EventActionHTTPConfigSchema,
  EventActionIDPAccountCheckSchema,
  EventActionPasswordExpirationSchema,
  EventActionTypesSchema,
  EventActionUserInactivitySchema,
  FilesystemActionTypesSchema,
  FolderRetentionSchema,
  HTTPPartSchema,
  KeyValueSchema,
  RenameConfigSchema,
  SecretSchema,
} from '../../components/schemas'
import { EventactionsModel } from './model'

export const eventactions = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    BaseEventAction: BaseEventActionSchema,
    BaseEventActionOptions: BaseEventActionOptionsSchema,
    EventActionCommandConfig: EventActionCommandConfigSchema,
    EventActionDataRetentionConfig: EventActionDataRetentionConfigSchema,
    EventActionEmailConfig: EventActionEmailConfigSchema,
    EventActionFilesystemConfig: EventActionFilesystemConfigSchema,
    EventActionFsCompress: EventActionFsCompressSchema,
    EventActionHTTPConfig: EventActionHTTPConfigSchema,
    EventActionIDPAccountCheck: EventActionIDPAccountCheckSchema,
    EventActionPasswordExpiration: EventActionPasswordExpirationSchema,
    EventActionTypes: EventActionTypesSchema,
    EventActionUserInactivity: EventActionUserInactivitySchema,
    FilesystemActionTypes: FilesystemActionTypesSchema,
    FolderRetention: FolderRetentionSchema,
    HTTPPart: HTTPPartSchema,
    KeyValue: KeyValueSchema,
    RenameConfig: RenameConfigSchema,
    Secret: SecretSchema,
  })
  .get('/eventactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventactionsModel.get_event_actonsQuery,
    response: {
      200: EventactionsModel.get_event_actonsResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['event manager'],
      summary: 'Get event actions',
      description: 'Returns an array with one or more event actions',
      operationId: 'get_event_actons',
    },
  })
  .post('/eventactions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EventactionsModel.add_event_actionQuery,
    body: 'BaseEventAction',
    response: {
      201: 'BaseEventAction',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['event manager'],
      summary: 'Add event action',
      description: 'Adds a new event actions',
      operationId: 'add_event_action',
    },
  })
  .get('/eventactions/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EventactionsModel.get_event_action_by_nameParams,
    query: EventactionsModel.get_event_action_by_nameQuery,
    response: {
      200: 'BaseEventAction',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['event manager'],
      summary: 'Find event actions by name',
      description: 'Returns the event action with the given name if it exists.',
      operationId: 'get_event_action_by_name',
    },
  })
  .put('/eventactions/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventactionsModel.update_event_actionParams,
    body: 'BaseEventAction',
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['event manager'],
      summary: 'Update event action',
      description: 'Updates an existing event action',
      operationId: 'update_event_action',
    },
  })
  .delete('/eventactions/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventactionsModel.delete_event_actionParams,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['event manager'],
      summary: 'Delete event action',
      description: 'Deletes an existing event action',
      operationId: 'delete_event_action',
    },
  })
