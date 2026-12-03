import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EdgestacksEdgeStackFromGitRepositoryPayloadSchema,
  EdgestacksEdgeStackFromStringPayloadSchema,
  EdgestacksUpdateEdgeStackPayloadSchema,
  EdgestacksUpdateStatusPayloadSchema,
} from '../components'

export const edgeStacksHandler = new Hono()
  .get(
    '/edge_stacks',
    sValidator('query', z.object({ summarizeStatuses: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge_stacks/:id',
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
    '/edge_stacks/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', EdgestacksUpdateEdgeStackPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge_stacks/:id',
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
  .get(
    '/edge_stacks/:id/file',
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
    '/edge_stacks/:id/status',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', EdgestacksUpdateStatusPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_stacks/create/file',
    sValidator('query', z.object({ dryrun: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        Name: z
          .string()
          .meta({
            description:
              'Name of the stack. it must only consist of lowercase alphanumeric characters, hyphens, or underscores as well as start with a letter or number',
          }),
        file: z.file().meta({ description: 'Content of the Stack file' }),
        EdgeGroups: z.string().meta({ description: 'JSON stringified array of Edge Groups ids' }),
        DeploymentType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: "deploy type 0 - 'compose', 1 - 'kubernetes'" }),
        Registries: z
          .string()
          .meta({ description: 'JSON stringified array of Registry ids to use for this stack' })
          .exactOptional(),
        UseManifestNamespaces: z
          .stringbool()
          .meta({
            description:
              "Uses the manifest's namespaces instead of the default one, relevant only for kube environments",
          })
          .exactOptional(),
        PrePullImage: z.stringbool().meta({ description: 'Pre Pull image' }).exactOptional(),
        RetryDeploy: z.stringbool().meta({ description: 'Retry deploy' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_stacks/create/repository',
    sValidator('query', z.object({ dryrun: z.string().exactOptional() })),
    sValidator('json', EdgestacksEdgeStackFromGitRepositoryPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_stacks/create/string',
    sValidator('query', z.object({ dryrun: z.string().exactOptional() })),
    sValidator('json', EdgestacksEdgeStackFromStringPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
