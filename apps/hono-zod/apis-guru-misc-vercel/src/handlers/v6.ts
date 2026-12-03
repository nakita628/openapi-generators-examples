import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v6Handler = new Hono()
  .get(
    '/v6/deployments',
    sValidator(
      'query',
      z.object({
        app: z
          .string()
          .meta({ description: 'Name of the deployment.', examples: ['docs'] })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Gets the deployment created after this Date timestamp. (default: current time)',
            examples: [1612948664566],
            deprecated: true,
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Maximum number of deployments to list from a request.',
            examples: [10],
          })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Filter deployments from the given `projectId`.',
            examples: ['QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY'],
          })
          .exactOptional(),
        target: z
          .enum(['production', 'preview'])
          .meta({
            description: 'Filter deployments based on the environment.',
            examples: ['production'],
          })
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Gets the deployment created before this Date timestamp. (default: current time)',
            examples: [1612948664566],
            deprecated: true,
          })
          .exactOptional(),
        users: z
          .string()
          .meta({
            description: 'Filter out deployments based on users who have created the deployment.',
            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY'],
          })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get Deployments created after this JavaScript timestamp.',
            examples: [1540095775941],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get Deployments created before this JavaScript timestamp.',
            examples: [1540095775951],
          })
          .exactOptional(),
        state: z
          .string()
          .meta({
            description:
              'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
            examples: ['BUILDING,READY'],
          })
          .exactOptional(),
        rollbackCandidate: z
          .stringbool()
          .meta({ description: 'Filter deployments based on their rollback candidacy' })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v6/deployments/:id/files',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The unique deployment identifier' }) }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v6/deployments/:id/files/:fileId',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ description: 'The unique deployment identifier' }),
        fileId: z.string().meta({ description: 'The unique file identifier' }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v6/domains/:domain',
    sValidator(
      'param',
      z.object({
        domain: z
          .string()
          .meta({ description: 'The name of the domain.', examples: ['example.com'] }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v6/domains/:domain/config',
    sValidator(
      'param',
      z.object({
        domain: z
          .string()
          .meta({ description: 'The name of the domain.', examples: ['example.com'] }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
