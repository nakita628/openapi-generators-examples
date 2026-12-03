import { Hono } from 'hono'
import {
  getMacieHandler,
  postMacieHandler,
  deleteMacieHandler,
  patchMacieHandler,
  patchMacieMembersIdHandler,
} from '../routes'

export const macieHandler = new Hono()
  .get(
    '/macie',
    getMacieHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/macie',
    postMacieHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/macie',
    deleteMacieHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/macie',
    patchMacieHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/macie/members/:id',
    patchMacieMembersIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
