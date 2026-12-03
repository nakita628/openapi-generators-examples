import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RGDIDListRequestSchema } from '../components'

export const lookupHandler = new Hono()
  .get('/lookup/geneTypes', (c) => { throw new Error('Not implemented') })
  .post('/lookup/id/map/EnsemblGene', sValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/EnsemblGene/:rgdId',
    sValidator(
      'param',
      v.object({
        rgdId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/EnsemblProtein', sValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/EnsemblProtein/:rgdId',
    sValidator(
      'param',
      v.object({
        rgdId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/EnsemblTranscript', sValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/EnsemblTranscript/:rgdId',
    sValidator(
      'param',
      v.object({
        rgdId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/GTEx', sValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/GTEx/:rgdId',
    sValidator(
      'param',
      v.object({
        rgdId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/GenBankNucleotide', sValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/GenBankNucleotide/:rgdId',
    sValidator(
      'param',
      v.object({
        rgdId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/GenBankProtein', sValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/GenBankProtein/:rgdId',
    sValidator(
      'param',
      v.object({
        rgdId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/HGNC', sValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/HGNC/:rgdId',
    sValidator(
      'param',
      v.object({
        rgdId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/MGI', sValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/MGI/:rgdId',
    sValidator(
      'param',
      v.object({
        rgdId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/NCBIGene', sValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/NCBIGene/:rgdId',
    sValidator(
      'param',
      v.object({
        rgdId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/UniProt', sValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/UniProt/:rgdId',
    sValidator(
      'param',
      v.object({
        rgdId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/maps/:speciesTypeKey',
    sValidator(
      'param',
      v.object({
        speciesTypeKey: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lookup/speciesTypeKeys', (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/standardUnit/:accId',
    sValidator('param', v.object({ accId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
