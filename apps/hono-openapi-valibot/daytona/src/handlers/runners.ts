import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateRunnerSchema,
  CreateRunnerResponseSchema,
  RunnerFullSchema,
  RunnerSnapshotDtoSchema,
  RunnerSchema,
  RunnerHealthcheckSchema,
} from '../components'

export const runnersHandler = new Hono()
  .get(
    '/runners',
    describeRoute({
      operationId: 'listRunners',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(RunnerSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List all runners',
      tags: ['runners'],
    }),
    validator('query', v.partial(v.object({ regionId: v.string() }))),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runners',
    describeRoute({
      operationId: 'createRunner',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CreateRunnerResponseSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create runner',
      tags: ['runners'],
    }),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    validator('json', CreateRunnerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/me',
    describeRoute({
      operationId: 'getInfoForAuthenticatedRunner',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RunnerFullSchema) } },
          description: 'Runner info',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get info for authenticated runner',
      tags: ['runners'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/by-sandbox/:sandboxId',
    describeRoute({
      operationId: 'getRunnerBySandboxId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RunnerFullSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get runner by sandbox ID',
      tags: ['runners'],
    }),
    validator('param', v.object({ sandboxId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/by-snapshot-ref',
    describeRoute({
      operationId: 'getRunnersBySnapshotRef',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(RunnerSnapshotDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get runners by snapshot ref',
      tags: ['runners'],
    }),
    validator('query', v.object({ ref: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/:id',
    describeRoute({
      operationId: 'getRunnerById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RunnerSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get runner by ID',
      tags: ['runners'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/runners/:id',
    describeRoute({
      operationId: 'deleteRunner',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete runner',
      tags: ['runners'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/:id/full',
    describeRoute({
      operationId: 'getRunnerFullById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RunnerFullSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get runner by ID',
      tags: ['runners'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/runners/:id/scheduling',
    describeRoute({
      operationId: 'updateRunnerScheduling',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RunnerSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update runner scheduling status',
      tags: ['runners'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/runners/:id/draining',
    describeRoute({
      operationId: 'updateRunnerDraining',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RunnerSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update runner draining status',
      tags: ['runners'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runners/healthcheck',
    describeRoute({
      description:
        'Endpoint for version 2 runners to send healthcheck and metrics. Updates lastChecked timestamp and runner metrics.',
      operationId: 'runnerHealthcheck',
      responses: { '200': { description: 'Healthcheck received' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Runner healthcheck',
      tags: ['runners'],
    }),
    validator('json', RunnerHealthcheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
