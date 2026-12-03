import { Hono } from 'hono'
import {
  getAdministrationEntityHandler,
  putAdministrationEntityHandler,
  postAdministrationEntityHandler,
  deleteAdministrationEntityIdHandler,
  postAdministrationFileToJsonHandler,
  getAdministrationModelHandler,
  postAdministrationModelHandler,
  getAdministrationModelEntityIdHandler,
  postAdministrationModelEntityIdHandler,
  postAdministrationPlanningLevelLockHandler,
  deleteAdministrationPlanningLevelEntityIdIdHandler,
  postAdministrationTokenHandler,
  putAdministrationUserHandler,
  postAdministrationUserHandler,
  putAdministrationUserLockHandler,
  getAdministrationUserEntityIdHandler,
  deleteAdministrationUserEntityIdIdHandler,
} from '../routes'

export const administrationHandler = new Hono()
  .get(
    '/administration/entity',
    getAdministrationEntityHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/administration/entity',
    putAdministrationEntityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/administration/entity',
    postAdministrationEntityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/administration/entity/:id',
    deleteAdministrationEntityIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/administration/file-to-json',
    postAdministrationFileToJsonHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/administration/model',
    getAdministrationModelHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/administration/model',
    postAdministrationModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/administration/model/:entityId',
    getAdministrationModelEntityIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/administration/model/:entityId',
    postAdministrationModelEntityIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/administration/planning-level/lock',
    postAdministrationPlanningLevelLockHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/administration/planning-level/:entityId/:id',
    deleteAdministrationPlanningLevelEntityIdIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/administration/token',
    postAdministrationTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/administration/user',
    putAdministrationUserHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/administration/user',
    postAdministrationUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/administration/user/lock',
    putAdministrationUserLockHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/administration/user/:entityId',
    getAdministrationUserEntityIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/administration/user/:entityId/:id',
    deleteAdministrationUserEntityIdIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
