import { Elysia, t } from 'elysia'
import {
  CustomFieldDTOSchema,
  CustomFieldsDTOSchema,
  UserDTOSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    CustomFieldDTO: CustomFieldDTOSchema,
    CustomFieldsDTO: CustomFieldsDTOSchema,
    UserDTO: UserDTOSchema,
  })
  .get('/users', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Returns list of simple users representations',
      description: 'Returns list of simple users representations',
      operationId: 'getAllNamesWithIds_1',
    },
  })
  .get('/users/me', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Returns currently signed in user details.',
      description: 'Returns currently signed in user details.',
      operationId: 'getMe',
    },
  })
  .get('/users/me/timeZone', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Returns time zone preferred by user currently signed in.',
      description: 'Returns time zone preferred by user currently signed in.',
      operationId: 'getTimeZone',
    },
  })
  .get('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getById_6Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Returns user details.',
      description: 'Returns user details.',
      operationId: 'getById_6',
    },
  })
  .put('/users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.update_3Params,
    body: 'UserDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Updates an existing user.',
      description: 'Updates an existing user.',
      operationId: 'update_3',
    },
  })
  .get('/users/:userId/customFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getCustomFields_4Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Returns custom fields of a given user.',
      description: 'Returns custom fields of a given user.',
      operationId: 'getCustomFields_4',
    },
  })
  .put('/users/:userId/customFields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateCustomFields_2Params,
    body: 'CustomFieldsDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Updates custom fields of a given user.',
      description: 'Updates custom fields of a given user.',
      operationId: 'updateCustomFields_2',
    },
  })
  .get('/users/:userId/customFields/:customFieldKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getCustomField_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Returns custom field of a given user.',
      description: 'Returns custom field of a given user.',
      operationId: 'getCustomField_1',
    },
  })
  .put('/users/:userId/customFields/:customFieldKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateCustomField_1Params,
    body: 'CustomFieldDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Updates given custom field of a given user.',
      description: 'Updates given custom field of a given user.',
      operationId: 'updateCustomField_1',
    },
  })
  .put('/users/:userId/password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.changePasswordParams,
    body: UsersModel.changePasswordBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      summary: "Sets user's password to a new value.",
      description: "Sets user's password to a new value.",
      operationId: 'changePassword',
    },
  })
