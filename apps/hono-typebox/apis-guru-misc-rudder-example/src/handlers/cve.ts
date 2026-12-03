import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cveHandler = new Hono()
  .get('/cve', (c) => { throw new Error('Not implemented') })
  .post('/cve/check', (c) => { throw new Error('Not implemented') })
  .get('/cve/check/config', (c) => { throw new Error('Not implemented') })
  .post(
    '/cve/check/config',
    tbValidator(
      'json',
      Type.Object(
        {
          apiKey: Type.Optional(
            Type.String({ description: 'Token used by to contact the API to check CVE' }),
          ),
          url: Type.Optional(
            Type.String({
              description: 'Url used to check CVE',
              examples: ['https://api.rudder.io/cve/v1/'],
            }),
          ),
        },
        { description: 'CVE check config' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cve/check/last', (c) => { throw new Error('Not implemented') })
  .post(
    '/cve/list',
    tbValidator(
      'json',
      Type.Object(
        {
          cveIds: Type.Optional(
            Type.Array(Type.String({ description: 'CVE id', examples: ['CVE-2019-5953'] })),
          ),
        },
        { description: 'cveList' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cve/update/',
    tbValidator(
      'json',
      Type.Object(
        {
          url: Type.Optional(
            Type.String({
              description: 'Url used to update CVE, will default to one set in config',
              examples: ['https://nvd.nist.gov/feeds/json/cve/1.1'],
            }),
          ),
          years: Type.Optional(
            Type.Array(
              Type.String({
                description: 'Year of the CVE archive to download',
                examples: ['2019'],
              }),
            ),
          ),
        },
        { description: 'CVE update config' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cve/update/fs', (c) => { throw new Error('Not implemented') })
