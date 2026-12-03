import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const repositoryHandler = new Hono()
  .get(
    '/repository/entry/show',
    sValidator(
      'query',
      z.object({
        output: z.string().default('media_tabular_extractsheet'),
        entryid: z.string(),
        arg1: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/2017_boulder_election_expenditures',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_2017_boulder_election_expenditures.committee': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.transaction_date': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.name': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.street': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.city': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.state': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.zip': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.expenditure': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_2017_boulder_election_expenditures.purpose': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/any',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/beforeafter',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/biblio',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.biblio.primary_author': z.string().exactOptional(),
        'search.biblio.type': z.string().exactOptional(),
        'search.biblio.institution': z.string().exactOptional(),
        'search.biblio.other_authors': z.string().exactOptional(),
        'search.biblio.publication': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/bio_dicom',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_dicom_test',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.bio_dicom_test.PatientName': z.string().exactOptional(),
        'search.bio_dicom_test.PatientID': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/bio_fasta',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_fastq',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_hmmer_index',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_ome_tiff',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_ontology_assay',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_ontology_cohort',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_ontology_person',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.bio_ontology_person.gender': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/bio_ontology_sample',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_ontology_series',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_ontology_study',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_sam',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_sf_pdb',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_sra',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_stockholm',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/bio_taxonomy',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.bio_taxonomy.rank': z.string().exactOptional(),
        'search.bio_taxonomy.embl_code': z.string().exactOptional(),
        'search.bio_taxonomy.division': z.string().exactOptional(),
        'search.bio_taxonomy.inherited_div': z.stringbool().exactOptional(),
        'search.bio_taxonomy.aliases': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/blogentry',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.blogentry.blogtext': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/bolder_rental_housing',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_bolder_rental_housing.propaddr1': z.string().exactOptional(),
        'search.db_bolder_rental_housing.rentaltype': z.string().exactOptional(),
        'search.db_bolder_rental_housing.bldgtype': z.string().exactOptional(),
        'search.db_bolder_rental_housing.dwellunits': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_bolder_rental_housing.roomunits': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_bolder_rental_housing.neighbrhd': z.string().exactOptional(),
        'search.db_bolder_rental_housing.complexnm': z.string().exactOptional(),
        'search.db_bolder_rental_housing.name': z.string().exactOptional(),
        'search.db_bolder_rental_housing.persontype': z.string().exactOptional(),
        'search.db_bolder_rental_housing.company': z.string().exactOptional(),
        'search.db_bolder_rental_housing.engcompl': z.string().exactOptional(),
        'search.db_bolder_rental_housing.licenseexp': z.string().exactOptional(),
        'search.db_bolder_rental_housing.licensenum': z.string().exactOptional(),
        'search.db_bolder_rental_housing.ppl1_coname': z.string().exactOptional(),
        'search.db_bolder_rental_housing.person_1': z.string().exactOptional(),
        'search.db_bolder_rental_housing.ppl1_role': z.string().exactOptional(),
        'search.db_bolder_rental_housing.ppl2_coname': z.string().exactOptional(),
        'search.db_bolder_rental_housing.person_2': z.string().exactOptional(),
        'search.db_bolder_rental_housing.ppl2_role': z.string().exactOptional(),
        'search.db_bolder_rental_housing.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/bookmarks',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_bookmarks.title': z.string().exactOptional(),
        'search.db_bookmarks.url': z.string().exactOptional(),
        'search.db_bookmarks.category': z.string().exactOptional(),
        'search.db_bookmarks.date': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boston_crime',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boston_crime.offense': z.string().exactOptional(),
        'search.db_boston_crime.offense_code_group': z.string().exactOptional(),
        'search.db_boston_crime.offense_description': z.string().exactOptional(),
        'search.db_boston_crime.district': z.string().exactOptional(),
        'search.db_boston_crime.reporting_area': z.string().exactOptional(),
        'search.db_boston_crime.shooting': z.string().exactOptional(),
        'search.db_boston_crime.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boston_crime.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boston_crime.day_of_week': z.string().exactOptional(),
        'search.db_boston_crime.hour': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boston_crime.street': z.string().exactOptional(),
        'search.db_boston_crime.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boulder_2017_election_contributions',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boulder_2017_election_contributions.committee': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.last_name': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.first_name': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.street': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.city': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.state': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.zip': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.contribution_type': z
          .string()
          .exactOptional(),
        'search.db_boulder_2017_election_contributions.from_candidate': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.date': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_2017_election_contributions.match_amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_2017_election_contributions.ytd_amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_2017_election_contributions.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boulder_campaign_contributions',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boulder_campaign_contributions.committee': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.type': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.committee_num': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.candidate': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.filing_date': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.amended_date': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.official_filing': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.transaction_date': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.last_name': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.first_name': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.street': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.city': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.state': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.zip': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.contribution': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_campaign_contributions.contribution_type': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.anonymous': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.from_candidate': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.match': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boulder_consulting_services',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boulder_consulting_services.fund': z.string().exactOptional(),
        'search.db_boulder_consulting_services.department': z.string().exactOptional(),
        'search.db_boulder_consulting_services.organization': z.string().exactOptional(),
        'search.db_boulder_consulting_services.object': z.string().exactOptional(),
        'search.db_boulder_consulting_services.project': z.string().exactOptional(),
        'search.db_boulder_consulting_services.account_description': z.string().exactOptional(),
        'search.db_boulder_consulting_services.date': z.string().exactOptional(),
        'search.db_boulder_consulting_services.amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_consulting_services.purchase_order': z.string().exactOptional(),
        'search.db_boulder_consulting_services.vendor_name': z.string().exactOptional(),
        'search.db_boulder_consulting_services.comment': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boulder_county_voter_details',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boulder_county_voter_details.first_name': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.last_name': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.registration_date': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.last_updated_date': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.residential_address': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.residential_city': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.mailing_zip_code': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.voter_status': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.party': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.gender': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.birth_year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boulder_county_voter_details.precinct_code': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.congressional': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.state_senate': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.state_house': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.municipality': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.city_ward_district': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.school_district': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boulder_crimes',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boulder_crimes.offense': z.string().exactOptional(),
        'search.db_boulder_crimes.reportdate': z.string().exactOptional(),
        'search.db_boulder_crimes.blockadd': z.string().exactOptional(),
        'search.db_boulder_crimes.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boulder_emails',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boulder_emails.sent_from': z.string().exactOptional(),
        'search.db_boulder_emails.sent_to': z.string().exactOptional(),
        'search.db_boulder_emails.sent_cc': z.string().exactOptional(),
        'search.db_boulder_emails.received_date': z.string().exactOptional(),
        'search.db_boulder_emails.email_subject': z.string().exactOptional(),
        'search.db_boulder_emails.plain_text_body': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boulder_employee_salaries',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boulder_employee_salaries.position_description': z.string().exactOptional(),
        'search.db_boulder_employee_salaries.department': z.string().exactOptional(),
        'search.db_boulder_employee_salaries.employee_flsa_exempt_y_n': z.string().exactOptional(),
        'search.db_boulder_employee_salaries.pay_range_min': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_employee_salaries.pay_range_max': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_employee_salaries.employee_hourly_pay_rate': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_employee_salaries.employee_fte_in_this_position': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_employee_salaries.employee_annual_base_salary': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/calendar',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/campaign_donors',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_campaign_donors.committee': z.string().exactOptional(),
        'search.db_campaign_donors.amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_campaign_donors.party': z.string().exactOptional(),
        'search.db_campaign_donors.donor': z.string().exactOptional(),
        'search.db_campaign_donors.gender': z.string().exactOptional(),
        'search.db_campaign_donors.city': z.string().exactOptional(),
        'search.db_campaign_donors.state': z.string().exactOptional(),
        'search.db_campaign_donors.zip_code': z.string().exactOptional(),
        'search.db_campaign_donors.employer': z.string().exactOptional(),
        'search.db_campaign_donors.occupation': z.string().exactOptional(),
        'search.db_campaign_donors.date': z.string().exactOptional(),
        'search.db_campaign_donors.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/campaign_expenditures',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_campaign_expenditures.committee': z.string().exactOptional(),
        'search.db_campaign_expenditures.amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_campaign_expenditures.party': z.string().exactOptional(),
        'search.db_campaign_expenditures.recipient': z.string().exactOptional(),
        'search.db_campaign_expenditures.city': z.string().exactOptional(),
        'search.db_campaign_expenditures.state': z.string().exactOptional(),
        'search.db_campaign_expenditures.zip_code': z.string().exactOptional(),
        'search.db_campaign_expenditures.transaction_date': z.string().exactOptional(),
        'search.db_campaign_expenditures.purpose': z.string().exactOptional(),
        'search.db_campaign_expenditures.memo_text': z.string().exactOptional(),
        'search.db_campaign_expenditures.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/cataloglink',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/cdm_grid',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/chatroom',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/colorado_water_rights',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_colorado_water_rights.structure_name': z.string().exactOptional(),
        'search.db_colorado_water_rights.structure_type': z.string().exactOptional(),
        'search.db_colorado_water_rights.water_source': z.string().exactOptional(),
        'search.db_colorado_water_rights.county': z.string().exactOptional(),
        'search.db_colorado_water_rights.adjudication_date': z.string().exactOptional(),
        'search.db_colorado_water_rights.appropriation_date': z.string().exactOptional(),
        'search.db_colorado_water_rights.priority_no': z.string().exactOptional(),
        'search.db_colorado_water_rights.decreed_uses': z.string().exactOptional(),
        'search.db_colorado_water_rights.net_absolute': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_colorado_water_rights.net_conditional': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_colorado_water_rights.net_apex_absolute': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_colorado_water_rights.net_apex_conditional': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_colorado_water_rights.decreed_units': z.string().exactOptional(),
        'search.db_colorado_water_rights.seasonal_limits': z.string().exactOptional(),
        'search.db_colorado_water_rights.comments': z.string().exactOptional(),
        'search.db_colorado_water_rights.more_information': z.string().exactOptional(),
        'search.db_colorado_water_rights.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/committee_donations',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_committee_donations.committee': z.string().exactOptional(),
        'search.db_committee_donations.amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_committee_donations.recipient': z.string().exactOptional(),
        'search.db_committee_donations.date': z.string().exactOptional(),
        'search.db_committee_donations.city': z.string().exactOptional(),
        'search.db_committee_donations.state': z.string().exactOptional(),
        'search.db_committee_donations.zip_code': z.string().exactOptional(),
        'search.db_committee_donations.employer': z.string().exactOptional(),
        'search.db_committee_donations.occupation': z.string().exactOptional(),
        'search.db_committee_donations.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/community_datahub',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/community_resource',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.community_resource.resource_type': z.string().exactOptional(),
        'search.community_resource.address': z.string().exactOptional(),
        'search.community_resource.city': z.string().exactOptional(),
        'search.community_resource.state': z.string().exactOptional(),
        'search.community_resource.zipcode': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/construction_permits',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_construction_permits.address': z.string().exactOptional(),
        'search.db_construction_permits.case_status': z.string().exactOptional(),
        'search.db_construction_permits.category': z.string().exactOptional(),
        'search.db_construction_permits.building_uses_and_work_scopes': z.string().exactOptional(),
        'search.db_construction_permits.permit_types': z.string().exactOptional(),
        'search.db_construction_permits.total_project_value': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_construction_permits.total_subpermit_value': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_construction_permits.applied': z.string().exactOptional(),
        'search.db_construction_permits.approved': z.string().exactOptional(),
        'search.db_construction_permits.issued': z.string().exactOptional(),
        'search.db_construction_permits.co_date': z.string().exactOptional(),
        'search.db_construction_permits.completion_date': z.string().exactOptional(),
        'search.db_construction_permits.new_res_unit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_construction_permits.existing_res_unit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_construction_permits.affordable_hsg_unit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_construction_permits.new_sf': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_construction_permits.remodel_sf': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_construction_permits.narrative_description': z.string().exactOptional(),
        'search.db_construction_permits.primary_first_name': z.string().exactOptional(),
        'search.db_construction_permits.primary_last_name': z.string().exactOptional(),
        'search.db_construction_permits.primary_company': z.string().exactOptional(),
        'search.db_construction_permits.contractor_first_name': z.string().exactOptional(),
        'search.db_construction_permits.contractor_last_name': z.string().exactOptional(),
        'search.db_construction_permits.contractor_company': z.string().exactOptional(),
        'search.db_construction_permits.owner1_first_name': z.string().exactOptional(),
        'search.db_construction_permits.owner1_last_name': z.string().exactOptional(),
        'search.db_construction_permits.owner1_company': z.string().exactOptional(),
        'search.db_construction_permits.owner2_first_name': z.string().exactOptional(),
        'search.db_construction_permits.owner2_last_name': z.string().exactOptional(),
        'search.db_construction_permits.owner2_company': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/contact',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_contact.name': z.string().exactOptional(),
        'search.db_contact.institution': z.string().exactOptional(),
        'search.db_contact.email': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/db_co_indicators',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_db_co_indicators.geo_name': z.string().exactOptional(),
        'search.db_db_co_indicators.domain': z.string().exactOptional(),
        'search.db_db_co_indicators.subdomain': z.string().exactOptional(),
        'search.db_db_co_indicators.indicatorName': z.string().exactOptional(),
        'search.db_db_co_indicators.description': z.string().exactOptional(),
        'search.db_db_co_indicators.measure': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_db_co_indicators.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/earth_satellite_landsat',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.earth_satellite_landsat.sensor': z.string().exactOptional(),
        'search.earth_satellite_landsat.satellite': z.string().exactOptional(),
        'search.earth_satellite_landsat.wrs_path_number': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.earth_satellite_landsat.wrs_row_number': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.earth_satellite_landsat.ground_station': z.string().exactOptional(),
        'search.earth_satellite_landsat.archive_version_number': z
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
    '/repository/search/type/faq',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/fec_pacs',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_fec_pacs.committee': z.string().exactOptional(),
        'search.db_fec_pacs.total_receipts': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.beginning_cash': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.ending_cash': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.contributions_from_individuals': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.contributions_from_other_committees': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.trans_from_affiliates': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.contributions_to_other_committee': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.contributions_from_candidate': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.loans_from_candidate': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.total_loans_received': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.total_distributions': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.transfers_to_affiliates': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.refunds_to_individuals': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.refends_to_othercommittees': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.candidate_loan_repayments': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.loan_repayments': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/feccandidates',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_feccandidates.name': z.string().exactOptional(),
        'search.db_feccandidates.party': z.string().exactOptional(),
        'search.db_feccandidates.state': z.string().exactOptional(),
        'search.db_feccandidates.district': z.string().exactOptional(),
        'search.db_feccandidates.gender': z.string().exactOptional(),
        'search.db_feccandidates.beginning_cash': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.ending_cash': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.total_receipts': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.total_indivual_contributions': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.transfers_from_committees': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.transfers_to_committees': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.total_disbursements': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.contributions_from_candidate': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.loans_from_candidates': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.other_loans': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.candidate_loan_repayments': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.other_loan_repayments': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.debts_owed_by': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.contributions_from_other_committees': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.contributions_from_party_committees': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.coverage_end_date': z.string().exactOptional(),
        'search.db_feccandidates.individual_refunds': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.committee_refunds': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/feed',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/file',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/fits_data',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.fits_data.origin': z.string().exactOptional(),
        'search.fits_data.telescope': z.string().exactOptional(),
        'search.fits_data.instrument': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/ftp',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/gadgets_countdown',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/gadgets_stock',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/gadgets_weather',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/gazeteer_census_tracts',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_gazeteer_census_tracts.state': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.state_fips': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.county_name': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.county_fips': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.census_tract_id': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.full_census_tract_id': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.land_area': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_gazeteer_census_tracts.water_area': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_gazeteer_census_tracts.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/gazeteer_counties',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_gazeteer_counties.state_abbreviation': z.string().exactOptional(),
        'search.db_gazeteer_counties.state_fips': z.string().exactOptional(),
        'search.db_gazeteer_counties.county_fips': z.string().exactOptional(),
        'search.db_gazeteer_counties.full_county_fips': z.string().exactOptional(),
        'search.db_gazeteer_counties.county_name': z.string().exactOptional(),
        'search.db_gazeteer_counties.area_land': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_gazeteer_counties.area_water': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_gazeteer_counties.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/geo_geojson',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/geo_geotiff',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/geo_gpx',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.geo_gpx.distance': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.geo_gpx.total_time': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.geo_gpx.moving_time': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.geo_gpx.speed': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.geo_gpx.elevation_gain': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.geo_gpx.elevation_loss': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/geo_hdf5',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/geo_kml',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/geo_shapefile',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/geo_shapefile_fips',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/glossary',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/gridaggregation',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/group',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/hipchat_group',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/homepage',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/incident',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.incident.incidenttype': z.string().exactOptional(),
        'search.incident.cause': z.string().exactOptional(),
        'search.incident.state': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/jeopardy',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_jeopardy.question': z.string().exactOptional(),
        'search.db_jeopardy.answer': z.string().exactOptional(),
        'search.db_jeopardy.round': z.string().exactOptional(),
        'search.db_jeopardy.category': z.string().exactOptional(),
        'search.db_jeopardy.air_date': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/latlonimage',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/lidar_collection',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/lidar_las',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/lidar_lvis',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/link',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/localfiles',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/locations',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_locations.name': z.string().exactOptional(),
        'search.db_locations.type': z.string().exactOptional(),
        'search.db_locations.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/map_googlemap',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/media_audiofile',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/media_imageloop',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/media_photoalbum',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/media_video_channel',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/media_video_quicktime',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/media_youtubevideo',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/notes',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_notes.note': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/notes_jsonfile',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/notes_note',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/notes_notebook',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/nwsfeed',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/opendaplink',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/owl.class',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/owl.ontology',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/pasteitentry',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/point_text',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/police_stop_data',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_police_stop_data.race': z.string().exactOptional(),
        'search.db_police_stop_data.ethnicity': z.string().exactOptional(),
        'search.db_police_stop_data.sex': z.string().exactOptional(),
        'search.db_police_stop_data.minutes': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_police_stop_data.date': z.string().exactOptional(),
        'search.db_police_stop_data.address': z.string().exactOptional(),
        'search.db_police_stop_data.resident': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/poll',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_campaign',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_casestudy',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_casestudy.intended_use': z.string().exactOptional(),
        'search.project_casestudy.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_contribution',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_dataformat',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_dataformat.data_type': z.string().exactOptional(),
        'search.project_dataformat.field': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_dataset',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_dataset.dataset_id': z.string().exactOptional(),
        'search.project_dataset.data_type': z.string().exactOptional(),
        'search.project_dataset.data_level': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_deployment',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_experiment',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_fieldnote',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_gps_controlpoints',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_gps_raw',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_gps_rinex',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_instrument',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_learning_resource',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_learning_resource.topic': z.string().exactOptional(),
        'search.project_learning_resource.grade_level': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_meeting',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_meeting.topic': z.string().exactOptional(),
        'search.project_meeting.location': z.string().exactOptional(),
        'search.project_meeting.participants': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_organization',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_organization.organization_type': z.string().exactOptional(),
        'search.project_organization.status': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_program',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_project',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_service',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_service.service_type': z.string().exactOptional(),
        'search.project_service.provider': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_site',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_site.short_name': z.string().exactOptional(),
        'search.project_site.site_type': z.string().exactOptional(),
        'search.project_site.status': z.string().exactOptional(),
        'search.project_site.network': z.string().exactOptional(),
        'search.project_site.country': z.string().exactOptional(),
        'search.project_site.state': z.string().exactOptional(),
        'search.project_site.county': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_softwarepackage',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_softwarepackage.software_use': z.string().exactOptional(),
        'search.project_softwarepackage.software_type': z.string().exactOptional(),
        'search.project_softwarepackage.domain': z.string().exactOptional(),
        'search.project_softwarepackage.platform': z.string().exactOptional(),
        'search.project_softwarepackage.license': z.string().exactOptional(),
        'search.project_softwarepackage.status': z.string().exactOptional(),
        'search.project_softwarepackage.capabilities': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_standard_name',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_standard_name.unit': z.string().exactOptional(),
        'search.project_standard_name.aliases': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_surveylocation',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_term',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_term.value': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_visit',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/project_vocabulary',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/property_sales',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_property_sales.property_address': z.string().exactOptional(),
        'search.db_property_sales.city': z.string().exactOptional(),
        'search.db_property_sales.zipcode': z.string().exactOptional(),
        'search.db_property_sales.sale_price': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_property_sales.sale_date': z.string().exactOptional(),
        'search.db_property_sales.seller': z.string().exactOptional(),
        'search.db_property_sales.buyer': z.string().exactOptional(),
        'search.db_property_sales.type': z.string().exactOptional(),
        'search.db_property_sales.building_description': z.string().exactOptional(),
        'search.db_property_sales.building_design': z.string().exactOptional(),
        'search.db_property_sales.subdivision': z.string().exactOptional(),
        'search.db_property_sales.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/propertydb',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_propertydb.property_id': z.string().exactOptional(),
        'search.db_propertydb.owner': z.string().exactOptional(),
        'search.db_propertydb.address': z.string().exactOptional(),
        'search.db_propertydb.city': z.string().exactOptional(),
        'search.db_propertydb.state': z.string().exactOptional(),
        'search.db_propertydb.value': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_propertydb.building_type': z.string().exactOptional(),
        'search.db_propertydb.house_size': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_propertydb.lot_sqft': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_propertydb.lot_acres': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_propertydb.price_sqft': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_propertydb.location': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/python_notebook',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/slack_team',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/statusboard',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_statusboard.what': z.string().exactOptional(),
        'search.db_statusboard.status': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/sunrisesunset',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/tasks',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_tasks.title': z.string().exactOptional(),
        'search.db_tasks.priority': z.string().exactOptional(),
        'search.db_tasks.status': z.string().exactOptional(),
        'search.db_tasks.complete': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_tasks.assignedto': z.string().exactOptional(),
        'search.db_tasks.startdate': z.string().exactOptional(),
        'search.db_tasks.enddate': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/tmdbmovies',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_tmdbmovies.original_title': z.string().exactOptional(),
        'search.db_tmdbmovies.overview': z.string().exactOptional(),
        'search.db_tmdbmovies.budget': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_tmdbmovies.genres': z.string().exactOptional(),
        'search.db_tmdbmovies.homepage': z.string().exactOptional(),
        'search.db_tmdbmovies.movie_id': z.string().exactOptional(),
        'search.db_tmdbmovies.keywords': z.string().exactOptional(),
        'search.db_tmdbmovies.original_language': z.string().exactOptional(),
        'search.db_tmdbmovies.popularity': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_tmdbmovies.production_companies': z.string().exactOptional(),
        'search.db_tmdbmovies.production_countries': z.string().exactOptional(),
        'search.db_tmdbmovies.release_date': z.string().exactOptional(),
        'search.db_tmdbmovies.revenue': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_tmdbmovies.runtime': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_tmdbmovies.spoken_languages': z.string().exactOptional(),
        'search.db_tmdbmovies.status': z.string().exactOptional(),
        'search.db_tmdbmovies.tagline': z.string().exactOptional(),
        'search.db_tmdbmovies.title': z.string().exactOptional(),
        'search.db_tmdbmovies.vote_average': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_tmdbmovies.vote_count': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/todo',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_todo.checked': z.stringbool().exactOptional(),
        'search.db_todo.title': z.string().exactOptional(),
        'search.db_todo.category': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/trip_event',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/trip_flight',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/trip_hotel',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/trip_report',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/trip_trip',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_awc_metar',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_awc_metar.site_id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_biz_stockseries',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_bls_series',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_bls_series.survey_name': z.string().exactOptional(),
        'search.type_bls_series.measure_data_type': z.string().exactOptional(),
        'search.type_bls_series.industry': z.string().exactOptional(),
        'search.type_bls_series.sector': z.string().exactOptional(),
        'search.type_bls_series.area': z.string().exactOptional(),
        'search.type_bls_series.item': z.string().exactOptional(),
        'search.type_bls_series.seasonality': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_bls_survey',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_census_acs',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_census_acs.fields': z.string().exactOptional(),
        'search.type_census_acs.for_type': z.string().exactOptional(),
        'search.type_census_acs.in_type1': z.string().exactOptional(),
        'search.type_census_acs.in_type2': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_daymet',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_db_table',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_document_csv',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_document_doc',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_document_html',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_document_pdf',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_document_ppt',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_document_xls',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_drilsdown_casestudy',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_edgar_filing',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_edgar_filing.form_type': z.string().exactOptional(),
        'search.type_edgar_filing.company_name': z.string().exactOptional(),
        'search.type_edgar_filing.cik_number': z.string().exactOptional(),
        'search.type_edgar_filing.standard_industrial_classification': z.string().exactOptional(),
        'search.type_edgar_filing.irs_number': z.string().exactOptional(),
        'search.type_edgar_filing.state': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_eia_category',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_eia_series',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_esri_featureserver',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_esri_geometryserver',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_esri_gpserver',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_esri_imageserver',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_esri_layer',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_esri_layer.layer_type': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_esri_mapserver',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_esri_restfolder',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_esri_restserver',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_esri_restservice',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_extremes',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_extremes.region': z.string().exactOptional(),
        'search.type_extremes.variable': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_fred_category',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_fred_series',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_gtfs_agency',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_gtfs_route',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_gtfs_route.route_id': z.string().exactOptional(),
        'search.type_gtfs_route.stop_names': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_gtfs_routes',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_gtfs_stop',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_gtfs_stop.stop_id': z.string().exactOptional(),
        'search.type_gtfs_stop.stop_code': z.string().exactOptional(),
        'search.type_gtfs_stop.zone_id': z.string().exactOptional(),
        'search.type_gtfs_stop.location_type': z.string().exactOptional(),
        'search.type_gtfs_stop.wheelchair_boarding': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_gtfs_stops',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_gtfs_trip',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_gtfs_trip.trip_id': z.string().exactOptional(),
        'search.type_gtfs_trip.stop_ids': z.string().exactOptional(),
        'search.type_gtfs_trip.wheelchair_accessible': z.string().exactOptional(),
        'search.type_gtfs_trip.bikes_allowed': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_hazarddata',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_hazarddata.source': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_hydro_colorado',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_hydro_colorado.site_id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_idv_bundle',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_image',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_image_airport',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_image_webcam',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_mb',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_mb_collection',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_mb_point_basic',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_metameta_dictionary',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_metameta_dictionary.field_index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_metameta_dictionary.dictionary_type': z.string().exactOptional(),
        'search.type_metameta_dictionary.short_name': z.string().exactOptional(),
        'search.type_metameta_dictionary.super_type': z.string().exactOptional(),
        'search.type_metameta_dictionary.isgroup': z.stringbool().exactOptional(),
        'search.type_metameta_dictionary.handler_class': z.string().exactOptional(),
        'search.type_metameta_dictionary.properties': z.string().exactOptional(),
        'search.type_metameta_dictionary.wiki_text': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_metameta_field',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_metameta_field.field_index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_metameta_field.field_id': z.string().exactOptional(),
        'search.type_metameta_field.datatype': z.string().exactOptional(),
        'search.type_metameta_field.enumeration_values': z.string().exactOptional(),
        'search.type_metameta_field.properties': z.string().exactOptional(),
        'search.type_metameta_field.database_column_size': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_metameta_field.missing': z.string().exactOptional(),
        'search.type_metameta_field.unit': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_nasaames',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_ncss',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_nitf',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_ameriflux_level2',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_ameriflux_level2.site_id': z.string().exactOptional(),
        'search.type_point_ameriflux_level2.contact': z.string().exactOptional(),
        'search.type_point_ameriflux_level2.ecosystem_type': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_amrc_final',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_amrc_final.site_id': z.string().exactOptional(),
        'search.type_point_amrc_final.site_name': z.string().exactOptional(),
        'search.type_point_amrc_final.argos_id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_amrc_freewave',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_amrc_freewave.station_name': z.string().exactOptional(),
        'search.type_point_amrc_freewave.format': z.string().exactOptional(),
        'search.type_point_amrc_freewave.datalogger_model': z.string().exactOptional(),
        'search.type_point_amrc_freewave.datalogger_serial': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_czo',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_gcnet',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_geomag_iaga2002',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_geomag_iaga2002.iaga_code': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.station_name': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.source_of_data': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.digital_sampling': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.data_interval': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.data_type': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_hydro_waterml',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_hydro_waterml.site_code': z.string().exactOptional(),
        'search.type_point_hydro_waterml.site_name': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_icebridge_atm_icessn',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_icebridge_atm_qfit',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_icebridge_mccords_irmcr2',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_icebridge_mccords_irmcr3',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_icebridge_paris',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_idv',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_inline',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_ncdc_climate',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_netcdf',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_noaa_carbon',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_noaa_carbon.site_id': z.string().exactOptional(),
        'search.type_point_noaa_carbon.parameter': z.string().exactOptional(),
        'search.type_point_noaa_carbon.project': z.string().exactOptional(),
        'search.type_point_noaa_carbon.lab_id_number': z.string().exactOptional(),
        'search.type_point_noaa_carbon.measurement_group': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_noaa_flask_event',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_noaa_flask_event.site_id': z.string().exactOptional(),
        'search.type_point_noaa_flask_event.parameter': z.string().exactOptional(),
        'search.type_point_noaa_flask_event.project': z.string().exactOptional(),
        'search.type_point_noaa_flask_event.lab_id_number': z.string().exactOptional(),
        'search.type_point_noaa_flask_event.measurement_group': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_noaa_flask_month',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_noaa_flask_month.site_id': z.string().exactOptional(),
        'search.type_point_noaa_flask_month.parameter': z.string().exactOptional(),
        'search.type_point_noaa_flask_month.project': z.string().exactOptional(),
        'search.type_point_noaa_flask_month.lab_id_number': z.string().exactOptional(),
        'search.type_point_noaa_flask_month.measurement_group': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_noaa_madis',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_noaa_tower',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_noaa_tower.site_id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_ocean_cnv',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_ocean_csv_sado_TTS',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_ocean_csv_sado_meteo',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_ocean_csv_sado_position',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_ocean_netcdf_glider',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_ocean_netcdf_track.platform': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_ocean_netcdf_track',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_ocean_netcdf_track.platform': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_ocean_ooi_dmgx',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_openaq',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_openaq.location': z.string().exactOptional(),
        'search.type_point_openaq.country': z.string().exactOptional(),
        'search.type_point_openaq.city': z.string().exactOptional(),
        'search.type_point_openaq.hours_offset': z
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
    '/repository/search/type/type_point_pbo_position_time_series',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_pbo_position_time_series.four_char_id': z.string().exactOptional(),
        'search.type_point_pbo_position_time_series.station_name': z.string().exactOptional(),
        'search.type_point_pbo_position_time_series.reference_frame': z.string().exactOptional(),
        'search.type_point_pbo_position_time_series.format_version': z.string().exactOptional(),
        'search.type_point_pbo_position_time_series.processing_center': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_simple_records',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_snotel',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_snotel.site_id': z.string().exactOptional(),
        'search.type_point_snotel.site_number': z.string().exactOptional(),
        'search.type_point_snotel.state': z.string().exactOptional(),
        'search.type_point_snotel.network': z.string().exactOptional(),
        'search.type_point_snotel.huc_name': z.string().exactOptional(),
        'search.type_point_snotel.huc_id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_text',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_point_wsbb_ggp',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_wsbb_ggp.station': z.string().exactOptional(),
        'search.type_point_wsbb_ggp.instrument': z.string().exactOptional(),
        'search.type_point_wsbb_ggp.author': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_psd_monthly_climate_index',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_psd_monthly_climate_index.units': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_quandl_series',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_service_group',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_service_link',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_socrata_series',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_sounding_cod',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_sounding_frd',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_sounding_gsd',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_sounding_wyoming',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_tmy',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_tweet',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_usgs_gauge',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_virtual',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_wms_capabilities',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/type_wms_layer',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/ufo_sightings',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_ufo_sightings.datetime': z.string().exactOptional(),
        'search.db_ufo_sightings.city': z.string().exactOptional(),
        'search.db_ufo_sightings.state': z.string().exactOptional(),
        'search.db_ufo_sightings.country': z.string().exactOptional(),
        'search.db_ufo_sightings.shape': z.string().exactOptional(),
        'search.db_ufo_sightings.duration_seconds': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_ufo_sightings.duration_hours_min': z.string().exactOptional(),
        'search.db_ufo_sightings.comments': z.string().exactOptional(),
        'search.db_ufo_sightings.date_posted': z.string().exactOptional(),
        'search.db_ufo_sightings.latitude': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_ufo_sightings.longitude': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/us_places',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_us_places.feature_name': z.string().exactOptional(),
        'search.db_us_places.feature_class': z.string().exactOptional(),
        'search.db_us_places.state_alpha': z.string().exactOptional(),
        'search.db_us_places.county_name': z.string().exactOptional(),
        'search.db_us_places.location': z.string().exactOptional(),
        'search.db_us_places.elev_in_ft': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/vote_yesno',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_vote_yesno.vote': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/weblog',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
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
    '/repository/search/type/wikipage',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.wikipage.wikitext': z.string().exactOptional(),
        'search.wikipage.category': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
