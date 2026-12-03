import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const enmHandler = new Hono()
  .get(
    '/enm/:db/investigation',
    sValidator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        type: z.enum([
          'byinvestigation',
          'byassay',
          'bysubstance',
          'byprovider',
          'bycitation',
          'bystudytype',
          'bystructure_inchikey',
          'bystructure_smiles',
          'bystructure_name',
          'bysubstance_name',
          'bysubstance_type',
        ]),
        search: z.string(),
        inchikey: z.string().exactOptional(),
        id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/compound/:term/:representation',
    sValidator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        term: z.enum(['search', 'url', 'inchikey']),
        representation: z.enum([
          'all',
          'smiles',
          'reach',
          'stdinchi',
          'stdinchikey',
          'names',
          'iupac_name',
          'synonym',
          'cas',
          'einecs',
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        b64search: z.string().exactOptional(),
        casesens: z.stringbool().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        sameas: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/similarity',
    sValidator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        b64search: z.string().exactOptional(),
        type: z.enum(['smiles', 'mol', 'url']).exactOptional(),
        threshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        dataset_uri: z.string().exactOptional(),
        filterBySubstance: z.stringbool().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        sameas: z.string().exactOptional(),
        mol: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/smarts',
    sValidator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        b64search: z.string().exactOptional(),
        type: z.enum(['smiles', 'mol', 'url']).exactOptional(),
        dataset_uri: z.string().exactOptional(),
        filterBySubstance: z.stringbool().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        sameas: z.string().exactOptional(),
        mol: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/study',
    sValidator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
        category: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance',
    sValidator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        type: z
          .enum([
            'substancetype',
            'name',
            'like',
            'regexp',
            'uuif',
            'CompTox',
            'DOI',
            'reliability',
            'purposeFlag',
            'studyResultType',
            'isRobustStudy',
            'citation',
            'citationowner',
            'topcategory',
            'endpointcategory',
            'params',
            'owner_name',
            'owner_uuid',
            'related',
            'reference',
            'facet',
          ])
          .exactOptional(),
        compound_uri: z.string().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        addDummySubstance: z.stringbool().exactOptional(),
        studysummary: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid',
    sValidator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        'property_uris[]': z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/composition',
    sValidator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        all: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/structures',
    sValidator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/study',
    sValidator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
        category: z.string().exactOptional(),
        property_uri: z.string().exactOptional(),
        property: z.string().exactOptional(),
        investigation_uuid: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/studySummary',
    sValidator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
        category: z.string().exactOptional(),
        property_uri: z.string().exactOptional(),
        property: z.string().exactOptional(),
        result: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
