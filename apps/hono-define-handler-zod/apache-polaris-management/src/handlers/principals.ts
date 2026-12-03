import { Hono } from 'hono'
import {
  getPrincipalsHandler,
  postPrincipalsHandler,
  getPrincipalsPrincipalNameHandler,
  putPrincipalsPrincipalNameHandler,
  deletePrincipalsPrincipalNameHandler,
  postPrincipalsPrincipalNameRotateHandler,
  postPrincipalsPrincipalNameResetHandler,
  getPrincipalsPrincipalNamePrincipalRolesHandler,
  putPrincipalsPrincipalNamePrincipalRolesHandler,
  deletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleNameHandler,
} from '../routes'

export const principalsHandler = new Hono()
  .get(
    '/principals',
    getPrincipalsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/principals',
    postPrincipalsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/principals/:principalName',
    getPrincipalsPrincipalNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/principals/:principalName',
    putPrincipalsPrincipalNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/principals/:principalName',
    deletePrincipalsPrincipalNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/principals/:principalName/rotate',
    postPrincipalsPrincipalNameRotateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/principals/:principalName/reset',
    postPrincipalsPrincipalNameResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/principals/:principalName/principal-roles',
    getPrincipalsPrincipalNamePrincipalRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/principals/:principalName/principal-roles',
    putPrincipalsPrincipalNamePrincipalRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/principals/:principalName/principal-roles/:principalRoleName',
    deletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
