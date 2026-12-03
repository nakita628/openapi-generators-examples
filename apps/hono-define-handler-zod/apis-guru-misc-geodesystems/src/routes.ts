import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BasicSecurityScheme = {
  description: 'Basic HTTP Authentication',
  scheme: 'basic',
  type: 'http',
}

export const getRepositoryEntryShowHandler = defineHandler({
  query: z.object({
    output: z.string().default('media_tabular_extractsheet'),
    entryid: z.string(),
    arg1: z.string().exactOptional(),
  }),
})

export const getRepositorySearchType2017BoulderElectionExpendituresHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeAnyHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBeforeafterHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBiblioHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.biblio.primary_author': z.string().exactOptional(),
    'search.biblio.type': z.string().exactOptional(),
    'search.biblio.institution': z.string().exactOptional(),
    'search.biblio.other_authors': z.string().exactOptional(),
    'search.biblio.publication': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeBioDicomHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioDicomTestHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.bio_dicom_test.PatientName': z.string().exactOptional(),
    'search.bio_dicom_test.PatientID': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeBioFastaHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioFastqHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioHmmerIndexHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioOmeTiffHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioOntologyAssayHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioOntologyCohortHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioOntologyPersonHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.bio_ontology_person.gender': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeBioOntologySampleHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioOntologySeriesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioOntologyStudyHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioSamHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioSfPdbHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioSraHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioStockholmHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeBioTaxonomyHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.bio_taxonomy.rank': z.string().exactOptional(),
    'search.bio_taxonomy.embl_code': z.string().exactOptional(),
    'search.bio_taxonomy.division': z.string().exactOptional(),
    'search.bio_taxonomy.inherited_div': z.stringbool().exactOptional(),
    'search.bio_taxonomy.aliases': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeBlogentryHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.blogentry.blogtext': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeBolderRentalHousingHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_bolder_rental_housing.propaddr1': z.string().exactOptional(),
    'search.db_bolder_rental_housing.rentaltype': z.string().exactOptional(),
    'search.db_bolder_rental_housing.bldgtype': z.string().exactOptional(),
    'search.db_bolder_rental_housing.dwellunits': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_bolder_rental_housing.roomunits': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeBookmarksHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_bookmarks.title': z.string().exactOptional(),
    'search.db_bookmarks.url': z.string().exactOptional(),
    'search.db_bookmarks.category': z.string().exactOptional(),
    'search.db_bookmarks.date': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeBostonCrimeHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeBoulder2017ElectionContributionsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    'search.db_boulder_2017_election_contributions.contribution_type': z.string().exactOptional(),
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
})

