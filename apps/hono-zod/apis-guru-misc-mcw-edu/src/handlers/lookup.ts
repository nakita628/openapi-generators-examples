import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RGDIDListRequestSchema } from '../components'

export const lookupHandler = new Hono()
  .get('/lookup/geneTypes', (c) => { throw new Error('Not implemented') })
  .post('/lookup/id/map/EnsemblGene', sValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/EnsemblGene/:rgdId',
    sValidator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/maps/:speciesTypeKey',
    sValidator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lookup/speciesTypeKeys', (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/standardUnit/:accId',
    sValidator('param', z.object({ accId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
