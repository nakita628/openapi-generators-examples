import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v4Handler = new Hono()
  .get(
    '/v4/aliases',
    sValidator(
      'query',
      z.object({
        domain: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.any()),
            ),
            z.string(),
          ])
          .meta({
            description: 'Get only aliases of the given domain name',
            examples: ['my-test-domain.com'],
          })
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
            description: 'Get only aliases created after the provided timestamp',
            examples: [1540095775951],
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
          .meta({ description: 'Maximum number of aliases to list from a request', examples: [10] })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Filter aliases from the given `projectId`',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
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
            description: 'Get aliases created after this JavaScript timestamp',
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
            description: 'Get aliases created before this JavaScript timestamp',
            examples: [1540095775951],
          })
          .exactOptional(),
        rollbackDeploymentId: z
          .string()
          .meta({
            description: 'Get aliases that would be rolled back for the given deployment',
            examples: ['dpl_XXX'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/aliases/:idOrAlias',
    sValidator(
      'param',
      z.object({
        idOrAlias: z
          .string()
          .meta({
            description: 'The alias or alias ID to be retrieved',
            examples: ['example.vercel.app'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get the alias only if it was created after the provided timestamp',
            examples: [1540095775951],
            deprecated: true,
          })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Get the alias only if it is assigned to the provided project ID',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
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
            description: 'Get the alias only if it was created after this JavaScript timestamp',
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
            description: 'Get the alias only if it was created before this JavaScript timestamp',
            examples: [1540095775951],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/domains',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.xor([
        z.strictObject({
          method: z
            .string()
            .meta({ description: 'The domain operation to perform.', examples: ['move-in'] }),
          name: z
            .string()
            .meta({ description: 'The domain name you want to add.', examples: ['example.com'] }),
          token: z
            .string()
            .meta({
              description: 'The move-in token from Move Requested email.',
              examples: ['fdhfr820ad#@FAdlj$$'],
            })
            .exactOptional(),
        }),
        z.strictObject({
          authCode: z
            .string()
            .meta({
              description: 'The authorization code assigned to the domain.',
              examples: ['fdhfr820ad#@FAdlj$$'],
            })
            .exactOptional(),
          expectedPrice: z
            .number()
            .meta({
              description: 'The price you expect to be charged for the required 1 year renewal.',
              examples: [8],
            })
            .exactOptional(),
          method: z
            .string()
            .meta({ description: 'The domain operation to perform.', examples: ['transfer-in'] }),
          name: z
            .string()
            .meta({ description: 'The domain name you want to add.', examples: ['example.com'] }),
        }),
        z.strictObject({
          cdnEnabled: z
            .boolean()
            .meta({
              description: 'Whether the domain has the Vercel Edge Network enabled or not.',
              examples: [true],
            })
            .exactOptional(),
          method: z
            .string()
            .meta({ description: 'The domain operation to perform.', examples: ['add'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The domain name you want to add.', examples: ['example.com'] }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/domains/buy',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.strictObject({
        expectedPrice: z
          .number()
          .meta({
            description: 'The price you expect to be charged for the purchase.',
            examples: [10],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The domain name to purchase.', examples: ['example.com'] }),
        renew: z
          .boolean()
          .meta({
            description: 'Indicates whether the domain should be automatically renewed.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/price',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .meta({
            description: 'The name of the domain for which the price needs to be checked.',
            examples: ['example.com'],
          }),
        type: z
          .enum(['new', 'renewal'])
          .meta({
            description: 'In which status of the domain the price needs to be checked.',
            examples: ['new'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/status',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .meta({
            description: 'The name of the domain for which we would like to check the status.',
            examples: ['example.com'],
          }),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/:domain/records',
    sValidator('param', z.object({ domain: z.string().meta({ examples: ['example.com'] }) })),
    sValidator(
      'query',
      z.object({
        limit: z
          .string()
          .meta({
            description: 'Maximum number of records to list from a request.',
            examples: [20],
          })
          .exactOptional(),
        since: z
          .string()
          .meta({
            description: 'Get records created after this JavaScript timestamp.',
            examples: [1609499532000],
          })
          .exactOptional(),
        until: z
          .string()
          .meta({
            description: 'Get records created before this JavaScript timestamp.',
            examples: [1612264332000],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
