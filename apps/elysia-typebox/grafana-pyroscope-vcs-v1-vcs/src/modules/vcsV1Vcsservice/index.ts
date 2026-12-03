import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  VcsV1CommitAuthorSchema,
  VcsV1CommitInfoSchema,
  VcsV1GetCommitRequestSchema,
  VcsV1GetCommitResponseSchema,
  VcsV1GetCommitsRequestSchema,
  VcsV1GetCommitsResponseSchema,
  VcsV1GetFileRequestSchema,
  VcsV1GetFileResponseSchema,
  VcsV1GithubAppRequestSchema,
  VcsV1GithubAppResponseSchema,
  VcsV1GithubLoginRequestSchema,
  VcsV1GithubLoginResponseSchema,
  VcsV1GithubRefreshRequestSchema,
  VcsV1GithubRefreshResponseSchema,
} from '../../components/schemas'
import { VcsV1VcsserviceModel } from './model'

export const vcsV1Vcsservice = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    VcsV1CommitAuthor: VcsV1CommitAuthorSchema,
    VcsV1CommitInfo: VcsV1CommitInfoSchema,
    VcsV1GetCommitRequest: VcsV1GetCommitRequestSchema,
    VcsV1GetCommitResponse: VcsV1GetCommitResponseSchema,
    VcsV1GetCommitsRequest: VcsV1GetCommitsRequestSchema,
    VcsV1GetCommitsResponse: VcsV1GetCommitsResponseSchema,
    VcsV1GetFileRequest: VcsV1GetFileRequestSchema,
    VcsV1GetFileResponse: VcsV1GetFileResponseSchema,
    VcsV1GithubAppRequest: VcsV1GithubAppRequestSchema,
    VcsV1GithubAppResponse: VcsV1GithubAppResponseSchema,
    VcsV1GithubLoginRequest: VcsV1GithubLoginRequestSchema,
    VcsV1GithubLoginResponse: VcsV1GithubLoginResponseSchema,
    VcsV1GithubRefreshRequest: VcsV1GithubRefreshRequestSchema,
    VcsV1GithubRefreshResponse: VcsV1GithubRefreshResponseSchema,
  })
  .post('/vcs.v1.VCSService/GetCommit', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VcsV1VcsserviceModel.vcsV1VCSServiceGetCommitHeaders,
    body: 'VcsV1GetCommitRequest',
    response: { 200: 'VcsV1GetCommitResponse', default: 'ConnectError' },
    detail: {
      tags: ['vcs.v1.VCSService'],
      summary: 'GetCommit',
      operationId: 'vcs.v1.VCSService.GetCommit',
    },
  })
  .post('/vcs.v1.VCSService/GetCommits', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VcsV1VcsserviceModel.vcsV1VCSServiceGetCommitsHeaders,
    body: 'VcsV1GetCommitsRequest',
    response: { 200: 'VcsV1GetCommitsResponse', default: 'ConnectError' },
    detail: {
      tags: ['vcs.v1.VCSService'],
      summary: 'GetCommits',
      operationId: 'vcs.v1.VCSService.GetCommits',
    },
  })
  .post('/vcs.v1.VCSService/GetFile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VcsV1VcsserviceModel.vcsV1VCSServiceGetFileHeaders,
    body: 'VcsV1GetFileRequest',
    response: { 200: 'VcsV1GetFileResponse', default: 'ConnectError' },
    detail: {
      tags: ['vcs.v1.VCSService'],
      summary: 'GetFile',
      operationId: 'vcs.v1.VCSService.GetFile',
    },
  })
  .post('/vcs.v1.VCSService/GithubApp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VcsV1VcsserviceModel.vcsV1VCSServiceGithubAppHeaders,
    body: 'VcsV1GithubAppRequest',
    response: { 200: 'VcsV1GithubAppResponse', default: 'ConnectError' },
    detail: {
      tags: ['vcs.v1.VCSService'],
      summary: 'GithubApp',
      operationId: 'vcs.v1.VCSService.GithubApp',
    },
  })
  .post('/vcs.v1.VCSService/GithubLogin', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VcsV1VcsserviceModel.vcsV1VCSServiceGithubLoginHeaders,
    body: 'VcsV1GithubLoginRequest',
    response: { 200: 'VcsV1GithubLoginResponse', default: 'ConnectError' },
    detail: {
      tags: ['vcs.v1.VCSService'],
      summary: 'GithubLogin',
      operationId: 'vcs.v1.VCSService.GithubLogin',
    },
  })
  .post('/vcs.v1.VCSService/GithubRefresh', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VcsV1VcsserviceModel.vcsV1VCSServiceGithubRefreshHeaders,
    body: 'VcsV1GithubRefreshRequest',
    response: { 200: 'VcsV1GithubRefreshResponse', default: 'ConnectError' },
    detail: {
      tags: ['vcs.v1.VCSService'],
      summary: 'GithubRefresh',
      operationId: 'vcs.v1.VCSService.GithubRefresh',
    },
  })
