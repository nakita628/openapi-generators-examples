import { Hono } from 'hono'
import {
  get20UsersUsernameHandler,
  get20RepositoriesUsernameHandler,
  get20RepositoriesUsernameSlugHandler,
  get20RepositoriesUsernameSlugPullrequestsHandler,
  get20RepositoriesUsernameSlugPullrequestsPidHandler,
  post20RepositoriesUsernameSlugPullrequestsPidMergeHandler,
} from '../routes'

export const _20Handler = new Hono()
  .get(
    '/2.0/users/:username',
    get20UsersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2.0/repositories/:username',
    get20RepositoriesUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2.0/repositories/:username/:slug',
    get20RepositoriesUsernameSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests',
    get20RepositoriesUsernameSlugPullrequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests/:pid',
    get20RepositoriesUsernameSlugPullrequestsPidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2.0/repositories/:username/:slug/pullrequests/:pid/merge',
    post20RepositoriesUsernameSlugPullrequestsPidMergeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
