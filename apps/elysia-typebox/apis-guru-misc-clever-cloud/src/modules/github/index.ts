import { Elysia, t } from 'elysia'
import {
  ApplicationSchema,
  DeploymentSchema,
  FlavorSchema,
  InstanceSchema,
  KeySchema,
  MapSchema,
  TransactionIdSchema,
  VariantSchema,
  VhostSchema,
} from '../../components/schemas'
import { GithubModel } from './model'

export const github = new Elysia()
  .model({
    Application: ApplicationSchema,
    Deployment: DeploymentSchema,
    Flavor: FlavorSchema,
    Instance: InstanceSchema,
    Key: KeySchema,
    Map: MapSchema,
    TransactionId: TransactionIdSchema,
    Variant: VariantSchema,
    Vhost: VhostSchema,
  })
  .get('/github', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TransactionId' },
    detail: { tags: ['all', 'github'], operationId: 'getGithub' },
  })
  .get('/github/applications', () => { throw new Error('Not implemented') }, {
    response: { 200: GithubModel.getGithubApplicationsResponse200 },
    detail: { tags: ['all', 'applications', 'github'], operationId: 'getGithubApplications' },
  })
  .get('/github/callback', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GithubModel.getGithubCallbackQuery,
    headers: GithubModel.getGithubCallbackHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'github'], operationId: 'getGithubCallback' },
  })
  .get('/github/emails', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'github'], operationId: 'getGithubEmails' },
  })
  .get('/github/keys', () => { throw new Error('Not implemented') }, {
    response: { 200: GithubModel.getGithubKeysResponse200 },
    detail: { tags: ['all', 'github'], operationId: 'getGithubKeys' },
  })
  .get('/github/link', ({ query }) => { throw new Error('Not implemented') }, {
    query: GithubModel.getGithubLinkQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'github'], operationId: 'getGithubLink' },
  })
  .delete('/github/link', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'github'], operationId: 'deleteGithubLink' },
  })
  .get('/github/login', ({ query }) => { throw new Error('Not implemented') }, {
    query: GithubModel.getGithubLoginQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'github'], operationId: 'getGithubLogin' },
  })
  .post('/github/redeploy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GithubModel.postGithubRedeployHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'github'], operationId: 'postGithubRedeploy' },
  })
  .get('/github/signup', ({ query }) => { throw new Error('Not implemented') }, {
    query: GithubModel.getGithubSignupQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'github'], operationId: 'getGithubSignup' },
  })
  .post('/github/signup', ({ query }) => { throw new Error('Not implemented') }, {
    query: GithubModel.postGithubSignupQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'github'], operationId: 'postGithubSignup' },
  })
  .get('/github/username', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'github'], operationId: 'getGithubUsername' },
  })
