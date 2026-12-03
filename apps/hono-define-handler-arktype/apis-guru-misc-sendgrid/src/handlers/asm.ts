import { Hono } from 'hono'
import {
  getAsmGroupsHandler,
  postAsmGroupsHandler,
  getAsmGroupsGroupIdHandler,
  deleteAsmGroupsGroupIdHandler,
  patchAsmGroupsGroupIdHandler,
  getAsmGroupsGroupIdSuppressionsHandler,
  postAsmGroupsGroupIdSuppressionsHandler,
  postAsmGroupsGroupIdSuppressionsSearchHandler,
  deleteAsmGroupsGroupIdSuppressionsEmailHandler,
  getAsmSuppressionsHandler,
  postAsmSuppressionsGlobalHandler,
  getAsmSuppressionsGlobalEmailHandler,
  deleteAsmSuppressionsGlobalEmailHandler,
  getAsmSuppressionsEmailHandler,
} from '../routes'

export const asmHandler = new Hono()
  .get(
    '/asm/groups',
    getAsmGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asm/groups',
    postAsmGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/asm/groups/:group_id',
    getAsmGroupsGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/asm/groups/:group_id',
    deleteAsmGroupsGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/asm/groups/:group_id',
    patchAsmGroupsGroupIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/asm/groups/:group_id/suppressions',
    getAsmGroupsGroupIdSuppressionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asm/groups/:group_id/suppressions',
    postAsmGroupsGroupIdSuppressionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asm/groups/:group_id/suppressions/search',
    postAsmGroupsGroupIdSuppressionsSearchHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/asm/groups/:group_id/suppressions/:email',
    deleteAsmGroupsGroupIdSuppressionsEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/asm/suppressions',
    getAsmSuppressionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asm/suppressions/global',
    postAsmSuppressionsGlobalHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/asm/suppressions/global/:email',
    getAsmSuppressionsGlobalEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/asm/suppressions/global/:email',
    deleteAsmSuppressionsGlobalEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/asm/suppressions/:email',
    getAsmSuppressionsEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
