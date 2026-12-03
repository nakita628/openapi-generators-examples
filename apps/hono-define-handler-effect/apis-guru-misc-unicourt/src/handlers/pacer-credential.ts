import { Hono } from 'hono'
import {
  getPacerCredentialHandler,
  putPacerCredentialHandler,
  getPacerCredentialPacerUserIdHandler,
  deletePacerCredentialPacerUserIdHandler,
} from '../routes'

export const pacerCredentialHandler = new Hono()
  .get(
    '/pacerCredential',
    getPacerCredentialHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/pacerCredential',
    putPacerCredentialHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pacerCredential/:pacerUserId',
    getPacerCredentialPacerUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pacerCredential/:pacerUserId',
    deletePacerCredentialPacerUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
