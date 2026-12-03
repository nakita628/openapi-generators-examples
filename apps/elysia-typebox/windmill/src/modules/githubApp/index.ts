import { Elysia, t } from 'elysia'
import { GithubInstallationsSchema } from '../../components/schemas'
import { GithubAppModel } from './model'

export const githubApp = new Elysia()
  .model({ GithubInstallations: GithubInstallationsSchema })
  .get('/github_app/connected_repositories', ({ query }) => { throw new Error('Not implemented') }, {
    query: GithubAppModel.getGlobalConnectedRepositoriesQuery,
    response: { 200: 'GithubInstallations' },
    detail: {
      tags: ['Git Sync'],
      summary: 'get connected repositories',
      operationId: 'getGlobalConnectedRepositories',
    },
  })
  .get('/github_app/ghes_config', () => { throw new Error('Not implemented') }, {
    response: { 200: GithubAppModel.getGhesConfigResponse200 },
    detail: {
      tags: ['Git Sync'],
      summary: 'Get GHES app config',
      description:
        'Returns the GitHub Enterprise Server app configuration (without private key) for constructing the installation URL',
      operationId: 'getGhesConfig',
    },
  })
  .get('/github_app/ghes/discover', () => { throw new Error('Not implemented') }, {
    response: { 200: GithubAppModel.discoverGhesInstallationsResponse200 },
    detail: {
      tags: ['Git Sync'],
      summary: 'Discover GHES App installations',
      description:
        'Lists every installation the configured self-managed GitHub App can see,\nannotated with the workspaces in this Windmill instance the\ninstallation is currently assigned to. Super-admin only.\n',
      operationId: 'discoverGhesInstallations',
    },
  })
  .post('/github_app/ghes/assign', ({ body }) => { throw new Error('Not implemented') }, {
    body: GithubAppModel.assignGhesInstallationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Git Sync'],
      summary: 'Assign GHES installation to a workspace',
      description:
        'Assigns a discovered GHES App installation to a workspace. The resulting\ninstallation is marked as admin-provisioned, so workspace admins cannot\nremove it. Super-admin only.\n',
      operationId: 'assignGhesInstallation',
    },
  })
  .delete('/github_app/ghes/assign/:workspace_id/:installation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GithubAppModel.unassignGhesInstallationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Git Sync'],
      summary: 'Unassign GHES installation from a workspace',
      description:
        'Removes an installation (admin-provisioned or otherwise) from a\nworkspace. Super-admin only. Does not affect the installation on the\nGitHub side.\n',
      operationId: 'unassignGhesInstallation',
    },
  })
