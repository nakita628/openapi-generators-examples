import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RGDIDListRequestSchema } from '../components'

export const lookupHandler = new Hono()
  .get('/lookup/geneTypes', (c) => { throw new Error('Not implemented') })
  .post('/lookup/id/map/EnsemblGene', tbValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/EnsemblGene/:rgdId',
    tbValidator(
      'param',
      Type.Object({
        rgdId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/EnsemblProtein', tbValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/EnsemblProtein/:rgdId',
    tbValidator(
      'param',
      Type.Object({
        rgdId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/EnsemblTranscript', tbValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/EnsemblTranscript/:rgdId',
    tbValidator(
      'param',
      Type.Object({
        rgdId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/GTEx', tbValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/GTEx/:rgdId',
    tbValidator(
      'param',
      Type.Object({
        rgdId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/GenBankNucleotide', tbValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/GenBankNucleotide/:rgdId',
    tbValidator(
      'param',
      Type.Object({
        rgdId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/GenBankProtein', tbValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/GenBankProtein/:rgdId',
    tbValidator(
      'param',
      Type.Object({
        rgdId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/HGNC', tbValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/HGNC/:rgdId',
    tbValidator(
      'param',
      Type.Object({
        rgdId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/MGI', tbValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/MGI/:rgdId',
    tbValidator(
      'param',
      Type.Object({
        rgdId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/NCBIGene', tbValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/NCBIGene/:rgdId',
    tbValidator(
      'param',
      Type.Object({
        rgdId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lookup/id/map/UniProt', tbValidator('json', RGDIDListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/id/map/UniProt/:rgdId',
    tbValidator(
      'param',
      Type.Object({
        rgdId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/maps/:speciesTypeKey',
    tbValidator(
      'param',
      Type.Object({
        speciesTypeKey: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lookup/speciesTypeKeys', (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/standardUnit/:accId',
    tbValidator('param', Type.Object({ accId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
