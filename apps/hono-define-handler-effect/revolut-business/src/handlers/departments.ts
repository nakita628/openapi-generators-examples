import { Hono } from 'hono'
import {
  getDepartmentsHandler,
  postDepartmentsHandler,
  getDepartmentsDepartmentIdHandler,
  deleteDepartmentsDepartmentIdHandler,
  patchDepartmentsDepartmentIdHandler,
} from '../routes'

export const departmentsHandler = new Hono()
  .get(
    '/departments',
    getDepartmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/departments',
    postDepartmentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/departments/:department_id',
    getDepartmentsDepartmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/departments/:department_id',
    deleteDepartmentsDepartmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/departments/:department_id',
    patchDepartmentsDepartmentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
