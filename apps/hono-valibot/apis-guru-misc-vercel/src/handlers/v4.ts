import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v4Handler = new Hono()
  .get(
    '/v4/aliases',
    sValidator(
      'query',
      v.partial(
        v.object({
          domain: v.pipe(
            v.union([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
              v.string(),
            ]),
            v.description('Get only aliases of the given domain name'),
            v.metadata({ examples: ['my-test-domain.com'] }),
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
            v.description('Get only aliases created after the provided timestamp'),
            v.metadata({ examples: [1540095775951], deprecated: true }),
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
            v.description('Maximum number of aliases to list from a request'),
            v.metadata({ examples: [10] }),
          ),
          projectId: v.pipe(
            v.string(),
            v.description('Filter aliases from the given `projectId`'),
            v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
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
            v.description('Get aliases created after this JavaScript timestamp'),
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
            v.description('Get aliases created before this JavaScript timestamp'),
            v.metadata({ examples: [1540095775951] }),
          ),
          rollbackDeploymentId: v.pipe(
            v.string(),
            v.description('Get aliases that would be rolled back for the given deployment'),
            v.metadata({ examples: ['dpl_XXX'] }),
          ),
          teamId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/aliases/:idOrAlias',
    sValidator(
      'param',
      v.object({
        idOrAlias: v.pipe(
          v.string(),
          v.description('The alias or alias ID to be retrieved'),
          v.metadata({ examples: ['example.vercel.app'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get the alias only if it was created after the provided timestamp'),
            v.metadata({ examples: [1540095775951], deprecated: true }),
          ),
          projectId: v.pipe(
            v.string(),
            v.description('Get the alias only if it is assigned to the provided project ID'),
            v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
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
            v.description('Get the alias only if it was created after this JavaScript timestamp'),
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
            v.description('Get the alias only if it was created before this JavaScript timestamp'),
            v.metadata({ examples: [1540095775951] }),
          ),
          teamId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/domains',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.union([
        v.strictObject({
          method: v.pipe(
            v.string(),
            v.description('The domain operation to perform.'),
            v.metadata({ examples: ['move-in'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The domain name you want to add.'),
            v.metadata({ examples: ['example.com'] }),
          ),
          token: v.optional(
            v.pipe(
              v.string(),
              v.description('The move-in token from Move Requested email.'),
              v.metadata({ examples: ['fdhfr820ad#@FAdlj$$'] }),
            ),
          ),
        }),
        v.strictObject({
          authCode: v.optional(
            v.pipe(
              v.string(),
              v.description('The authorization code assigned to the domain.'),
              v.metadata({ examples: ['fdhfr820ad#@FAdlj$$'] }),
            ),
          ),
          expectedPrice: v.optional(
            v.pipe(
              v.number(),
              v.description('The price you expect to be charged for the required 1 year renewal.'),
              v.metadata({ examples: [8] }),
            ),
          ),
          method: v.pipe(
            v.string(),
            v.description('The domain operation to perform.'),
            v.metadata({ examples: ['transfer-in'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The domain name you want to add.'),
            v.metadata({ examples: ['example.com'] }),
          ),
        }),
        v.strictObject({
          cdnEnabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether the domain has the Vercel Edge Network enabled or not.'),
              v.metadata({ examples: [true] }),
            ),
          ),
          method: v.optional(
            v.pipe(
              v.string(),
              v.description('The domain operation to perform.'),
              v.metadata({ examples: ['add'] }),
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('The domain name you want to add.'),
            v.metadata({ examples: ['example.com'] }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/domains/buy',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.strictObject({
        expectedPrice: v.optional(
          v.pipe(
            v.number(),
            v.description('The price you expect to be charged for the purchase.'),
            v.metadata({ examples: [10] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The domain name to purchase.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        renew: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the domain should be automatically renewed.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/price',
    sValidator(
      'query',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the domain for which the price needs to be checked.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['new', 'renewal']),
            v.description('In which status of the domain the price needs to be checked.'),
            v.metadata({ examples: ['new'] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/status',
    sValidator(
      'query',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the domain for which we would like to check the status.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/:domain/records',
    sValidator(
      'param',
      v.object({ domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.description('Maximum number of records to list from a request.'),
            v.metadata({ examples: [20] }),
          ),
          since: v.pipe(
            v.string(),
            v.description('Get records created after this JavaScript timestamp.'),
            v.metadata({ examples: [1609499532000] }),
          ),
          until: v.pipe(
            v.string(),
            v.description('Get records created before this JavaScript timestamp.'),
            v.metadata({ examples: [1612264332000] }),
          ),
          teamId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
