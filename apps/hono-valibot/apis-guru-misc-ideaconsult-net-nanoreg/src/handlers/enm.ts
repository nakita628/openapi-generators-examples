import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const enmHandler = new Hono()
  .get(
    '/enm/:db/investigation',
    sValidator(
      'param',
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        type: v.picklist([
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
        search: v.string(),
        inchikey: v.optional(v.string()),
        id: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/compound/:term/:representation',
    sValidator(
      'param',
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        term: v.picklist(['search', 'url', 'inchikey']),
        representation: v.picklist([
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
      v.partial(
        v.object({
          search: v.string(),
          b64search: v.string(),
          casesens: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          bundle_uri: v.string(),
          sameas: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/similarity',
    sValidator(
      'param',
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          b64search: v.string(),
          type: v.picklist(['smiles', 'mol', 'url']),
          threshold: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          dataset_uri: v.string(),
          filterBySubstance: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          bundle_uri: v.string(),
          sameas: v.string(),
          mol: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/smarts',
    sValidator(
      'param',
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          b64search: v.string(),
          type: v.picklist(['smiles', 'mol', 'url']),
          dataset_uri: v.string(),
          filterBySubstance: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          bundle_uri: v.string(),
          sameas: v.string(),
          mol: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/study',
    sValidator(
      'param',
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          top: v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
          category: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance',
    sValidator(
      'param',
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          type: v.picklist([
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
          ]),
          compound_uri: v.string(),
          bundle_uri: v.string(),
          addDummySubstance: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          studysummary: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid',
    sValidator(
      'param',
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'property_uris[]': v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/composition',
    sValidator(
      'param',
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          all: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/structures',
    sValidator(
      'param',
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/study',
    sValidator(
      'param',
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          top: v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
          category: v.string(),
          property_uri: v.string(),
          property: v.string(),
          investigation_uuid: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/studySummary',
    sValidator(
      'param',
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          top: v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
          category: v.string(),
          property_uri: v.string(),
          property: v.string(),
          result: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
