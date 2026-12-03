import { Elysia, t } from 'elysia'
import {
  CreateDockerRegistrySchema,
  DockerRegistrySchema,
  RegistryPushAccessDtoSchema,
  UpdateDockerRegistrySchema,
} from '../../components/schemas'
import { DockerRegistryModel } from './model'

export const dockerRegistry = new Elysia()
  .model({
    CreateDockerRegistry: CreateDockerRegistrySchema,
    DockerRegistry: DockerRegistrySchema,
    RegistryPushAccessDto: RegistryPushAccessDtoSchema,
    UpdateDockerRegistry: UpdateDockerRegistrySchema,
  })
  .get('/docker-registry', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DockerRegistryModel.listRegistriesHeaders,
    response: { 200: DockerRegistryModel.listRegistriesResponse200 },
    detail: {
      tags: ['docker-registry'],
      summary: 'List registries',
      operationId: 'listRegistries',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/docker-registry', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DockerRegistryModel.createRegistryHeaders,
    body: 'CreateDockerRegistry',
    response: { 201: 'DockerRegistry' },
    detail: {
      tags: ['docker-registry'],
      summary: 'Create registry',
      operationId: 'createRegistry',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/docker-registry/registry-push-access', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DockerRegistryModel.getTransientPushAccessQuery,
    headers: DockerRegistryModel.getTransientPushAccessHeaders,
    response: { 200: 'RegistryPushAccessDto' },
    detail: {
      tags: ['docker-registry'],
      summary: 'Get temporary registry access for pushing snapshots',
      operationId: 'getTransientPushAccess',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/docker-registry/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DockerRegistryModel.getRegistryParams,
    headers: DockerRegistryModel.getRegistryHeaders,
    response: { 200: 'DockerRegistry' },
    detail: {
      tags: ['docker-registry'],
      summary: 'Get registry',
      operationId: 'getRegistry',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/docker-registry/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DockerRegistryModel.deleteRegistryParams,
    headers: DockerRegistryModel.deleteRegistryHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['docker-registry'],
      summary: 'Delete registry',
      operationId: 'deleteRegistry',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .patch('/docker-registry/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DockerRegistryModel.updateRegistryParams,
    headers: DockerRegistryModel.updateRegistryHeaders,
    body: 'UpdateDockerRegistry',
    response: { 200: 'DockerRegistry' },
    detail: {
      tags: ['docker-registry'],
      summary: 'Update registry',
      operationId: 'updateRegistry',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