export const getRepositorySearchTypeBoulderCampaignContributionsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeBoulderConsultingServicesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeBoulderCountyVoterDetailsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeBoulderCrimesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_boulder_crimes.offense': z.string().exactOptional(),
    'search.db_boulder_crimes.reportdate': z.string().exactOptional(),
    'search.db_boulder_crimes.blockadd': z.string().exactOptional(),
    'search.db_boulder_crimes.location': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeBoulderEmailsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeBoulderEmployeeSalariesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeCalendarHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeCampaignDonorsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeCampaignExpendituresHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeCataloglinkHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeCdmGridHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeChatroomHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeColoradoWaterRightsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeCommitteeDonationsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeCommunityDatahubHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeCommunityResourceHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.community_resource.resource_type': z.string().exactOptional(),
    'search.community_resource.address': z.string().exactOptional(),
    'search.community_resource.city': z.string().exactOptional(),
    'search.community_resource.state': z.string().exactOptional(),
    'search.community_resource.zipcode': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeConstructionPermitsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_construction_permits.existing_res_unit': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_construction_permits.affordable_hsg_unit': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_construction_permits.new_sf': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_construction_permits.remodel_sf': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeContactHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_contact.name': z.string().exactOptional(),
    'search.db_contact.institution': z.string().exactOptional(),
    'search.db_contact.email': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeDbCoIndicatorsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeEarthSatelliteLandsatHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.earth_satellite_landsat.sensor': z.string().exactOptional(),
    'search.earth_satellite_landsat.satellite': z.string().exactOptional(),
    'search.earth_satellite_landsat.wrs_path_number': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.earth_satellite_landsat.wrs_row_number': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.earth_satellite_landsat.ground_station': z.string().exactOptional(),
    'search.earth_satellite_landsat.archive_version_number': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeFaqHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeFecPacsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeFeccandidatesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeFeedHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeFileHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeFitsDataHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.fits_data.origin': z.string().exactOptional(),
    'search.fits_data.telescope': z.string().exactOptional(),
    'search.fits_data.instrument': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeFtpHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeGadgetsCountdownHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeGadgetsStockHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeGadgetsWeatherHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeGazeteerCensusTractsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeGazeteerCountiesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeGeoGeojsonHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeGeoGeotiffHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeGeoGpxHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeGeoHdf5Handler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeGeoKmlHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeGeoShapefileHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeGeoShapefileFipsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeGlossaryHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeGridaggregationHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeGroupHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeHipchatGroupHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeHomepageHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeIncidentHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.incident.incidenttype': z.string().exactOptional(),
    'search.incident.cause': z.string().exactOptional(),
    'search.incident.state': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeJeopardyHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_jeopardy.question': z.string().exactOptional(),
    'search.db_jeopardy.answer': z.string().exactOptional(),
    'search.db_jeopardy.round': z.string().exactOptional(),
    'search.db_jeopardy.category': z.string().exactOptional(),
    'search.db_jeopardy.air_date': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeLatlonimageHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeLidarCollectionHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeLidarLasHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeLidarLvisHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeLinkHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeLocalfilesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeLocationsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_locations.name': z.string().exactOptional(),
    'search.db_locations.type': z.string().exactOptional(),
    'search.db_locations.location': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeMapGooglemapHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeMediaAudiofileHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeMediaImageloopHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeMediaPhotoalbumHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeMediaVideoChannelHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeMediaVideoQuicktimeHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeMediaYoutubevideoHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeNotesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_notes.note': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeNotesJsonfileHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeNotesNoteHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeNotesNotebookHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeNwsfeedHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeOpendaplinkHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeOwlClassHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeOwlOntologyHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypePasteitentryHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypePointTextHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypePoliceStopDataHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_police_stop_data.race': z.string().exactOptional(),
    'search.db_police_stop_data.ethnicity': z.string().exactOptional(),
    'search.db_police_stop_data.sex': z.string().exactOptional(),
    'search.db_police_stop_data.minutes': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_police_stop_data.date': z.string().exactOptional(),
    'search.db_police_stop_data.address': z.string().exactOptional(),
    'search.db_police_stop_data.resident': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypePollHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectCampaignHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectCasestudyHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.project_casestudy.intended_use': z.string().exactOptional(),
    'search.project_casestudy.location': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectContributionHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectDataformatHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.project_dataformat.data_type': z.string().exactOptional(),
    'search.project_dataformat.field': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectDatasetHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.project_dataset.dataset_id': z.string().exactOptional(),
    'search.project_dataset.data_type': z.string().exactOptional(),
    'search.project_dataset.data_level': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectDeploymentHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectExperimentHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectFieldnoteHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectGpsControlpointsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectGpsRawHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectGpsRinexHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectInstrumentHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectLearningResourceHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.project_learning_resource.topic': z.string().exactOptional(),
    'search.project_learning_resource.grade_level': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectMeetingHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.project_meeting.topic': z.string().exactOptional(),
    'search.project_meeting.location': z.string().exactOptional(),
    'search.project_meeting.participants': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectOrganizationHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.project_organization.organization_type': z.string().exactOptional(),
    'search.project_organization.status': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectProgramHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectProjectHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectServiceHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.project_service.service_type': z.string().exactOptional(),
    'search.project_service.provider': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectSiteHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeProjectSoftwarepackageHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeProjectStandardNameHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.project_standard_name.unit': z.string().exactOptional(),
    'search.project_standard_name.aliases': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectSurveylocationHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectTermHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.project_term.value': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectVisitHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeProjectVocabularyHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypePropertySalesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypePropertydbHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_propertydb.building_type': z.string().exactOptional(),
    'search.db_propertydb.house_size': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_propertydb.lot_sqft': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypePythonNotebookHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeSlackTeamHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeStatusboardHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_statusboard.what': z.string().exactOptional(),
    'search.db_statusboard.status': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeSunrisesunsetHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTasksHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeTmdbmoviesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeTodoHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_todo.checked': z.stringbool().exactOptional(),
    'search.db_todo.title': z.string().exactOptional(),
    'search.db_todo.category': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTripEventHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTripFlightHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTripHotelHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTripReportHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTripTripHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeAwcMetarHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_awc_metar.site_id': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeBizStockseriesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeBlsSeriesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeTypeBlsSurveyHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeCensusAcsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_census_acs.fields': z.string().exactOptional(),
    'search.type_census_acs.for_type': z.string().exactOptional(),
    'search.type_census_acs.in_type1': z.string().exactOptional(),
    'search.type_census_acs.in_type2': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeDaymetHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeDbTableHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeDocumentCsvHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeDocumentDocHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeDocumentHtmlHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeDocumentPdfHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeDocumentPptHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeDocumentXlsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeDrilsdownCasestudyHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeEdgarFilingHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeTypeEiaCategoryHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeEiaSeriesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeEsriFeatureserverHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeEsriGeometryserverHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeEsriGpserverHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeEsriImageserverHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeEsriLayerHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_esri_layer.layer_type': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeEsriMapserverHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeEsriRestfolderHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeEsriRestserverHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeEsriRestserviceHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeExtremesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_extremes.region': z.string().exactOptional(),
    'search.type_extremes.variable': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeFredCategoryHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeFredSeriesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeGtfsAgencyHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeGtfsRouteHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_gtfs_route.route_id': z.string().exactOptional(),
    'search.type_gtfs_route.stop_names': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeGtfsRoutesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeGtfsStopHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_gtfs_stop.stop_id': z.string().exactOptional(),
    'search.type_gtfs_stop.stop_code': z.string().exactOptional(),
    'search.type_gtfs_stop.zone_id': z.string().exactOptional(),
    'search.type_gtfs_stop.location_type': z.string().exactOptional(),
    'search.type_gtfs_stop.wheelchair_boarding': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeGtfsStopsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeGtfsTripHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_gtfs_trip.trip_id': z.string().exactOptional(),
    'search.type_gtfs_trip.stop_ids': z.string().exactOptional(),
    'search.type_gtfs_trip.wheelchair_accessible': z.string().exactOptional(),
    'search.type_gtfs_trip.bikes_allowed': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeHazarddataHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_hazarddata.source': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeHydroColoradoHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_hydro_colorado.site_id': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeIdvBundleHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeImageHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeImageAirportHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeImageWebcamHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeMbHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeMbCollectionHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeMbPointBasicHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeMetametaDictionaryHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_metameta_dictionary.field_index': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeTypeMetametaFieldHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_metameta_field.field_index': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_metameta_field.field_id': z.string().exactOptional(),
    'search.type_metameta_field.datatype': z.string().exactOptional(),
    'search.type_metameta_field.enumeration_values': z.string().exactOptional(),
    'search.type_metameta_field.properties': z.string().exactOptional(),
    'search.type_metameta_field.database_column_size': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_metameta_field.missing': z.string().exactOptional(),
    'search.type_metameta_field.unit': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeNasaamesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeNcssHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeNitfHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointAmerifluxLevel2Handler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_point_ameriflux_level2.site_id': z.string().exactOptional(),
    'search.type_point_ameriflux_level2.contact': z.string().exactOptional(),
    'search.type_point_ameriflux_level2.ecosystem_type': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointAmrcFinalHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_point_amrc_final.site_id': z.string().exactOptional(),
    'search.type_point_amrc_final.site_name': z.string().exactOptional(),
    'search.type_point_amrc_final.argos_id': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointAmrcFreewaveHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_point_amrc_freewave.station_name': z.string().exactOptional(),
    'search.type_point_amrc_freewave.format': z.string().exactOptional(),
    'search.type_point_amrc_freewave.datalogger_model': z.string().exactOptional(),
    'search.type_point_amrc_freewave.datalogger_serial': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointCzoHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointGcnetHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointGeomagIaga2002Handler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeTypePointHydroWatermlHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_point_hydro_waterml.site_code': z.string().exactOptional(),
    'search.type_point_hydro_waterml.site_name': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointIcebridgeAtmIcessnHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointIcebridgeAtmQfitHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2Handler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3Handler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointIcebridgeParisHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointIdvHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointInlineHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointNcdcClimateHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointNetcdfHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointNoaaCarbonHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_point_noaa_carbon.site_id': z.string().exactOptional(),
    'search.type_point_noaa_carbon.parameter': z.string().exactOptional(),
    'search.type_point_noaa_carbon.project': z.string().exactOptional(),
    'search.type_point_noaa_carbon.lab_id_number': z.string().exactOptional(),
    'search.type_point_noaa_carbon.measurement_group': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointNoaaFlaskEventHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_point_noaa_flask_event.site_id': z.string().exactOptional(),
    'search.type_point_noaa_flask_event.parameter': z.string().exactOptional(),
    'search.type_point_noaa_flask_event.project': z.string().exactOptional(),
    'search.type_point_noaa_flask_event.lab_id_number': z.string().exactOptional(),
    'search.type_point_noaa_flask_event.measurement_group': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointNoaaFlaskMonthHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_point_noaa_flask_month.site_id': z.string().exactOptional(),
    'search.type_point_noaa_flask_month.parameter': z.string().exactOptional(),
    'search.type_point_noaa_flask_month.project': z.string().exactOptional(),
    'search.type_point_noaa_flask_month.lab_id_number': z.string().exactOptional(),
    'search.type_point_noaa_flask_month.measurement_group': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointNoaaMadisHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointNoaaTowerHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_point_noaa_tower.site_id': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointOceanCnvHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointOceanCsvSadoTTSHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointOceanCsvSadoMeteoHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointOceanCsvSadoPositionHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointOceanNetcdfGliderHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_point_ocean_netcdf_track.platform': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointOceanNetcdfTrackHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_point_ocean_netcdf_track.platform': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointOceanOoiDmgxHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointOpenaqHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_point_openaq.location': z.string().exactOptional(),
    'search.type_point_openaq.country': z.string().exactOptional(),
    'search.type_point_openaq.city': z.string().exactOptional(),
    'search.type_point_openaq.hours_offset': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointPboPositionTimeSeriesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_point_pbo_position_time_series.four_char_id': z.string().exactOptional(),
    'search.type_point_pbo_position_time_series.station_name': z.string().exactOptional(),
    'search.type_point_pbo_position_time_series.reference_frame': z.string().exactOptional(),
    'search.type_point_pbo_position_time_series.format_version': z.string().exactOptional(),
    'search.type_point_pbo_position_time_series.processing_center': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointSimpleRecordsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointSnotelHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeTypePointTextHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePointWsbbGgpHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_point_wsbb_ggp.station': z.string().exactOptional(),
    'search.type_point_wsbb_ggp.instrument': z.string().exactOptional(),
    'search.type_point_wsbb_ggp.author': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypePsdMonthlyClimateIndexHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.type_psd_monthly_climate_index.units': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeQuandlSeriesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeServiceGroupHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeServiceLinkHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeSocrataSeriesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeSoundingCodHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeSoundingFrdHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeSoundingGsdHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeSoundingWyomingHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeTmyHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeTweetHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeUsgsGaugeHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeVirtualHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeWmsCapabilitiesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeTypeWmsLayerHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeUfoSightingsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeUsPlacesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getRepositorySearchTypeVoteYesnoHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.db_vote_yesno.vote': z.string().exactOptional(),
  }),
})

export const getRepositorySearchTypeWeblogHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getRepositorySearchTypeWikipageHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'search.wikipage.wikitext': z.string().exactOptional(),
    'search.wikipage.category': z.string().exactOptional(),
  }),
})
