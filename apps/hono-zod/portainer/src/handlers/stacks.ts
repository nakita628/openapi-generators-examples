import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  StacksComposeStackFromFileContentPayloadSchema,
  StacksComposeStackFromGitRepositoryPayloadSchema,
  StacksKubernetesGitDeploymentPayloadSchema,
  StacksKubernetesManifestURLDeploymentPayloadSchema,
  StacksKubernetesStringDeploymentPayloadSchema,
  StacksStackGitRedeployPayloadSchema,
  StacksStackGitUpdatePayloadSchema,
  StacksStackMigratePayloadSchema,
  StacksSwarmStackFromFileContentPayloadSchema,
  StacksSwarmStackFromGitRepositoryPayloadSchema,
  StacksUpdateSwarmStackPayloadSchema,
} from '../components'

export const stacksHandler = new Hono()
  .get('/stacks', sValidator('query', z.object({ filters: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/stacks/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stacks/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        endpointId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', StacksUpdateSwarmStackPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        external: z.stringbool().exactOptional(),
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stacks/:id/associate',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        swarmId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        orphanedRunning: z.stringbool(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stacks/:id/file',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:id/git',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        endpointId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', StacksStackGitUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stacks/:id/git/redeploy',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        endpointId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', StacksStackGitRedeployPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:id/migrate',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', StacksStackMigratePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:id/start',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:id/stop',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/kubernetes/repository',
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', StacksKubernetesGitDeploymentPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/kubernetes/string',
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', StacksKubernetesStringDeploymentPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/kubernetes/url',
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', StacksKubernetesManifestURLDeploymentPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/standalone/file',
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        Name: z.string().meta({ description: 'Name of the stack' }),
        Env: z
          .string()
          .meta({
            description:
              "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}].",
          })
          .exactOptional(),
        file: z.file().meta({ description: 'Stack file' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/standalone/repository',
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', StacksComposeStackFromGitRepositoryPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/standalone/string',
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', StacksComposeStackFromFileContentPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/swarm/file',
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        Name: z.string().meta({ description: 'Name of the stack' }).exactOptional(),
        SwarmID: z.string().meta({ description: 'Swarm cluster identifier.' }).exactOptional(),
        Env: z
          .string()
          .meta({
            description:
              "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}]. Optional",
          })
          .exactOptional(),
        file: z.file().meta({ description: 'Stack file' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/swarm/repository',
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', StacksSwarmStackFromGitRepositoryPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/create/swarm/string',
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', StacksSwarmStackFromFileContentPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/name/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        external: z.stringbool().exactOptional(),
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/webhooks/:webhookID',
    sValidator('param', z.object({ webhookID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
