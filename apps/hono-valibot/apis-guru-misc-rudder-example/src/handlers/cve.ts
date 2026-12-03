import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cveHandler = new Hono()
  .get('/cve', (c) => { throw new Error('Not implemented') })
  .post('/cve/check', (c) => { throw new Error('Not implemented') })
  .get('/cve/check/config', (c) => { throw new Error('Not implemented') })
  .post(
    '/cve/check/config',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            apiKey: v.pipe(
              v.string(),
              v.description('Token used by to contact the API to check CVE'),
            ),
            url: v.pipe(
              v.string(),
              v.description('Url used to check CVE'),
              v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
            ),
          }),
        ),
        v.description('CVE check config'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cve/check/last', (c) => { throw new Error('Not implemented') })
  .post(
    '/cve/list',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            cveIds: v.array(
              v.pipe(
                v.string(),
                v.description('CVE id'),
                v.metadata({ examples: ['CVE-2019-5953'] }),
              ),
            ),
          }),
        ),
        v.description('cveList'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cve/update/',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            url: v.pipe(
              v.string(),
              v.description('Url used to update CVE, will default to one set in config'),
              v.metadata({ examples: ['https://nvd.nist.gov/feeds/json/cve/1.1'] }),
            ),
            years: v.array(
              v.pipe(
                v.string(),
                v.description('Year of the CVE archive to download'),
                v.metadata({ examples: ['2019'] }),
              ),
            ),
          }),
        ),
        v.description('CVE update config'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cve/update/fs', (c) => { throw new Error('Not implemented') })
