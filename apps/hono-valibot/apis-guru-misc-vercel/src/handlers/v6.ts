import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v6Handler = new Hono()
  .get(
    '/v6/deployments',
    sValidator(
      'query',
      v.partial(
        v.object({
          app: v.pipe(
            v.string(),
            v.description('Name of the deployment.'),
            v.metadata({ examples: ['docs'] }),
          ),
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Gets the deployment created after this Date timestamp. (default: current time)',
            ),
            v.metadata({ examples: [1612948664566], deprecated: true }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of deployments to list from a request.'),
            v.metadata({ examples: [10] }),
          ),
          projectId: v.pipe(
            v.string(),
            v.description('Filter deployments from the given `projectId`.'),
            v.metadata({ examples: ['QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY'] }),
          ),
          target: v.pipe(
            v.picklist(['production', 'preview']),
            v.description('Filter deployments based on the environment.'),
            v.metadata({ examples: ['production'] }),
          ),
          to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Gets the deployment created before this Date timestamp. (default: current time)',
            ),
            v.metadata({ examples: [1612948664566], deprecated: true }),
          ),
          users: v.pipe(
            v.string(),
            v.description('Filter out deployments based on users who have created the deployment.'),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY'] }),
          ),
          since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get Deployments created after this JavaScript timestamp.'),
            v.metadata({ examples: [1540095775941] }),
          ),
          until: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get Deployments created before this JavaScript timestamp.'),
            v.metadata({ examples: [1540095775951] }),
          ),
          state: v.pipe(
            v.string(),
            v.description(
              'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
            ),
            v.metadata({ examples: ['BUILDING,READY'] }),
          ),
          rollbackCandidate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Filter deployments based on their rollback candidacy'),
          ),
          teamId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v6/deployments/:id/files',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The unique deployment identifier')) }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v6/deployments/:id/files/:fileId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.description('The unique deployment identifier')),
        fileId: v.pipe(v.string(), v.description('The unique file identifier')),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v6/domains/:domain',
    sValidator(
      'param',
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The name of the domain.'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v6/domains/:domain/config',
    sValidator(
      'param',
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The name of the domain.'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
