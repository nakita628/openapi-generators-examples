import { Hono } from 'hono'
import {
  postVcsV1VCSServiceGetCommitHandler,
  postVcsV1VCSServiceGetCommitsHandler,
  postVcsV1VCSServiceGetFileHandler,
  postVcsV1VCSServiceGithubAppHandler,
  postVcsV1VCSServiceGithubLoginHandler,
  postVcsV1VCSServiceGithubRefreshHandler,
} from '../routes'

export const vcsV1VcsServiceHandler = new Hono()
  .post(
    '/vcs.v1.VCSService/GetCommit',
    postVcsV1VCSServiceGetCommitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vcs.v1.VCSService/GetCommits',
    postVcsV1VCSServiceGetCommitsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vcs.v1.VCSService/GetFile',
    postVcsV1VCSServiceGetFileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vcs.v1.VCSService/GithubApp',
    postVcsV1VCSServiceGithubAppHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vcs.v1.VCSService/GithubLogin',
    postVcsV1VCSServiceGithubLoginHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vcs.v1.VCSService/GithubRefresh',
    postVcsV1VCSServiceGithubRefreshHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
