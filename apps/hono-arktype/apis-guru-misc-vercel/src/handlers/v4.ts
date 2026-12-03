import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v4Handler = new Hono()
  .get(
    '/v4/aliases',
    sValidator(
      'query',
      type({
        'domain?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('unknown[]'),
              type('string'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Get only aliases of the given domain name'),
        'from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get only aliases created after the provided timestamp'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of aliases to list from a request'),
        'projectId?': type('string').describe('Filter aliases from the given `projectId`'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get aliases created after this JavaScript timestamp'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get aliases created before this JavaScript timestamp'),
        'rollbackDeploymentId?': type('string').describe(
          'Get aliases that would be rolled back for the given deployment',
        ),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/aliases/:idOrAlias',
    sValidator(
      'param',
      type({ idOrAlias: type('string').describe('The alias or alias ID to be retrieved') }),
    ),
    sValidator(
      'query',
      type({
        'from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get the alias only if it was created after the provided timestamp'),
        'projectId?': type('string').describe(
          'Get the alias only if it is assigned to the provided project ID',
        ),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get the alias only if it was created after this JavaScript timestamp'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get the alias only if it was created before this JavaScript timestamp'),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/domains',
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type(
        type(
          type({
            method: type('string').describe('The domain operation to perform.'),
            name: type('string').describe('The domain name you want to add.'),
            'token?': type('string').describe('The move-in token from Move Requested email.'),
            '+': 'reject',
          }),
        ).or(
          type({
            'authCode?': type('string').describe('The authorization code assigned to the domain.'),
            'expectedPrice?': type('number').describe(
              'The price you expect to be charged for the required 1 year renewal.',
            ),
            method: type('string').describe('The domain operation to perform.'),
            name: type('string').describe('The domain name you want to add.'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          'cdnEnabled?': type('boolean').describe(
            'Whether the domain has the Vercel Edge Network enabled or not.',
          ),
          'method?': type('string').describe('The domain operation to perform.'),
          name: type('string').describe('The domain name you want to add.'),
          '+': 'reject',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/domains/buy',
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        'expectedPrice?': type('number').describe(
          'The price you expect to be charged for the purchase.',
        ),
        name: type('string').describe('The domain name to purchase.'),
        'renew?': type('boolean').describe(
          'Indicates whether the domain should be automatically renewed.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/price',
    sValidator(
      'query',
      type({
        name: type('string').describe(
          'The name of the domain for which the price needs to be checked.',
        ),
        'type?': type("'new' | 'renewal'").describe(
          'In which status of the domain the price needs to be checked.',
        ),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/status',
    sValidator(
      'query',
      type({
        name: type('string').describe(
          'The name of the domain for which we would like to check the status.',
        ),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/:domain/records',
    sValidator('param', type({ domain: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').describe('Maximum number of records to list from a request.'),
        'since?': type('string').describe('Get records created after this JavaScript timestamp.'),
        'until?': type('string').describe('Get records created before this JavaScript timestamp.'),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
