import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FileSchema, FunctionSchema, DeploySchema, ErrorResponse } from '../components'

export const deploysHandler = new Hono()
  .post(
    '/deploys/:deploy_id/cancel',
    describeRoute({
      operationId: 'cancelSiteDeploy',
      summary: 'Cancel a deploy',
      tags: ['deploy'],
      responses: {
        '201': {
          description: 'Cancelled',
          content: { 'application/json': { schema: resolver(DeploySchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ deploy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploys/:deploy_id',
    describeRoute({
      operationId: 'getDeploy',
      summary: 'Get a deploy',
      tags: ['deploy'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DeploySchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ deploy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/deploys/:deploy_id',
    describeRoute({
      operationId: 'deleteDeploy',
      summary: 'Delete a deploy',
      description: 'Marks a deploy for deletion.',
      tags: ['deploy'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator('param', z.object({ deploy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deploys/:deploy_id/lock',
    describeRoute({
      operationId: 'lockDeploy',
      summary: 'Lock a deploy',
      description:
        "Locks a deploy so that subsequent deploys are built but not published. If the deploy is not the site's published deploy, locking publishes it first. When publishing is gated, the publish and lock are queued and the API responds with 202 Accepted and the deploy; poll `getDeploy` to follow it.",
      tags: ['deploy'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DeploySchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ deploy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deploys/:deploy_id/unlock',
    describeRoute({
      operationId: 'unlockDeploy',
      summary: 'Unlock a deploy',
      tags: ['deploy'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DeploySchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ deploy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/files/:path',
    describeRoute({
      operationId: 'uploadDeployFile',
      summary: 'Upload a deploy file',
      tags: ['file'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(FileSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ deploy_id: z.string(), path: z.string() })),
    validator(
      'query',
      z.object({
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/functions/:name',
    describeRoute({
      operationId: 'uploadDeployFunction',
      summary: 'Upload a deploy function',
      tags: ['function'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(FunctionSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ deploy_id: z.string(), name: z.string() })),
    validator(
      'query',
      z.object({
        runtime: z.string().exactOptional(),
        invocation_mode: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-nf-retry-count': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/server/:code_sha',
    describeRoute({
      operationId: 'uploadDeployServer',
      summary: "Upload a deploy's Netlify Server bundle",
      tags: ['deploy'],
      description:
        "Uploads the deploy's Netlify Server bundle, addressed by the digest the deploy\ndeclared in its `server` property.\n",
      responses: { '200': { description: 'OK' }, default: ErrorResponse },
    }),
    validator('param', z.object({ deploy_id: z.string(), code_sha: z.string() })),
    validator(
      'query',
      z.object({
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-nf-retry-count': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/edge_functions/:code_sha',
    describeRoute({
      operationId: 'uploadDeployEdgeFunction',
      summary: "Upload a deploy's edge functions bundle",
      tags: ['edgeFunction'],
      responses: { '200': { description: 'OK' }, default: ErrorResponse },
    }),
    validator('param', z.object({ deploy_id: z.string(), code_sha: z.string() })),
    validator(
      'header',
      z.object({
        'x-nf-retry-count': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
