import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const enmHandler = new Hono()
  .get(
    '/enm/:db/investigation',
    tbValidator(
      'param',
      Type.Object({
        db: Type.Optional(
          Type.Union(
            [
              Type.Literal('calibrate'),
              Type.Literal('enanomapper'),
              Type.Literal('enpra'),
              Type.Literal('marina'),
              Type.Literal('nanogenotox'),
              Type.Literal('nanoinformatix'),
              Type.Literal('nanoreg1'),
              Type.Literal('nanoreg2'),
              Type.Literal('nanotest'),
            ],
            { default: 'nanoreg1' },
          ),
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([
          Type.Literal('byinvestigation'),
          Type.Literal('byassay'),
          Type.Literal('bysubstance'),
          Type.Literal('byprovider'),
          Type.Literal('bycitation'),
          Type.Literal('bystudytype'),
          Type.Literal('bystructure_inchikey'),
          Type.Literal('bystructure_smiles'),
          Type.Literal('bystructure_name'),
          Type.Literal('bysubstance_name'),
          Type.Literal('bysubstance_type'),
        ]),
        search: Type.String(),
        inchikey: Type.Optional(Type.String()),
        id: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/compound/:term/:representation',
    tbValidator(
      'param',
      Type.Object({
        db: Type.Optional(
          Type.Union(
            [
              Type.Literal('calibrate'),
              Type.Literal('enanomapper'),
              Type.Literal('enpra'),
              Type.Literal('marina'),
              Type.Literal('nanogenotox'),
              Type.Literal('nanoinformatix'),
              Type.Literal('nanoreg1'),
              Type.Literal('nanoreg2'),
              Type.Literal('nanotest'),
            ],
            { default: 'nanoreg1' },
          ),
        ),
        term: Type.Union([Type.Literal('search'), Type.Literal('url'), Type.Literal('inchikey')]),
        representation: Type.Union([
          Type.Literal('all'),
          Type.Literal('smiles'),
          Type.Literal('reach'),
          Type.Literal('stdinchi'),
          Type.Literal('stdinchikey'),
          Type.Literal('names'),
          Type.Literal('iupac_name'),
          Type.Literal('synonym'),
          Type.Literal('cas'),
          Type.Literal('einecs'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        b64search: Type.Optional(Type.String()),
        casesens: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        bundle_uri: Type.Optional(Type.String()),
        sameas: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/similarity',
    tbValidator(
      'param',
      Type.Object({
        db: Type.Optional(
          Type.Union(
            [
              Type.Literal('calibrate'),
              Type.Literal('enanomapper'),
              Type.Literal('enpra'),
              Type.Literal('marina'),
              Type.Literal('nanogenotox'),
              Type.Literal('nanoinformatix'),
              Type.Literal('nanoreg1'),
              Type.Literal('nanoreg2'),
              Type.Literal('nanotest'),
            ],
            { default: 'nanoreg1' },
          ),
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        b64search: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([Type.Literal('smiles'), Type.Literal('mol'), Type.Literal('url')]),
        ),
        threshold: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataset_uri: Type.Optional(Type.String()),
        filterBySubstance: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        bundle_uri: Type.Optional(Type.String()),
        sameas: Type.Optional(Type.String()),
        mol: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/smarts',
    tbValidator(
      'param',
      Type.Object({
        db: Type.Optional(
          Type.Union(
            [
              Type.Literal('calibrate'),
              Type.Literal('enanomapper'),
              Type.Literal('enpra'),
              Type.Literal('marina'),
              Type.Literal('nanogenotox'),
              Type.Literal('nanoinformatix'),
              Type.Literal('nanoreg1'),
              Type.Literal('nanoreg2'),
              Type.Literal('nanotest'),
            ],
            { default: 'nanoreg1' },
          ),
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        b64search: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([Type.Literal('smiles'), Type.Literal('mol'), Type.Literal('url')]),
        ),
        dataset_uri: Type.Optional(Type.String()),
        filterBySubstance: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        bundle_uri: Type.Optional(Type.String()),
        sameas: Type.Optional(Type.String()),
        mol: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/study',
    tbValidator(
      'param',
      Type.Object({
        db: Type.Optional(
          Type.Union(
            [
              Type.Literal('calibrate'),
              Type.Literal('enanomapper'),
              Type.Literal('enpra'),
              Type.Literal('marina'),
              Type.Literal('nanogenotox'),
              Type.Literal('nanoinformatix'),
              Type.Literal('nanoreg1'),
              Type.Literal('nanoreg2'),
              Type.Literal('nanotest'),
            ],
            { default: 'nanoreg1' },
          ),
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        top: Type.Optional(
          Type.Union([
            Type.Literal('P-CHEM'),
            Type.Literal('ECOTOX'),
            Type.Literal('ENV FATE'),
            Type.Literal('TOX'),
            Type.Literal('EXPOSURE'),
          ]),
        ),
        category: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance',
    tbValidator(
      'param',
      Type.Object({
        db: Type.Optional(
          Type.Union(
            [
              Type.Literal('calibrate'),
              Type.Literal('enanomapper'),
              Type.Literal('enpra'),
              Type.Literal('marina'),
              Type.Literal('nanogenotox'),
              Type.Literal('nanoinformatix'),
              Type.Literal('nanoreg1'),
              Type.Literal('nanoreg2'),
              Type.Literal('nanotest'),
            ],
            { default: 'nanoreg1' },
          ),
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('substancetype'),
            Type.Literal('name'),
            Type.Literal('like'),
            Type.Literal('regexp'),
            Type.Literal('uuif'),
            Type.Literal('CompTox'),
            Type.Literal('DOI'),
            Type.Literal('reliability'),
            Type.Literal('purposeFlag'),
            Type.Literal('studyResultType'),
            Type.Literal('isRobustStudy'),
            Type.Literal('citation'),
            Type.Literal('citationowner'),
            Type.Literal('topcategory'),
            Type.Literal('endpointcategory'),
            Type.Literal('params'),
            Type.Literal('owner_name'),
            Type.Literal('owner_uuid'),
            Type.Literal('related'),
            Type.Literal('reference'),
            Type.Literal('facet'),
          ]),
        ),
        compound_uri: Type.Optional(Type.String()),
        bundle_uri: Type.Optional(Type.String()),
        addDummySubstance: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        studysummary: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid',
    tbValidator(
      'param',
      Type.Object({
        db: Type.Optional(
          Type.Union(
            [
              Type.Literal('calibrate'),
              Type.Literal('enanomapper'),
              Type.Literal('enpra'),
              Type.Literal('marina'),
              Type.Literal('nanogenotox'),
              Type.Literal('nanoinformatix'),
              Type.Literal('nanoreg1'),
              Type.Literal('nanoreg2'),
              Type.Literal('nanotest'),
            ],
            { default: 'nanoreg1' },
          ),
        ),
        uuid: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'property_uris[]': Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/composition',
    tbValidator(
      'param',
      Type.Object({
        db: Type.Optional(
          Type.Union(
            [
              Type.Literal('calibrate'),
              Type.Literal('enanomapper'),
              Type.Literal('enpra'),
              Type.Literal('marina'),
              Type.Literal('nanogenotox'),
              Type.Literal('nanoinformatix'),
              Type.Literal('nanoreg1'),
              Type.Literal('nanoreg2'),
              Type.Literal('nanotest'),
            ],
            { default: 'nanoreg1' },
          ),
        ),
        uuid: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        all: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/structures',
    tbValidator(
      'param',
      Type.Object({
        db: Type.Optional(
          Type.Union(
            [
              Type.Literal('calibrate'),
              Type.Literal('enanomapper'),
              Type.Literal('enpra'),
              Type.Literal('marina'),
              Type.Literal('nanogenotox'),
              Type.Literal('nanoinformatix'),
              Type.Literal('nanoreg1'),
              Type.Literal('nanoreg2'),
              Type.Literal('nanotest'),
            ],
            { default: 'nanoreg1' },
          ),
        ),
        uuid: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/study',
    tbValidator(
      'param',
      Type.Object({
        db: Type.Optional(
          Type.Union(
            [
              Type.Literal('calibrate'),
              Type.Literal('enanomapper'),
              Type.Literal('enpra'),
              Type.Literal('marina'),
              Type.Literal('nanogenotox'),
              Type.Literal('nanoinformatix'),
              Type.Literal('nanoreg1'),
              Type.Literal('nanoreg2'),
              Type.Literal('nanotest'),
            ],
            { default: 'nanoreg1' },
          ),
        ),
        uuid: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        top: Type.Optional(
          Type.Union([
            Type.Literal('P-CHEM'),
            Type.Literal('ECOTOX'),
            Type.Literal('ENV FATE'),
            Type.Literal('TOX'),
            Type.Literal('EXPOSURE'),
          ]),
        ),
        category: Type.Optional(Type.String()),
        property_uri: Type.Optional(Type.String()),
        property: Type.Optional(Type.String()),
        investigation_uuid: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/studySummary',
    tbValidator(
      'param',
      Type.Object({
        db: Type.Optional(
          Type.Union(
            [
              Type.Literal('calibrate'),
              Type.Literal('enanomapper'),
              Type.Literal('enpra'),
              Type.Literal('marina'),
              Type.Literal('nanogenotox'),
              Type.Literal('nanoinformatix'),
              Type.Literal('nanoreg1'),
              Type.Literal('nanoreg2'),
              Type.Literal('nanotest'),
            ],
            { default: 'nanoreg1' },
          ),
        ),
        uuid: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        top: Type.Optional(
          Type.Union([
            Type.Literal('P-CHEM'),
            Type.Literal('ECOTOX'),
            Type.Literal('ENV FATE'),
            Type.Literal('TOX'),
            Type.Literal('EXPOSURE'),
          ]),
        ),
        category: Type.Optional(Type.String()),
        property_uri: Type.Optional(Type.String()),
        property: Type.Optional(Type.String()),
        result: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
