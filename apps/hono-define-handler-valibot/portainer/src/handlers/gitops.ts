import { Hono } from 'hono'
import {
  postGitopsRepoFilePreviewHandler,
  getGitopsSourcesHandler,
  getGitopsSourcesIdHandler,
  putGitopsSourcesIdHandler,
  deleteGitopsSourcesIdHandler,
  putGitopsSourcesIdAccessHandler,
  postGitopsSourcesIdTestHandler,
  getGitopsSourcesIdWorkflowsHandler,
  postGitopsSourcesGitHandler,
  getGitopsSourcesSummaryHandler,
  postGitopsSourcesTestHandler,
  getGitopsWorkflowsHandler,
  getGitopsWorkflowsIdHandler,
  getGitopsWorkflowsSummaryHandler,
} from '../routes'

export const gitopsHandler = new Hono()
  .post(
    '/gitops/repo/file/preview',
    postGitopsRepoFilePreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gitops/sources',
    getGitopsSourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gitops/sources/:id',
    getGitopsSourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/gitops/sources/:id',
    putGitopsSourcesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/gitops/sources/:id',
    deleteGitopsSourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/gitops/sources/:id/access',
    putGitopsSourcesIdAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gitops/sources/:id/test',
    postGitopsSourcesIdTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gitops/sources/:id/workflows',
    getGitopsSourcesIdWorkflowsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gitops/sources/git',
    postGitopsSourcesGitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gitops/sources/summary',
    getGitopsSourcesSummaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gitops/sources/test',
    postGitopsSourcesTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gitops/workflows',
    getGitopsWorkflowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gitops/workflows/:id',
    getGitopsWorkflowsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gitops/workflows/summary',
    getGitopsWorkflowsSummaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
