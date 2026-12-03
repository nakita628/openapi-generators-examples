import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cveHandler = new Hono()
  .get('/cve', (c) => { throw new Error('Not implemented') })
  .post('/cve/check', (c) => { throw new Error('Not implemented') })
  .get('/cve/check/config', (c) => { throw new Error('Not implemented') })
  .post(
    '/cve/check/config',
    sValidator(
      'json',
      type({
        'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
        'url?': type('string').describe('Url used to check CVE'),
      }).describe('CVE check config'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cve/check/last', (c) => { throw new Error('Not implemented') })
  .post(
    '/cve/list',
    sValidator(
      'json',
      type({ 'cveIds?': type(type('string').describe('CVE id')).array() }).describe('cveList'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cve/update/',
    sValidator(
      'json',
      type({
        'url?': type('string').describe(
          'Url used to update CVE, will default to one set in config',
        ),
        'years?': type(type('string').describe('Year of the CVE archive to download')).array(),
      }).describe('CVE update config'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cve/update/fs', (c) => { throw new Error('Not implemented') })
