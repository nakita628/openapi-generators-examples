import { Hono } from 'hono'
import {
  getMachinesHandler,
  postMachinesHandler,
  getMachinesMachineIdHandler,
  deleteMachinesMachineIdHandler,
  patchMachinesMachineIdHandler,
  getMachinesMachineIdSecretKeyHandler,
  postMachinesMachineIdSecretKeyRotateHandler,
  postMachinesMachineIdScopesHandler,
  deleteMachinesMachineIdScopesOtherMachineIdHandler,
} from '../routes'

export const machinesHandler = new Hono()
  .get(
    '/machines',
    getMachinesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/machines',
    postMachinesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/machines/:machine_id',
    getMachinesMachineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/machines/:machine_id',
    deleteMachinesMachineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/machines/:machine_id',
    patchMachinesMachineIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/machines/:machine_id/secret_key',
    getMachinesMachineIdSecretKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/machines/:machine_id/secret_key/rotate',
    postMachinesMachineIdSecretKeyRotateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/machines/:machine_id/scopes',
    postMachinesMachineIdScopesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/machines/:machine_id/scopes/:other_machine_id',
    deleteMachinesMachineIdScopesOtherMachineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
