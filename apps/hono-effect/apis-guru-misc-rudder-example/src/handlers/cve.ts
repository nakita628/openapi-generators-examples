import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cveHandler = new Hono()
  .get('/cve', (c) => { throw new Error('Not implemented') })
  .post('/cve/check', (c) => { throw new Error('Not implemented') })
  .get('/cve/check/config', (c) => { throw new Error('Not implemented') })
  .post(
    '/cve/check/config',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Token used by to contact the API to check CVE',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Url used to check CVE',
              jsonSchemaExamples: ['https://api.rudder.io/cve/v1/'],
            }),
          ),
        }).annotate({ description: 'CVE check config' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cve/check/last', (c) => { throw new Error('Not implemented') })
  .post(
    '/cve/list',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cveIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'CVE id',
                jsonSchemaExamples: ['CVE-2019-5953'],
              }),
            ),
          ),
        }).annotate({ description: 'cveList' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cve/update/',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Url used to update CVE, will default to one set in config',
              jsonSchemaExamples: ['https://nvd.nist.gov/feeds/json/cve/1.1'],
            }),
          ),
          years: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Year of the CVE archive to download',
                jsonSchemaExamples: ['2019'],
              }),
            ),
          ),
        }).annotate({ description: 'CVE update config' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cve/update/fs', (c) => { throw new Error('Not implemented') })
