import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const enmHandler = new Hono()
  .get(
    '/enm/:db/investigation',
    sValidator(
      'param',
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      }),
    ),
    sValidator(
      'query',
      type({
        type: "'byinvestigation' | 'byassay' | 'bysubstance' | 'byprovider' | 'bycitation' | 'bystudytype' | 'bystructure_inchikey' | 'bystructure_smiles' | 'bystructure_name' | 'bysubstance_name' | 'bysubstance_type'",
        search: 'string',
        'inchikey?': 'string',
        'id?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/compound/:term/:representation',
    sValidator(
      'param',
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        term: "'search' | 'url' | 'inchikey'",
        representation:
          "'all' | 'smiles' | 'reach' | 'stdinchi' | 'stdinchikey' | 'names' | 'iupac_name' | 'synonym' | 'cas' | 'einecs'",
      }),
    ),
    sValidator(
      'query',
      type({
        'search?': 'string',
        'b64search?': 'string',
        'casesens?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bundle_uri?': 'string',
        'sameas?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/similarity',
    sValidator(
      'param',
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      }),
    ),
    sValidator(
      'query',
      type({
        'search?': 'string',
        'b64search?': 'string',
        'type?': "'smiles' | 'mol' | 'url'",
        'threshold?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'dataset_uri?': 'string',
        'filterBySubstance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bundle_uri?': 'string',
        'sameas?': 'string',
        'mol?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/smarts',
    sValidator(
      'param',
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      }),
    ),
    sValidator(
      'query',
      type({
        'search?': 'string',
        'b64search?': 'string',
        'type?': "'smiles' | 'mol' | 'url'",
        'dataset_uri?': 'string',
        'filterBySubstance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bundle_uri?': 'string',
        'sameas?': 'string',
        'mol?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/study',
    sValidator(
      'param',
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      }),
    ),
    sValidator(
      'query',
      type({
        'top?': "'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'",
        'category?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance',
    sValidator(
      'param',
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      }),
    ),
    sValidator(
      'query',
      type({
        'search?': 'string',
        'type?': type.enumerated(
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
        ),
        'compound_uri?': 'string',
        'bundle_uri?': 'string',
        'addDummySubstance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'studysummary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid',
    sValidator(
      'param',
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'property_uris[]?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/composition',
    sValidator(
      'param',
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/structures',
    sValidator(
      'param',
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/study',
    sValidator(
      'param',
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'top?': "'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'",
        'category?': 'string',
        'property_uri?': 'string',
        'property?': 'string',
        'investigation_uuid?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/studySummary',
    sValidator(
      'param',
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'top?': "'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'",
        'category?': 'string',
        'property_uri?': 'string',
        'property?': 'string',
        'result?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
