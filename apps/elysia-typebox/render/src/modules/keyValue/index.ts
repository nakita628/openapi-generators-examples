import { Elysia, t } from 'elysia'
import {
  CidrBlockAndDescriptionSchema,
  CursorSchema,
  DatabaseStatusSchema,
  ErrorSchema,
  KeyValueSchema,
  KeyValueConnectionInfoSchema,
  KeyValueDetailSchema,
  KeyValueOptionsSchema,
  KeyValuePATCHInputSchema,
  KeyValuePOSTInputSchema,
  KeyValuePlanSchema,
  KeyValueWithCursorSchema,
  MaxmemoryPolicySchema,
  OwnerSchema,
  PersistenceModeSchema,
  RegionSchema,
} from '../../components/schemas'
import { KeyValueModel } from './model'

export const keyValue = new Elysia()
  .model({
    CidrBlockAndDescription: CidrBlockAndDescriptionSchema,
    Cursor: CursorSchema,
    DatabaseStatus: DatabaseStatusSchema,
    Error: ErrorSchema,
    KeyValue: KeyValueSchema,
    KeyValueConnectionInfo: KeyValueConnectionInfoSchema,
    KeyValueDetail: KeyValueDetailSchema,
    KeyValueOptions: KeyValueOptionsSchema,
    KeyValuePATCHInput: KeyValuePATCHInputSchema,
    KeyValuePOSTInput: KeyValuePOSTInputSchema,
    KeyValuePlan: KeyValuePlanSchema,
    KeyValueWithCursor: KeyValueWithCursorSchema,
    MaxmemoryPolicy: MaxmemoryPolicySchema,
    Owner: OwnerSchema,
    PersistenceMode: PersistenceModeSchema,
    Region: RegionSchema,
  })
  .get('/key-value', ({ query }) => { throw new Error('Not implemented') }, {
    query: KeyValueModel.listKeyValueQuery,
    response: {
      200: KeyValueModel.listKeyValueResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Key Value'],
      summary: 'List Key Value instances',
      description:
        'List Key Value instances matching the provided filters. If no filters are provided, all Key Value instances are returned.\n',
      operationId: 'list-key-value',
    },
  })
  .post('/key-value', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'KeyValuePOSTInput',
    response: {
      201: 'KeyValueDetail',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Key Value'],
      summary: 'Create Key Value instance',
      description: 'Create a new Key Value instance.\n',
      operationId: 'create-key-value',
    },
  })
  .get('/key-value/:redisId', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeyValueModel.retrieveKeyValueParams,
    response: {
      200: 'KeyValueDetail',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Key Value'],
      summary: 'Retrieve Key Value instance',
      description: 'Retrieve a Key Value instance by ID.\n',
      operationId: 'retrieve-key-value',
    },
  })
  .delete('/key-value/:redisId', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeyValueModel.deleteKeyValueParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Key Value'],
      summary: 'Delete Key Value instance',
      description: 'Delete a Key Value instance by ID.\n',
      operationId: 'delete-key-value',
    },
  })
  .patch('/key-value/:redisId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KeyValueModel.updateKeyValueParams,
    body: 'KeyValuePATCHInput',
    response: {
      200: 'KeyValueDetail',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Key Value'],
      summary: 'Update Key Value instance',
      description:
        'Update a Key Value instance by ID. Note that changing your plan, max memory policy, or persistence mode will restart your Key Value instance.\n',
      operationId: 'update-key-value',
    },
  })
  .get('/key-value/:redisId/connection-info', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeyValueModel.retrieveKeyValueConnectionInfoParams,
    response: {
      200: 'KeyValueConnectionInfo',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Key Value'],
      summary: 'Retrieve Key Value connection info',
      description:
        'Retrieve connection info for a Key Value instance by ID. Connection info includes sensitive information.\n',
      operationId: 'retrieve-key-value-connection-info',
    },
  })
  .post('/key-value/:redisId/suspend', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeyValueModel.suspendKeyValueParams,
    response: {
      202: t.Void(),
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
      tags: ['Key Value'],
      summary: 'Suspend Key Value instance',
      description: 'Suspend a Key Value instance by ID.\n',
      operationId: 'suspend-key-value',
    },
  })
  .post('/key-value/:redisId/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeyValueModel.resumeKeyValueParams,
    response: {
      202: t.Void(),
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
      tags: ['Key Value'],
      summary: 'Resume Key Value instance',
      description: 'Resume a Key Value instance by ID.\n',
      operationId: 'resume-key-value',
    },
  })
