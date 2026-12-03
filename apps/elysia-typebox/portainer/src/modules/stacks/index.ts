import { Elysia, t } from 'elysia'
import {
  GittypesGitAuthenticationSchema,
  GittypesRepoConfigSchema,
  PortainerAutoUpdateSettingsSchema,
  PortainerPairSchema,
  PortainerResourceAccessLevelSchema,
  PortainerResourceControlSchema,
  PortainerResourceControlTypeSchema,
  PortainerStackSchema,
  PortainerStackDeploymentInfoSchema,
  PortainerStackDeploymentStatusSchema,
  PortainerStackOptionSchema,
  PortainerStackStatusSchema,
  PortainerStackTypeSchema,
  PortainerTeamResourceAccessSchema,
  PortainerUserResourceAccessSchema,
  StacksComposeStackFromFileContentPayloadSchema,
  StacksComposeStackFromGitRepositoryPayloadSchema,
  StacksCreateKubernetesStackResponseSchema,
  StacksKubernetesGitDeploymentPayloadSchema,
  StacksKubernetesManifestURLDeploymentPayloadSchema,
  StacksKubernetesStringDeploymentPayloadSchema,
  StacksStackFileResponseSchema,
  StacksStackGitRedeployPayloadSchema,
  StacksStackGitUpdatePayloadSchema,
  StacksStackMigratePayloadSchema,
  StacksStackResponseSchema,
  StacksSwarmStackFromFileContentPayloadSchema,
  StacksSwarmStackFromGitRepositoryPayloadSchema,
  StacksUpdateSwarmStackPayloadSchema,
} from '../../components/schemas'
import { StacksModel } from './model'

