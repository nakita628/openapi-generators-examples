import { Elysia, t } from 'elysia'
import {
  EntityResponseSchema,
  JsonForecastResponseSchema,
  MethodDtoSchema,
  NewEntityRequestSchema,
  NewModelRequestSchema,
  NewTokenRequestSchema,
  NewUserRequestSchema,
  PlanningLevelDataDtoSchema,
  ToggleRequestSchema,
  ToggleUserRequestSchema,
} from '../../components/schemas'
import { AdministrationModel } from './model'

export const administration = new Elysia()
  .model({
    EntityResponse: EntityResponseSchema,
    JsonForecastResponse: JsonForecastResponseSchema,
    MethodDto: MethodDtoSchema,
    NewEntityRequest: NewEntityRequestSchema,
    NewModelRequest: NewModelRequestSchema,
    NewTokenRequest: NewTokenRequestSchema,
    NewUserRequest: NewUserRequestSchema,
    PlanningLevelDataDto: PlanningLevelDataDtoSchema,
    ToggleRequest: ToggleRequestSchema,
    ToggleUserRequest: ToggleUserRequestSchema,
  })
  .get('/administration/entity', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AdministrationModel.getAdministrationEntityHeaders,
    response: { 200: AdministrationModel.getAdministrationEntityResponse200 },
    detail: {
      tags: ['Administration'],
      summary: 'Get all organizations',
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      operationId: 'getAdministrationEntity',
    },
  })
  .put('/administration/entity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdministrationModel.putAdministrationEntityHeaders,
    body: 'ToggleRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Administration'],
      summary: 'Pause organization',
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      operationId: 'putAdministrationEntity',
    },
  })
  .post('/administration/entity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdministrationModel.postAdministrationEntityHeaders,
    body: 'NewEntityRequest',
    response: { 200: AdministrationModel.postAdministrationEntityResponse200 },
    detail: {
      tags: ['Administration'],
      summary: 'Create organization',
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      operationId: 'postAdministrationEntity',
    },
  })
  .delete('/administration/entity/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AdministrationModel.deleteAdministrationEntityByIdParams,
    headers: AdministrationModel.deleteAdministrationEntityByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Administration'],
      summary: 'Delete organization',
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      operationId: 'deleteAdministrationEntityById',
    },
  })
  .post('/administration/file-to-json', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdministrationModel.postAdministrationFileToJsonHeaders,
    body: AdministrationModel.postAdministrationFileToJsonBody,
    response: { 200: 'JsonForecastResponse' },
    detail: {
      tags: ['Administration'],
      summary: 'Transform data file to JSON format',
      description: 'Transform data file to JSON format',
      operationId: 'postAdministrationFileToJson',
    },
  })
  .get('/administration/model', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AdministrationModel.getAdministrationModelHeaders,
    response: { 200: AdministrationModel.getAdministrationModelResponse200 },
    detail: {
      tags: ['Administration'],
      summary: 'Get all common Models',
      description: 'Returns models that are common for all Organizations',
      operationId: 'getAdministrationModel',
    },
  })
  .post('/administration/model', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdministrationModel.postAdministrationModelHeaders,
    body: 'NewModelRequest',
    response: { 200: 'MethodDto' },
    detail: {
      tags: ['Administration'],
      summary: 'Register new forecasting model',
      description: 'Register new forecasting model for all organziations',
      operationId: 'postAdministrationModel',
    },
  })
  .get('/administration/model/:entityId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AdministrationModel.getAdministrationModelByEntityIdParams,
    headers: AdministrationModel.getAdministrationModelByEntityIdHeaders,
    response: { 200: AdministrationModel.getAdministrationModelByEntityIdResponse200 },
    detail: {
      tags: ['Administration'],
      summary: 'Get Models for Organization',
      description: 'Returns models registered for Organization',
      operationId: 'getAdministrationModelByEntityId',
    },
  })
  .post('/administration/model/:entityId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AdministrationModel.postAdministrationModelByEntityIdParams,
    headers: AdministrationModel.postAdministrationModelByEntityIdHeaders,
    body: 'NewModelRequest',
    response: { 200: 'MethodDto' },
    detail: {
      tags: ['Administration'],
      summary: 'Register new forecasting model',
      description: 'Register new forecasting model for single organziation',
      operationId: 'postAdministrationModelByEntityId',
    },
  })
  .post('/administration/planning-level/lock', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AdministrationModel.postAdministrationPlanningLevelLockHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Administration'],
      summary: 'Lock planning level',
      description: 'Lock planning level against modification. This is an Enterprise feature.',
      operationId: 'postAdministrationPlanningLevelLock',
    },
  })
  .delete('/administration/planning-level/:entityId/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AdministrationModel.deleteAdministrationPlanningLevelByEntityIdByIdParams,
    headers: AdministrationModel.deleteAdministrationPlanningLevelByEntityIdByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Administration'],
      summary: 'Delete planning level',
      description: 'Delete planning level. This is an Enterprise feature.',
      operationId: 'deleteAdministrationPlanningLevelByEntityIdById',
    },
  })
  .post('/administration/token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdministrationModel.postAdministrationTokenHeaders,
    body: 'NewTokenRequest',
    response: { 200: AdministrationModel.postAdministrationTokenResponse200 },
    detail: {
      tags: ['Administration'],
      summary: 'Issue a token',
      description: 'This is an iCUE only endpoint.',
      operationId: 'postAdministrationToken',
    },
  })
  .put('/administration/user', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AdministrationModel.putAdministrationUserHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Administration'],
      summary: 'Update user',
      description: 'Update user',
      operationId: 'putAdministrationUser',
    },
  })
  .post('/administration/user', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdministrationModel.postAdministrationUserHeaders,
    body: 'NewUserRequest',
    response: { 200: AdministrationModel.postAdministrationUserResponse200 },
    detail: {
      tags: ['Administration'],
      summary: 'Create user',
      description:
        'Create new user for entity/organization. This can be done by entity administrator.',
      operationId: 'postAdministrationUser',
    },
  })
  .put('/administration/user/lock', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdministrationModel.putAdministrationUserLockHeaders,
    body: 'ToggleUserRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Administration'],
      summary: 'Lock user',
      description: "After lock user won't be able to use iCUE API endpoints.",
      operationId: 'putAdministrationUserLock',
    },
  })
  .get('/administration/user/:entityId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AdministrationModel.getAdministrationUserByEntityIdParams,
    headers: AdministrationModel.getAdministrationUserByEntityIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Administration'],
      summary: 'Get all users',
      description: 'Get all users',
      operationId: 'getAdministrationUserByEntityId',
    },
  })
  .delete('/administration/user/:entityId/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AdministrationModel.deleteAdministrationUserByEntityIdByIdParams,
    headers: AdministrationModel.deleteAdministrationUserByEntityIdByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Administration'],
      summary: 'Delete user',
      description: 'Delete user',
      operationId: 'deleteAdministrationUserByEntityIdById',
    },
  })
