import { Hono } from 'hono'
import {
  postIamRoleIdAssumeHandler,
  getIamRoleIdHandler,
  putIamRoleIdHandler,
  deleteIamRoleIdHandler,
  putIamRoleIdPolicyHandler,
  getIamRoleHandler,
  postIamRoleHandler,
} from '../routes'

export const iamRoleHandler = new Hono()
  .post(
    '/iam-role/:id/assume',
    postIamRoleIdAssumeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/iam-role/:id',
    getIamRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/iam-role/:id',
    putIamRoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/iam-role/:id',
    deleteIamRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/iam-role/:id:policy',
    putIamRoleIdPolicyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/iam-role',
    getIamRoleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/iam-role',
    postIamRoleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
