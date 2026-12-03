import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v7Handler = new Hono()
  .put(
    '/v7/certs',
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        ca: type('string').describe('The certificate authority'),
        cert: type('string').describe('The certificate'),
        key: type('string').describe('The certificate key'),
        'skipValidation?': type('boolean').describe('Skip validation of the certificate'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v7/certs',
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({ 'cns?': type('string[]').describe('The common names the cert should be issued for') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v7/certs/:id',
    sValidator('param', type({ id: type('string').describe('The cert id') })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v7/certs/:id',
    sValidator('param', type({ id: type('string').describe('The cert id to remove') })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