export const stacks = new Elysia()
  .model({
    GittypesGitAuthentication: GittypesGitAuthenticationSchema,
    GittypesRepoConfig: GittypesRepoConfigSchema,
    PortainerAutoUpdateSettings: PortainerAutoUpdateSettingsSchema,
    PortainerPair: PortainerPairSchema,
    PortainerResourceAccessLevel: PortainerResourceAccessLevelSchema,
    PortainerResourceControl: PortainerResourceControlSchema,
    PortainerResourceControlType: PortainerResourceControlTypeSchema,
    PortainerStack: PortainerStackSchema,
    PortainerStackDeploymentInfo: PortainerStackDeploymentInfoSchema,
    PortainerStackDeploymentStatus: PortainerStackDeploymentStatusSchema,
    PortainerStackOption: PortainerStackOptionSchema,
    PortainerStackStatus: PortainerStackStatusSchema,
    PortainerStackType: PortainerStackTypeSchema,
    PortainerTeamResourceAccess: PortainerTeamResourceAccessSchema,
    PortainerUserResourceAccess: PortainerUserResourceAccessSchema,
    StacksComposeStackFromFileContentPayload: StacksComposeStackFromFileContentPayloadSchema,
    StacksComposeStackFromGitRepositoryPayload: StacksComposeStackFromGitRepositoryPayloadSchema,
    StacksCreateKubernetesStackResponse: StacksCreateKubernetesStackResponseSchema,
    StacksKubernetesGitDeploymentPayload: StacksKubernetesGitDeploymentPayloadSchema,
    StacksKubernetesManifestURLDeploymentPayload:
      StacksKubernetesManifestURLDeploymentPayloadSchema,
    StacksKubernetesStringDeploymentPayload: StacksKubernetesStringDeploymentPayloadSchema,
    StacksStackFileResponse: StacksStackFileResponseSchema,
    StacksStackGitRedeployPayload: StacksStackGitRedeployPayloadSchema,
    StacksStackGitUpdatePayload: StacksStackGitUpdatePayloadSchema,
    StacksStackMigratePayload: StacksStackMigratePayloadSchema,
    StacksStackResponse: StacksStackResponseSchema,
    StacksSwarmStackFromFileContentPayload: StacksSwarmStackFromFileContentPayloadSchema,
    StacksSwarmStackFromGitRepositoryPayload: StacksSwarmStackFromGitRepositoryPayloadSchema,
    StacksUpdateSwarmStackPayload: StacksUpdateSwarmStackPayloadSchema,
  })
  .get('/stacks', ({ query }) => { throw new Error('Not implemented') }, {
    query: StacksModel.StackListQuery,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['stacks'],
      summary: 'List stacks',
      description:
        'List all stacks based on the current user authorizations.\nWill return all stacks if using an administrator account otherwise it\nwill only return the list of stacks the user have access to.\nLimited stacks will not be returned by this endpoint.\n**Access policy**: authenticated',
      operationId: 'StackList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/stacks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StacksModel.StackInspectParams,
    response: {
      200: 'StacksStackResponse',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['stacks'],
      summary: 'Inspect a stack',
      description: 'Retrieve details about a stack.\n**Access policy**: restricted',
      operationId: 'StackInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/stacks/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: StacksModel.StackUpdateParams,
    query: StacksModel.StackUpdateQuery,
    body: 'StacksUpdateSwarmStackPayload',
    response: {
      200: 'PortainerStack',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['stacks'],
      summary: 'Update a stack',
      description: 'Update a stack, only for file based stacks.\n**Access policy**: authenticated',
      operationId: 'StackUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/stacks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StacksModel.StackDeleteParams,
    query: StacksModel.StackDeleteQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['stacks'],
      summary: 'Remove a stack',
      description: 'Remove a stack.\n**Access policy**: restricted',
      operationId: 'StackDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/stacks/:id/associate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StacksModel.StackAssociateParams,
    query: StacksModel.StackAssociateQuery,
    response: { 200: 'PortainerStack', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['stacks'],
      summary: 'Associate an orphaned stack to a new environment(endpoint)',
      description: '**Access policy**: administrator',
      operationId: 'StackAssociate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/stacks/:id/file', ({ params }) => { throw new Error('Not implemented') }, {
    params: StacksModel.StackFileInspectParams,
    response: {
      200: 'StacksStackFileResponse',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['stacks'],
      summary: 'Retrieve the content of the Stack file for the specified stack',
      description: 'Get Stack file content.\n**Access policy**: restricted',
      operationId: 'StackFileInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/:id/git', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: StacksModel.StackUpdateGitParams,
    query: StacksModel.StackUpdateGitQuery,
    body: 'StacksStackGitUpdatePayload',
    response: {
      200: 'StacksStackResponse',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['stacks'],
      summary: "Update a stack's Git configs",
      description:
        'Update the Git settings in a stack, e.g., RepositoryReferenceName and AutoUpdate. When SourceID is set, URL/auth/TLS are taken from the referenced Source.\n**Access policy**: authenticated',
      operationId: 'StackUpdateGit',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/stacks/:id/git/redeploy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: StacksModel.StackGitRedeployParams,
    query: StacksModel.StackGitRedeployQuery,
    body: 'StacksStackGitRedeployPayload',
    response: {
      200: 'PortainerStack',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['stacks'],
      summary: 'Redeploy a stack',
      description: 'Pull and redeploy a stack via Git\n**Access policy**: authenticated',
      operationId: 'StackGitRedeploy',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/:id/migrate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StacksModel.StackMigrateParams,
    body: 'StacksStackMigratePayload',
    response: {
      200: 'PortainerStack',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['stacks'],
      summary: 'Migrate a stack to another environment(endpoint)',
      description:
        'Migrate a stack from an environment(endpoint) to another environment(endpoint). It will re-create the stack inside the target environment(endpoint) before removing the original stack.\n**Access policy**: authenticated',
      operationId: 'StackMigrate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/:id/start', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StacksModel.StackStartParams,
    query: StacksModel.StackStartQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['stacks'],
      summary: 'Starts a stopped Stack',
      description: 'Starts a stopped Stack.\n**Access policy**: authenticated',
      operationId: 'StackStart',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/:id/stop', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StacksModel.StackStopParams,
    query: StacksModel.StackStopQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['stacks'],
      summary: 'Stop a running Stack',
      description: 'Stop a running Stack.\n**Access policy**: authenticated',
      operationId: 'StackStop',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/create/kubernetes/repository', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: StacksModel.StackCreateKubernetesGitQuery,
    body: 'StacksKubernetesGitDeploymentPayload',
    response: {
      200: 'StacksCreateKubernetesStackResponse',
      400: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['stacks'],
      summary: 'Deploy a new kubernetes stack from a git repository',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateKubernetesGit',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/create/kubernetes/string', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: StacksModel.StackCreateKubernetesFileQuery,
    body: 'StacksKubernetesStringDeploymentPayload',
    response: { 200: 'StacksCreateKubernetesStackResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['stacks'],
      summary: 'Deploy a new kubernetes stack from a file',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateKubernetesFile',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/create/kubernetes/url', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: StacksModel.StackCreateKubernetesUrlQuery,
    body: 'StacksKubernetesManifestURLDeploymentPayload',
    response: { 200: 'StacksCreateKubernetesStackResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['stacks'],
      summary: 'Deploy a new kubernetes stack from a url',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateKubernetesUrl',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/create/standalone/file', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: StacksModel.StackCreateDockerStandaloneFileQuery,
    body: StacksModel.StackCreateDockerStandaloneFileBody,
    response: { 200: 'PortainerStack', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['stacks'],
      summary: 'Deploy a new compose stack from a file',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateDockerStandaloneFile',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/create/standalone/repository', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: StacksModel.StackCreateDockerStandaloneRepositoryQuery,
    body: 'StacksComposeStackFromGitRepositoryPayload',
    response: { 200: 'PortainerStack', 400: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['stacks'],
      summary: 'Deploy a new compose stack from repository',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateDockerStandaloneRepository',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/create/standalone/string', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: StacksModel.StackCreateDockerStandaloneStringQuery,
    body: 'StacksComposeStackFromFileContentPayload',
    response: { 200: 'PortainerStack', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['stacks'],
      summary: 'Deploy a new compose stack from a text',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateDockerStandaloneString',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/create/swarm/file', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: StacksModel.StackCreateDockerSwarmFileQuery,
    body: StacksModel.StackCreateDockerSwarmFileBody,
    response: { 200: 'PortainerStack', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['stacks'],
      summary: 'Deploy a new swarm stack from a file',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateDockerSwarmFile',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/create/swarm/repository', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: StacksModel.StackCreateDockerSwarmRepositoryQuery,
    body: 'StacksSwarmStackFromGitRepositoryPayload',
    response: { 200: 'PortainerStack', 400: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['stacks'],
      summary: 'Deploy a new swarm stack from a git repository',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateDockerSwarmRepository',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/create/swarm/string', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: StacksModel.StackCreateDockerSwarmStringQuery,
    body: 'StacksSwarmStackFromFileContentPayload',
    response: { 200: 'PortainerStack', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['stacks'],
      summary: 'Deploy a new swarm stack from a text',
      description:
        'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
      operationId: 'StackCreateDockerSwarmString',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/stacks/name/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StacksModel.StackDeleteKubernetesByNameParams,
    query: StacksModel.StackDeleteKubernetesByNameQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['stacks'],
      summary: 'Remove Kubernetes stacks by name',
      description: 'Remove a stack.\n**Access policy**: restricted',
      operationId: 'StackDeleteKubernetesByName',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/stacks/webhooks/:webhookID', ({ params }) => { throw new Error('Not implemented') }, {
    params: StacksModel.WebhookInvokeParams,
    response: { 200: t.Void(), 400: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['stacks'],
      summary: 'Webhook for triggering stack updates from git',
      description: '**Access policy**: public',
      operationId: 'WebhookInvoke',
    },
  })
