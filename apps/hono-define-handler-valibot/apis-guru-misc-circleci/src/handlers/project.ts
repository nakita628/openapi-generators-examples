import { Hono } from 'hono'
import {
  getProjectUsernameProjectHandler,
  postProjectUsernameProjectHandler,
  deleteProjectUsernameProjectBuildCacheHandler,
  getProjectUsernameProjectCheckoutKeyHandler,
  postProjectUsernameProjectCheckoutKeyHandler,
  getProjectUsernameProjectCheckoutKeyFingerprintHandler,
  deleteProjectUsernameProjectCheckoutKeyFingerprintHandler,
  getProjectUsernameProjectEnvvarHandler,
  postProjectUsernameProjectEnvvarHandler,
  getProjectUsernameProjectEnvvarNameHandler,
  deleteProjectUsernameProjectEnvvarNameHandler,
  postProjectUsernameProjectSshKeyHandler,
  postProjectUsernameProjectTreeBranchHandler,
  getProjectUsernameProjectBuildNumHandler,
  getProjectUsernameProjectBuildNumArtifactsHandler,
  postProjectUsernameProjectBuildNumCancelHandler,
  postProjectUsernameProjectBuildNumRetryHandler,
  getProjectUsernameProjectBuildNumTestsHandler,
} from '../routes'

export const projectHandler = new Hono()
  .get(
    '/project/:username/:project',
    getProjectUsernameProjectHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:username/:project',
    postProjectUsernameProjectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:username/:project/build-cache',
    deleteProjectUsernameProjectBuildCacheHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:username/:project/checkout-key',
    getProjectUsernameProjectCheckoutKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:username/:project/checkout-key',
    postProjectUsernameProjectCheckoutKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:username/:project/checkout-key/:fingerprint',
    getProjectUsernameProjectCheckoutKeyFingerprintHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:username/:project/checkout-key/:fingerprint',
    deleteProjectUsernameProjectCheckoutKeyFingerprintHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:username/:project/envvar',
    getProjectUsernameProjectEnvvarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:username/:project/envvar',
    postProjectUsernameProjectEnvvarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:username/:project/envvar/:name',
    getProjectUsernameProjectEnvvarNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:username/:project/envvar/:name',
    deleteProjectUsernameProjectEnvvarNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:username/:project/ssh-key',
    postProjectUsernameProjectSshKeyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:username/:project/tree/:branch',
    postProjectUsernameProjectTreeBranchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:username/:project/:build_num',
    getProjectUsernameProjectBuildNumHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:username/:project/:build_num/artifacts',
    getProjectUsernameProjectBuildNumArtifactsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:username/:project/:build_num/cancel',
    postProjectUsernameProjectBuildNumCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:username/:project/:build_num/retry',
    postProjectUsernameProjectBuildNumRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:username/:project/:build_num/tests',
    getProjectUsernameProjectBuildNumTestsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
