import { Hono } from 'hono'
import {
  postInstanceIdCreateSnapshotHandler,
  getInstanceIdPasswordHandler,
  putInstanceIdResizeDiskHandler,
  putInstanceIdResetPasswordHandler,
  putInstanceIdStartHandler,
  postInstanceIdEnableTpmHandler,
  putInstanceIdScaleHandler,
  putInstanceIdStopHandler,
  putInstanceIdAddProtectionHandler,
  deleteInstanceIdFieldHandler,
  putInstanceIdRemoveProtectionHandler,
  putInstanceIdResetHandler,
  getInstanceIdHandler,
  putInstanceIdHandler,
  deleteInstanceIdHandler,
  putInstanceIdRebootHandler,
  getInstanceHandler,
  postInstanceHandler,
  postInstanceInstanceIdRevertSnapshotHandler,
} from '../routes'

export const instanceHandler = new Hono()
  .post(
    '/instance/:id:create-snapshot',
    postInstanceIdCreateSnapshotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/:id:password',
    getInstanceIdPasswordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:id:resize-disk',
    putInstanceIdResizeDiskHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:id:reset-password',
    putInstanceIdResetPasswordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:id:start',
    putInstanceIdStartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instance/:id:enable-tpm',
    postInstanceIdEnableTpmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:id:scale',
    putInstanceIdScaleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:id:stop',
    putInstanceIdStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:id:add-protection',
    putInstanceIdAddProtectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instance/:id/:field',
    deleteInstanceIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:id:remove-protection',
    putInstanceIdRemoveProtectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:id:reset',
    putInstanceIdResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance/:id',
    getInstanceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:id',
    putInstanceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instance/:id',
    deleteInstanceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance/:id:reboot',
    putInstanceIdRebootHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance',
    getInstanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instance',
    postInstanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instance/:instance-id:revert-snapshot',
    postInstanceInstanceIdRevertSnapshotHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
