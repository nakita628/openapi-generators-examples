import { Elysia } from 'elysia'
import {
  ActionSchema,
  ClientSchema,
  CursorSchema,
  CursorCollectionSchema,
  DateTimeRFC3339Schema,
  DetailsSchema,
  ErrorSchema,
  IntrospectionSchema,
  ItemUsageSchema,
  ItemUsageItemsSchema,
  ResetCursorSchema,
  SignInAttemptSchema,
  SignInAttemptItemsSchema,
  UUIDSchema,
  UserSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Action: ActionSchema,
    Client: ClientSchema,
    Cursor: CursorSchema,
    CursorCollection: CursorCollectionSchema,
    DateTimeRFC3339: DateTimeRFC3339Schema,
    Details: DetailsSchema,
    Error: ErrorSchema,
    Introspection: IntrospectionSchema,
    ItemUsage: ItemUsageSchema,
    ItemUsageItems: ItemUsageItemsSchema,
    ResetCursor: ResetCursorSchema,
    SignInAttempt: SignInAttemptSchema,
    SignInAttemptItems: SignInAttemptItemsSchema,
    UUID: UUIDSchema,
    User: UserSchema,
  })
  .get('/api/auth/introspect', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Introspection', 401: 'Error', default: 'Error' },
    detail: {
      tags: ['auth'],
      summary: 'Performs introspection of the provided Bearer JWT token',
      operationId: 'getAuthIntrospect',
      security: [{ jwtsa: [] }],
    },
  })
  .post('/api/v1/itemusages', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.getItemUsagesBody,
    response: { 200: 'ItemUsageItems', 401: 'Error', default: 'Error' },
    detail: {
      tags: ['api-v1'],
      summary: 'Retrieves item usages',
      description: 'This endpoint requires your JSON Web Token to have the *itemusages* feature.',
      operationId: 'getItemUsages',
      security: [{ jwtsa: [] }],
    },
  })
  .post('/api/v1/signinattempts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.getSignInAttemptsBody,
    response: { 200: 'SignInAttemptItems', 401: 'Error', default: 'Error' },
    detail: {
      tags: ['api-v1'],
      summary: 'Retrieves sign-in attempts',
      description:
        'This endpoint requires your JSON Web Token to have the *signinattempts* feature.',
      operationId: 'getSignInAttempts',
      security: [{ jwtsa: [] }],
    },
  })
