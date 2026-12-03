import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cveHandler = new Hono()
  .get('/cve', (c) => { throw new Error('Not implemented') })
  .post('/cve/check', (c) => { throw new Error('Not implemented') })
  .get('/cve/check/config', (c) => { throw new Error('Not implemented') })
  .post(
    '/cve/check/config',
    sValidator(
      'json',
      z
        .object({
          apiKey: z
            .string()
            .meta({ description: 'Token used by to contact the API to check CVE' })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description: 'Url used to check CVE',
              examples: ['https://api.rudder.io/cve/v1/'],
            })
            .exactOptional(),
        })
        .meta({ description: 'CVE check config' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cve/check/last', (c) => { throw new Error('Not implemented') })
  .post(
    '/cve/list',
    sValidator(
      'json',
      z
        .object({
          cveIds: z
            .array(z.string().meta({ description: 'CVE id', examples: ['CVE-2019-5953'] }))
            .exactOptional(),
        })
        .meta({ description: 'cveList' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cve/update/',
    sValidator(
      'json',
      z
        .object({
          url: z
            .string()
            .meta({
              description: 'Url used to update CVE, will default to one set in config',
              examples: ['https://nvd.nist.gov/feeds/json/cve/1.1'],
            })
            .exactOptional(),
          years: z
            .array(
              z
                .string()
                .meta({ description: 'Year of the CVE archive to download', examples: ['2019'] }),
            )
            .exactOptional(),
        })
        .meta({ description: 'CVE update config' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cve/update/fs', (c) => { throw new Error('Not implemented') })
