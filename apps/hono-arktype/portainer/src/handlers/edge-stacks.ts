import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  EdgestacksEdgeStackFromGitRepositoryPayloadSchema,
  EdgestacksEdgeStackFromStringPayloadSchema,
  EdgestacksUpdateEdgeStackPayloadSchema,
  EdgestacksUpdateStatusPayloadSchema,
} from '../components'

export const edgeStacksHandler = new Hono()
  .get(
    '/edge_stacks',
    sValidator(
      'query',
      type({
        'summarizeStatuses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge_stacks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/edge_stacks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', EdgestacksUpdateEdgeStackPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge_stacks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge_stacks/:id/file',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/edge_stacks/:id/status',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', EdgestacksUpdateStatusPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_stacks/create/file',
    sValidator('query', type({ 'dryrun?': 'string' })),
    sValidator(
      'form',
      type({
        Name: type('string').describe(
          'Name of the stack. it must only consist of lowercase alphanumeric characters, hyphens, or underscores as well as start with a letter or number',
        ),
        file: type('File').describe('Content of the Stack file'),
        EdgeGroups: type('string').describe('JSON stringified array of Edge Groups ids'),
        DeploymentType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe("deploy type 0 - 'compose', 1 - 'kubernetes'"),
        'Registries?': type('string').describe(
          'JSON stringified array of Registry ids to use for this stack',
        ),
        'UseManifestNamespaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Uses the manifest's namespaces instead of the default one, relevant only for kube environments",
          ),
        'PrePullImage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Pre Pull image'),
        'RetryDeploy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Retry deploy'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_stacks/create/repository',
    sValidator('query', type({ 'dryrun?': 'string' })),
    sValidator('json', EdgestacksEdgeStackFromGitRepositoryPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_stacks/create/string',
    sValidator('query', type({ 'dryrun?': 'string' })),
    sValidator('json', EdgestacksEdgeStackFromStringPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
