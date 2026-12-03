import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateDockerRegistrySchema,
  DockerRegistrySchema,
  RegistryPushAccessDtoSchema,
  UpdateDockerRegistrySchema,
} from '../components'

export const dockerRegistryHandler = new Hono()
  .get(
    '/docker-registry',
    describeRoute({
      operationId: 'listRegistries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DockerRegistrySchema).array()) } },
          description: 'List of all docker registries',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List registries',
      tags: ['docker-registry'],
    }),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docker-registry',
    describeRoute({
      operationId: 'createRegistry',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DockerRegistrySchema) } },
          description: 'The docker registry has been successfully created.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create registry',
      tags: ['docker-registry'],
    }),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    validator('json', CreateDockerRegistrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker-registry/registry-push-access',
    describeRoute({
      operationId: 'getTransientPushAccess',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegistryPushAccessDtoSchema) } },
          description: 'Temporary registry access has been generated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get temporary registry access for pushing snapshots',
      tags: ['docker-registry'],
    }),
    validator('query', type({ 'regionId?': 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker-registry/:id',
    describeRoute({
      operationId: 'getRegistry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DockerRegistrySchema) } },
          description: 'The docker registry',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get registry',
      tags: ['docker-registry'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docker-registry/:id',
    describeRoute({
      operationId: 'deleteRegistry',
      responses: { '204': { description: 'The docker registry has been successfully deleted.' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete registry',
      tags: ['docker-registry'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/docker-registry/:id',
    describeRoute({
      operationId: 'updateRegistry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DockerRegistrySchema) } },
          description: 'The docker registry has been successfully updated.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update registry',
      tags: ['docker-registry'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    validator('json', UpdateDockerRegistrySchema),
    (c) => { throw new Error('Not implemented') },
  )
