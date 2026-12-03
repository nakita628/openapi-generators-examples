import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const namesHandler = new Hono()
  .get(
    '/names/changes',
    tbValidator(
      'query',
      Type.Object({
        outputFormat: Type.Optional(
          Type.Union(
            [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
            { default: 'json' },
          ),
        ),
        fromDate: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        toDate: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        featureClass: Type.Optional(Type.String({ default: '*' })),
        featureCategory: Type.Optional(Type.String({ default: '*' })),
        featureType: Type.Optional(Type.String({ default: '*' })),
        sortBy: Type.Optional(
          Type.Union(
            [Type.Literal('name'), Type.Literal('featureType'), Type.Literal('decisionDate')],
            { default: 'name' },
          ),
        ),
        outputSRS: Type.Optional(
          Type.Union(
            [
              Type.Literal(4326),
              Type.Literal(4269),
              Type.Literal(3005),
              Type.Literal(3857),
              Type.Literal(26907),
              Type.Literal(26908),
              Type.Literal(26909),
              Type.Literal(26910),
              Type.Literal(26911),
            ],
            { default: 4326 },
          ),
        ),
        embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        outputStyle: Type.Optional(
          Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
        ),
        itemsPerPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/decisions/recent',
    tbValidator(
      'query',
      Type.Object({
        outputFormat: Type.Optional(
          Type.Union(
            [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
            { default: 'json' },
          ),
        ),
        days: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        featureClass: Type.Optional(Type.String({ default: '*' })),
        featureCategory: Type.Optional(Type.String({ default: '*' })),
        featureType: Type.Optional(Type.String({ default: '*' })),
        sortBy: Type.Optional(
          Type.Union(
            [Type.Literal('name'), Type.Literal('featureType'), Type.Literal('decisionDate')],
            { default: 'name' },
          ),
        ),
        outputSRS: Type.Optional(
          Type.Union(
            [
              Type.Literal(4326),
              Type.Literal(4269),
              Type.Literal(3005),
              Type.Literal(3857),
              Type.Literal(26907),
              Type.Literal(26908),
              Type.Literal(26909),
              Type.Literal(26910),
              Type.Literal(26911),
            ],
            { default: 4326 },
          ),
        ),
        embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        outputStyle: Type.Optional(
          Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
        ),
        itemsPerPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/decisions/year',
    tbValidator(
      'query',
      Type.Object({
        outputFormat: Type.Optional(
          Type.Union(
            [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
            { default: 'json' },
          ),
        ),
        year: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        featureClass: Type.Optional(Type.String({ default: '*' })),
        featureCategory: Type.Optional(Type.String({ default: '*' })),
        featureType: Type.Optional(Type.String({ default: '*' })),
        sortBy: Type.Optional(
          Type.Union(
            [Type.Literal('name'), Type.Literal('featureType'), Type.Literal('decisionDate')],
            { default: 'name' },
          ),
        ),
        outputSRS: Type.Optional(
          Type.Union(
            [
              Type.Literal(4326),
              Type.Literal(4269),
              Type.Literal(3005),
              Type.Literal(3857),
              Type.Literal(26907),
              Type.Literal(26908),
              Type.Literal(26909),
              Type.Literal(26910),
              Type.Literal(26911),
            ],
            { default: 4326 },
          ),
        ),
        embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        outputStyle: Type.Optional(
          Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
        ),
        itemsPerPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/inside',
    tbValidator(
      'query',
      Type.Object({
        outputFormat: Type.Optional(
          Type.Union(
            [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
            { default: 'json' },
          ),
        ),
        bbox: Type.String(),
        featureClass: Type.Optional(Type.String({ default: '*' })),
        featureCategory: Type.Optional(Type.String({ default: '*' })),
        featureType: Type.Optional(Type.String({ default: '*' })),
        sortBy: Type.Optional(
          Type.Union(
            [Type.Literal('name'), Type.Literal('featureType'), Type.Literal('decisionDate')],
            { default: 'name' },
          ),
        ),
        outputSRS: Type.Optional(
          Type.Union(
            [
              Type.Literal(4326),
              Type.Literal(4269),
              Type.Literal(3005),
              Type.Literal(3857),
              Type.Literal(26907),
              Type.Literal(26908),
              Type.Literal(26909),
              Type.Literal(26910),
              Type.Literal(26911),
            ],
            { default: 4326 },
          ),
        ),
        embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        outputStyle: Type.Optional(
          Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
        ),
        itemsPerPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/near',
    tbValidator(
      'query',
      Type.Object({
        outputFormat: Type.Optional(
          Type.Union(
            [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
            { default: 'json' },
          ),
        ),
        featurePoint: Type.String(),
        distance: Type.String(),
        featureClass: Type.Optional(Type.String({ default: '*' })),
        featureCategory: Type.Optional(Type.String({ default: '*' })),
        featureType: Type.Optional(Type.String({ default: '*' })),
        sortBy: Type.Optional(
          Type.Union(
            [Type.Literal('name'), Type.Literal('featureType'), Type.Literal('decisionDate')],
            { default: 'name' },
          ),
        ),
        outputSRS: Type.Optional(
          Type.Union(
            [
              Type.Literal(4326),
              Type.Literal(4269),
              Type.Literal(3005),
              Type.Literal(3857),
              Type.Literal(26907),
              Type.Literal(26908),
              Type.Literal(26909),
              Type.Literal(26910),
              Type.Literal(26911),
            ],
            { default: 4326 },
          ),
        ),
        embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        outputStyle: Type.Optional(
          Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
        ),
        itemsPerPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/notOfficial/search',
    tbValidator(
      'query',
      Type.Object({
        outputFormat: Type.Optional(
          Type.Union(
            [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
            { default: 'json' },
          ),
        ),
        name: Type.String(),
        exactSpelling: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 }),
        ),
        featureClass: Type.Optional(Type.String({ default: '*' })),
        featureCategory: Type.Optional(Type.String({ default: '*' })),
        featureType: Type.Optional(Type.String({ default: '*' })),
        sortBy: Type.Optional(
          Type.Union(
            [
              Type.Literal('relevance'),
              Type.Literal('name'),
              Type.Literal('featureType'),
              Type.Literal('decisionDate'),
            ],
            { default: 'relevance' },
          ),
        ),
        outputSRS: Type.Optional(
          Type.Union(
            [
              Type.Literal(4326),
              Type.Literal(4269),
              Type.Literal(3005),
              Type.Literal(3857),
              Type.Literal(26907),
              Type.Literal(26908),
              Type.Literal(26909),
              Type.Literal(26910),
              Type.Literal(26911),
            ],
            { default: 4326 },
          ),
        ),
        embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        outputStyle: Type.Optional(
          Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
        ),
        itemsPerPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/official/search',
    tbValidator(
      'query',
      Type.Object({
        outputFormat: Type.Optional(
          Type.Union(
            [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
            { default: 'json' },
          ),
        ),
        name: Type.String(),
        exactSpelling: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 }),
        ),
        featureClass: Type.Optional(Type.String({ default: '*' })),
        featureCategory: Type.Optional(Type.String({ default: '*' })),
        featureType: Type.Optional(Type.String({ default: '*' })),
        sortBy: Type.Optional(
          Type.Union(
            [
              Type.Literal('relevance'),
              Type.Literal('name'),
              Type.Literal('featureType'),
              Type.Literal('decisionDate'),
            ],
            { default: 'relevance' },
          ),
        ),
        outputSRS: Type.Optional(
          Type.Union(
            [
              Type.Literal(4326),
              Type.Literal(4269),
              Type.Literal(3005),
              Type.Literal(3857),
              Type.Literal(26907),
              Type.Literal(26908),
              Type.Literal(26909),
              Type.Literal(26910),
              Type.Literal(26911),
            ],
            { default: 4326 },
          ),
        ),
        embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        outputStyle: Type.Optional(
          Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
        ),
        itemsPerPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/search',
    tbValidator(
      'query',
      Type.Object({
        outputFormat: Type.Optional(
          Type.Union(
            [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
            { default: 'json' },
          ),
        ),
        name: Type.String(),
        exactSpelling: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 }),
        ),
        featureClass: Type.Optional(Type.String({ default: '*' })),
        featureCategory: Type.Optional(Type.String({ default: '*' })),
        featureType: Type.Optional(Type.String({ default: '*' })),
        sortBy: Type.Optional(
          Type.Union(
            [
              Type.Literal('relevance'),
              Type.Literal('name'),
              Type.Literal('featureType'),
              Type.Literal('decisionDate'),
            ],
            { default: 'relevance' },
          ),
        ),
        outputSRS: Type.Optional(
          Type.Union(
            [
              Type.Literal(4326),
              Type.Literal(4269),
              Type.Literal(3005),
              Type.Literal(3857),
              Type.Literal(26907),
              Type.Literal(26908),
              Type.Literal(26909),
              Type.Literal(26910),
              Type.Literal(26911),
            ],
            { default: 4326 },
          ),
        ),
        embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        outputStyle: Type.Optional(
          Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
        ),
        itemsPerPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/:nameId.:outputFormat',
    tbValidator(
      'param',
      Type.Object({
        nameId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        outputFormat: Type.Optional(
          Type.Union(
            [
              Type.Literal('json'),
              Type.Literal('xml'),
              Type.Literal('kml'),
              Type.Literal('csv'),
              Type.Literal('html'),
            ],
            { default: 'json' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
