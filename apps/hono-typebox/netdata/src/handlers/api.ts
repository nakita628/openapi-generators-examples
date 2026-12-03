import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BearerProtectionValueSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/nodes',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        scope_contexts: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        contexts: Type.Optional(Type.String({ default: '*' })),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('config'),
              Type.Literal('instances'),
              Type.Literal('values'),
              Type.Literal('summary'),
              Type.Literal('mcp'),
              Type.Literal('dimensions'),
              Type.Literal('labels'),
              Type.Literal('priorities'),
              Type.Literal('titles'),
              Type.Literal('rfc3339'),
            ]),
            { default: [] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/nodes',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        scope_contexts: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        contexts: Type.Optional(Type.String({ default: '*' })),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('config'),
              Type.Literal('instances'),
              Type.Literal('values'),
              Type.Literal('summary'),
              Type.Literal('mcp'),
              Type.Literal('dimensions'),
              Type.Literal('labels'),
              Type.Literal('priorities'),
              Type.Literal('titles'),
              Type.Literal('rfc3339'),
            ]),
            { default: [] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/contexts',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        scope_contexts: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        contexts: Type.Optional(Type.String({ default: '*' })),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('config'),
              Type.Literal('instances'),
              Type.Literal('values'),
              Type.Literal('summary'),
              Type.Literal('mcp'),
              Type.Literal('dimensions'),
              Type.Literal('labels'),
              Type.Literal('priorities'),
              Type.Literal('titles'),
              Type.Literal('rfc3339'),
            ]),
            { default: [] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/contexts',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        scope_contexts: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        contexts: Type.Optional(Type.String({ default: '*' })),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('config'),
              Type.Literal('instances'),
              Type.Literal('values'),
              Type.Literal('summary'),
              Type.Literal('mcp'),
              Type.Literal('dimensions'),
              Type.Literal('labels'),
              Type.Literal('priorities'),
              Type.Literal('titles'),
              Type.Literal('rfc3339'),
            ]),
            { default: [] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/q',
    tbValidator(
      'query',
      Type.Object({
        q: Type.String(),
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        scope_contexts: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        contexts: Type.Optional(Type.String({ default: '*' })),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('config'),
              Type.Literal('instances'),
              Type.Literal('values'),
              Type.Literal('summary'),
              Type.Literal('mcp'),
              Type.Literal('dimensions'),
              Type.Literal('labels'),
              Type.Literal('priorities'),
              Type.Literal('titles'),
              Type.Literal('rfc3339'),
            ]),
            { default: [] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/q',
    tbValidator(
      'query',
      Type.Object({
        q: Type.String(),
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        scope_contexts: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        contexts: Type.Optional(Type.String({ default: '*' })),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('config'),
              Type.Literal('instances'),
              Type.Literal('values'),
              Type.Literal('summary'),
              Type.Literal('mcp'),
              Type.Literal('dimensions'),
              Type.Literal('labels'),
              Type.Literal('priorities'),
              Type.Literal('titles'),
              Type.Literal('rfc3339'),
            ]),
            { default: [] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/charts', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/chart',
    tbValidator('query', Type.Object({ chart: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contexts',
    tbValidator(
      'query',
      Type.Object({
        dimensions: Type.Optional(Type.String()),
        chart_label_key: Type.Optional(Type.String()),
        chart_labels_filter: Type.Optional(Type.String()),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('full'),
              Type.Literal('all'),
              Type.Literal('charts'),
              Type.Literal('dimensions'),
              Type.Literal('labels'),
              Type.Literal('uuids'),
              Type.Literal('queue'),
              Type.Literal('flags'),
              Type.Literal('deleted'),
              Type.Literal('deepscan'),
              Type.Literal('rfc3339'),
            ]),
          ),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
    '/api/v1/context',
    tbValidator(
      'query',
      Type.Object({
        context: Type.Optional(Type.String()),
        dimensions: Type.Optional(Type.String()),
        chart_label_key: Type.Optional(Type.String()),
        chart_labels_filter: Type.Optional(Type.String()),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('full'),
              Type.Literal('all'),
              Type.Literal('charts'),
              Type.Literal('dimensions'),
              Type.Literal('labels'),
              Type.Literal('uuids'),
              Type.Literal('queue'),
              Type.Literal('flags'),
              Type.Literal('deleted'),
              Type.Literal('deepscan'),
              Type.Literal('rfc3339'),
            ]),
          ),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
    '/api/v3/context',
    tbValidator(
      'query',
      Type.Object({
        context: Type.String(),
        dimensions: Type.Optional(Type.String()),
        chart_label_key: Type.Optional(Type.String()),
        chart_labels_filter: Type.Optional(Type.String()),
        options: Type.Optional(Type.String()),
        after: Type.Optional(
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
        before: Type.Optional(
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
    '/api/v1/config',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Optional(
          Type.Union(
            [
              Type.Literal('tree'),
              Type.Literal('schema'),
              Type.Literal('get'),
              Type.Literal('enable'),
              Type.Literal('disable'),
              Type.Literal('restart'),
            ],
            { default: 'tree' },
          ),
        ),
        id: Type.Optional(Type.String()),
        path: Type.Optional(Type.String({ default: '/' })),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '120',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/config',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Optional(
          Type.Union([Type.Literal('add'), Type.Literal('test'), Type.Literal('update')]),
        ),
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '120',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
    '/api/v2/data',
    tbValidator(
      'query',
      Type.Object({
        group_by: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('dimension'),
              Type.Literal('instance'),
              Type.Literal('percentage-of-instance'),
              Type.Literal('label'),
              Type.Literal('node'),
              Type.Literal('context'),
              Type.Literal('units'),
              Type.Literal('selected'),
            ]),
            { default: ['dimension'] },
          ),
        ),
        group_by_label: Type.Optional(Type.String({ default: '' })),
        aggregation: Type.Optional(
          Type.Union(
            [
              Type.Literal('min'),
              Type.Literal('max'),
              Type.Literal('avg'),
              Type.Literal('average'),
              Type.Literal('sum'),
              Type.Literal('percentage'),
              Type.Literal('extremes'),
            ],
            { default: 'average' },
          ),
        ),
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        scope_contexts: Type.Optional(Type.String({ default: '*' })),
        scope_instances: Type.Optional(Type.String({ default: '*' })),
        scope_labels: Type.Optional(Type.String({ default: '*' })),
        scope_dimensions: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        contexts: Type.Optional(Type.String({ default: '*' })),
        instances: Type.Optional(Type.String({ default: '*' })),
        labels: Type.Optional(Type.String({ default: '*' })),
        alerts: Type.Optional(Type.String({ default: '*' })),
        dimensions: Type.Optional(Type.String({ default: '*' })),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        points: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tier: Type.Optional(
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
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        time_group: Type.Optional(
          Type.Union(
            [
              Type.Literal('min'),
              Type.Literal('max'),
              Type.Literal('avg'),
              Type.Literal('average'),
              Type.Literal('median'),
              Type.Literal('stddev'),
              Type.Literal('sum'),
              Type.Literal('incremental-sum'),
              Type.Literal('ses'),
              Type.Literal('des'),
              Type.Literal('cv'),
              Type.Literal('percentage-of-samples'),
              Type.Literal('countif'),
              Type.Literal('percentage-of-time'),
              Type.Literal('number-of-flaps'),
              Type.Literal('number-of-times'),
              Type.Literal('percentile'),
              Type.Literal('percentile25'),
              Type.Literal('percentile50'),
              Type.Literal('percentile75'),
              Type.Literal('percentile80'),
              Type.Literal('percentile90'),
              Type.Literal('percentile95'),
              Type.Literal('percentile97'),
              Type.Literal('percentile98'),
              Type.Literal('percentile99'),
              Type.Literal('trimmed-mean'),
              Type.Literal('trimmed-mean1'),
              Type.Literal('trimmed-mean2'),
              Type.Literal('trimmed-mean3'),
              Type.Literal('trimmed-mean5'),
              Type.Literal('trimmed-mean10'),
              Type.Literal('trimmed-mean15'),
              Type.Literal('trimmed-mean20'),
              Type.Literal('trimmed-mean25'),
              Type.Literal('trimmed-median'),
              Type.Literal('trimmed-median1'),
              Type.Literal('trimmed-median2'),
              Type.Literal('trimmed-median3'),
              Type.Literal('trimmed-median5'),
              Type.Literal('trimmed-median10'),
              Type.Literal('trimmed-median15'),
              Type.Literal('trimmed-median20'),
              Type.Literal('trimmed-median25'),
              Type.Literal('ema'),
              Type.Literal('extremes'),
              Type.Literal('latest'),
            ],
            { default: 'average' },
          ),
        ),
        time_group_options: Type.Optional(Type.String()),
        time_resampling: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        format: Type.Optional(
          Type.Union(
            [
              Type.Literal('json'),
              Type.Literal('json2'),
              Type.Literal('jsonp'),
              Type.Literal('csv'),
              Type.Literal('tsv'),
              Type.Literal('tsv-excel'),
              Type.Literal('ssv'),
              Type.Literal('ssvcomma'),
              Type.Literal('datatable'),
              Type.Literal('datasource'),
              Type.Literal('html'),
              Type.Literal('markdown'),
              Type.Literal('array'),
              Type.Literal('csvjsonarray'),
            ],
            { default: 'json2' },
          ),
        ),
        cardinality_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        callback: Type.Optional(Type.String()),
        filename: Type.Optional(Type.String()),
        tqx: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/data',
    tbValidator(
      'query',
      Type.Object({
        group_by: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('dimension'),
              Type.Literal('instance'),
              Type.Literal('percentage-of-instance'),
              Type.Literal('label'),
              Type.Literal('node'),
              Type.Literal('context'),
              Type.Literal('units'),
              Type.Literal('selected'),
            ]),
            { default: ['dimension'] },
          ),
        ),
        group_by_label: Type.Optional(Type.String({ default: '' })),
        aggregation: Type.Optional(
          Type.Union(
            [
              Type.Literal('min'),
              Type.Literal('max'),
              Type.Literal('avg'),
              Type.Literal('average'),
              Type.Literal('sum'),
              Type.Literal('percentage'),
              Type.Literal('extremes'),
            ],
            { default: 'average' },
          ),
        ),
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        scope_contexts: Type.Optional(Type.String({ default: '*' })),
        scope_instances: Type.Optional(Type.String({ default: '*' })),
        scope_labels: Type.Optional(Type.String({ default: '*' })),
        scope_dimensions: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        contexts: Type.Optional(Type.String({ default: '*' })),
        instances: Type.Optional(Type.String({ default: '*' })),
        labels: Type.Optional(Type.String({ default: '*' })),
        alerts: Type.Optional(Type.String({ default: '*' })),
        dimensions: Type.Optional(Type.String({ default: '*' })),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        points: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tier: Type.Optional(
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
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        time_group: Type.Optional(
          Type.Union(
            [
              Type.Literal('min'),
              Type.Literal('max'),
              Type.Literal('avg'),
              Type.Literal('average'),
              Type.Literal('median'),
              Type.Literal('stddev'),
              Type.Literal('sum'),
              Type.Literal('incremental-sum'),
              Type.Literal('ses'),
              Type.Literal('des'),
              Type.Literal('cv'),
              Type.Literal('percentage-of-samples'),
              Type.Literal('countif'),
              Type.Literal('percentage-of-time'),
              Type.Literal('number-of-flaps'),
              Type.Literal('number-of-times'),
              Type.Literal('percentile'),
              Type.Literal('percentile25'),
              Type.Literal('percentile50'),
              Type.Literal('percentile75'),
              Type.Literal('percentile80'),
              Type.Literal('percentile90'),
              Type.Literal('percentile95'),
              Type.Literal('percentile97'),
              Type.Literal('percentile98'),
              Type.Literal('percentile99'),
              Type.Literal('trimmed-mean'),
              Type.Literal('trimmed-mean1'),
              Type.Literal('trimmed-mean2'),
              Type.Literal('trimmed-mean3'),
              Type.Literal('trimmed-mean5'),
              Type.Literal('trimmed-mean10'),
              Type.Literal('trimmed-mean15'),
              Type.Literal('trimmed-mean20'),
              Type.Literal('trimmed-mean25'),
              Type.Literal('trimmed-median'),
              Type.Literal('trimmed-median1'),
              Type.Literal('trimmed-median2'),
              Type.Literal('trimmed-median3'),
              Type.Literal('trimmed-median5'),
              Type.Literal('trimmed-median10'),
              Type.Literal('trimmed-median15'),
              Type.Literal('trimmed-median20'),
              Type.Literal('trimmed-median25'),
              Type.Literal('ema'),
              Type.Literal('extremes'),
              Type.Literal('latest'),
            ],
            { default: 'average' },
          ),
        ),
        time_group_options: Type.Optional(Type.String()),
        time_resampling: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        format: Type.Optional(
          Type.Union(
            [
              Type.Literal('json'),
              Type.Literal('json2'),
              Type.Literal('jsonp'),
              Type.Literal('csv'),
              Type.Literal('tsv'),
              Type.Literal('tsv-excel'),
              Type.Literal('ssv'),
              Type.Literal('ssvcomma'),
              Type.Literal('datatable'),
              Type.Literal('datasource'),
              Type.Literal('html'),
              Type.Literal('markdown'),
              Type.Literal('array'),
              Type.Literal('csvjsonarray'),
            ],
            { default: 'json2' },
          ),
        ),
        cardinality_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        callback: Type.Optional(Type.String()),
        filename: Type.Optional(Type.String()),
        tqx: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/data',
    tbValidator(
      'query',
      Type.Object({
        chart: Type.Optional(Type.String()),
        context: Type.Optional(Type.String()),
        dimension: Type.Optional(Type.Array(Type.String())),
        chart_label_key: Type.Optional(Type.String()),
        chart_labels_filter: Type.Optional(Type.String()),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        points: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tier: Type.Optional(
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
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        format: Type.Optional(
          Type.Union(
            [
              Type.Literal('json'),
              Type.Literal('jsonp'),
              Type.Literal('csv'),
              Type.Literal('tsv'),
              Type.Literal('tsv-excel'),
              Type.Literal('ssv'),
              Type.Literal('ssvcomma'),
              Type.Literal('datatable'),
              Type.Literal('datasource'),
              Type.Literal('html'),
              Type.Literal('markdown'),
              Type.Literal('array'),
              Type.Literal('csvjsonarray'),
            ],
            { default: 'json' },
          ),
        ),
        group: Type.Optional(
          Type.Union(
            [
              Type.Literal('min'),
              Type.Literal('max'),
              Type.Literal('avg'),
              Type.Literal('average'),
              Type.Literal('median'),
              Type.Literal('stddev'),
              Type.Literal('sum'),
              Type.Literal('incremental-sum'),
              Type.Literal('ses'),
              Type.Literal('des'),
              Type.Literal('cv'),
              Type.Literal('percentage-of-samples'),
              Type.Literal('countif'),
              Type.Literal('percentage-of-time'),
              Type.Literal('number-of-flaps'),
              Type.Literal('number-of-times'),
              Type.Literal('percentile'),
              Type.Literal('percentile25'),
              Type.Literal('percentile50'),
              Type.Literal('percentile75'),
              Type.Literal('percentile80'),
              Type.Literal('percentile90'),
              Type.Literal('percentile95'),
              Type.Literal('percentile97'),
              Type.Literal('percentile98'),
              Type.Literal('percentile99'),
              Type.Literal('trimmed-mean'),
              Type.Literal('trimmed-mean1'),
              Type.Literal('trimmed-mean2'),
              Type.Literal('trimmed-mean3'),
              Type.Literal('trimmed-mean5'),
              Type.Literal('trimmed-mean10'),
              Type.Literal('trimmed-mean15'),
              Type.Literal('trimmed-mean20'),
              Type.Literal('trimmed-mean25'),
              Type.Literal('trimmed-median'),
              Type.Literal('trimmed-median1'),
              Type.Literal('trimmed-median2'),
              Type.Literal('trimmed-median3'),
              Type.Literal('trimmed-median5'),
              Type.Literal('trimmed-median10'),
              Type.Literal('trimmed-median15'),
              Type.Literal('trimmed-median20'),
              Type.Literal('trimmed-median25'),
              Type.Literal('ema'),
              Type.Literal('extremes'),
              Type.Literal('latest'),
            ],
            { default: 'average' },
          ),
        ),
        group_options: Type.Optional(Type.String()),
        gtime: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        callback: Type.Optional(Type.String()),
        filename: Type.Optional(Type.String()),
        tqx: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/allmetrics',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union(
            [
              Type.Literal('shell'),
              Type.Literal('prometheus'),
              Type.Literal('prometheus_all_hosts'),
              Type.Literal('json'),
            ],
            { default: 'shell' },
          ),
        ),
        filter: Type.Optional(Type.String()),
        variables: Type.Optional(
          Type.Union(
            [
              Type.Literal('yes'),
              Type.Literal('no'),
              Type.Literal('1'),
              Type.Literal('0'),
              Type.Literal('true'),
              Type.Literal('false'),
            ],
            { default: 'no' },
          ),
        ),
        timestamps: Type.Optional(
          Type.Union(
            [
              Type.Literal('yes'),
              Type.Literal('no'),
              Type.Literal('1'),
              Type.Literal('0'),
              Type.Literal('true'),
              Type.Literal('false'),
            ],
            { default: 'yes' },
          ),
        ),
        names: Type.Optional(
          Type.Union(
            [
              Type.Literal('yes'),
              Type.Literal('no'),
              Type.Literal('1'),
              Type.Literal('0'),
              Type.Literal('true'),
              Type.Literal('false'),
            ],
            { default: 'yes' },
          ),
        ),
        oldunits: Type.Optional(
          Type.Union(
            [
              Type.Literal('yes'),
              Type.Literal('no'),
              Type.Literal('1'),
              Type.Literal('0'),
              Type.Literal('true'),
              Type.Literal('false'),
            ],
            { default: 'yes' },
          ),
        ),
        hideunits: Type.Optional(
          Type.Union(
            [
              Type.Literal('yes'),
              Type.Literal('no'),
              Type.Literal('1'),
              Type.Literal('0'),
              Type.Literal('true'),
              Type.Literal('false'),
            ],
            { default: 'yes' },
          ),
        ),
        server: Type.Optional(Type.String()),
        prefix: Type.Optional(Type.String()),
        data: Type.Optional(
          Type.Union([Type.Literal('as-collected'), Type.Literal('average'), Type.Literal('sum')], {
            default: 'average',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/badge.svg',
    tbValidator(
      'query',
      Type.Object({
        chart: Type.Optional(Type.String()),
        dimension: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        group: Type.Optional(
          Type.Union(
            [
              Type.Literal('min'),
              Type.Literal('max'),
              Type.Literal('avg'),
              Type.Literal('average'),
              Type.Literal('median'),
              Type.Literal('stddev'),
              Type.Literal('sum'),
              Type.Literal('incremental-sum'),
              Type.Literal('ses'),
              Type.Literal('des'),
              Type.Literal('cv'),
              Type.Literal('percentage-of-samples'),
              Type.Literal('countif'),
              Type.Literal('percentage-of-time'),
              Type.Literal('number-of-flaps'),
              Type.Literal('number-of-times'),
              Type.Literal('percentile'),
              Type.Literal('percentile25'),
              Type.Literal('percentile50'),
              Type.Literal('percentile75'),
              Type.Literal('percentile80'),
              Type.Literal('percentile90'),
              Type.Literal('percentile95'),
              Type.Literal('percentile97'),
              Type.Literal('percentile98'),
              Type.Literal('percentile99'),
              Type.Literal('trimmed-mean'),
              Type.Literal('trimmed-mean1'),
              Type.Literal('trimmed-mean2'),
              Type.Literal('trimmed-mean3'),
              Type.Literal('trimmed-mean5'),
              Type.Literal('trimmed-mean10'),
              Type.Literal('trimmed-mean15'),
              Type.Literal('trimmed-mean20'),
              Type.Literal('trimmed-mean25'),
              Type.Literal('trimmed-median'),
              Type.Literal('trimmed-median1'),
              Type.Literal('trimmed-median2'),
              Type.Literal('trimmed-median3'),
              Type.Literal('trimmed-median5'),
              Type.Literal('trimmed-median10'),
              Type.Literal('trimmed-median15'),
              Type.Literal('trimmed-median20'),
              Type.Literal('trimmed-median25'),
              Type.Literal('ema'),
              Type.Literal('extremes'),
              Type.Literal('latest'),
            ],
            { default: 'average' },
          ),
        ),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        alarm: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        units: Type.Optional(Type.String()),
        label_color: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('green'),
              Type.Literal('brightgreen'),
              Type.Literal('yellow'),
              Type.Literal('yellowgreen'),
              Type.Literal('orange'),
              Type.Literal('red'),
              Type.Literal('blue'),
              Type.Literal('grey'),
              Type.Literal('gray'),
              Type.Literal('lightgrey'),
              Type.Literal('lightgray'),
            ]),
            Type.String(),
          ]),
        ),
        value_color: Type.Optional(Type.String()),
        text_color_lbl: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('green'),
              Type.Literal('brightgreen'),
              Type.Literal('yellow'),
              Type.Literal('yellowgreen'),
              Type.Literal('orange'),
              Type.Literal('red'),
              Type.Literal('blue'),
              Type.Literal('grey'),
              Type.Literal('gray'),
              Type.Literal('lightgrey'),
              Type.Literal('lightgray'),
            ]),
            Type.String(),
          ]),
        ),
        text_color_val: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('green'),
              Type.Literal('brightgreen'),
              Type.Literal('yellow'),
              Type.Literal('yellowgreen'),
              Type.Literal('orange'),
              Type.Literal('red'),
              Type.Literal('blue'),
              Type.Literal('grey'),
              Type.Literal('gray'),
              Type.Literal('lightgrey'),
              Type.Literal('lightgray'),
            ]),
            Type.String(),
          ]),
        ),
        multiply: Type.Optional(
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
        divide: Type.Optional(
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
        scale: Type.Optional(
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
        fixed_width_lbl: Type.Optional(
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
        fixed_width_val: Type.Optional(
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
        points: Type.Optional(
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
        group_options: Type.Optional(Type.String()),
        precision: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        refresh: Type.Optional(
          Type.Union([
            Type.Literal('auto'),
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/badge.svg',
    tbValidator(
      'query',
      Type.Object({
        chart: Type.Optional(Type.String()),
        dimension: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        group: Type.Optional(
          Type.Union(
            [
              Type.Literal('min'),
              Type.Literal('max'),
              Type.Literal('avg'),
              Type.Literal('average'),
              Type.Literal('median'),
              Type.Literal('stddev'),
              Type.Literal('sum'),
              Type.Literal('incremental-sum'),
              Type.Literal('ses'),
              Type.Literal('des'),
              Type.Literal('cv'),
              Type.Literal('percentage-of-samples'),
              Type.Literal('countif'),
              Type.Literal('percentage-of-time'),
              Type.Literal('number-of-flaps'),
              Type.Literal('number-of-times'),
              Type.Literal('percentile'),
              Type.Literal('percentile25'),
              Type.Literal('percentile50'),
              Type.Literal('percentile75'),
              Type.Literal('percentile80'),
              Type.Literal('percentile90'),
              Type.Literal('percentile95'),
              Type.Literal('percentile97'),
              Type.Literal('percentile98'),
              Type.Literal('percentile99'),
              Type.Literal('trimmed-mean'),
              Type.Literal('trimmed-mean1'),
              Type.Literal('trimmed-mean2'),
              Type.Literal('trimmed-mean3'),
              Type.Literal('trimmed-mean5'),
              Type.Literal('trimmed-mean10'),
              Type.Literal('trimmed-mean15'),
              Type.Literal('trimmed-mean20'),
              Type.Literal('trimmed-mean25'),
              Type.Literal('trimmed-median'),
              Type.Literal('trimmed-median1'),
              Type.Literal('trimmed-median2'),
              Type.Literal('trimmed-median3'),
              Type.Literal('trimmed-median5'),
              Type.Literal('trimmed-median10'),
              Type.Literal('trimmed-median15'),
              Type.Literal('trimmed-median20'),
              Type.Literal('trimmed-median25'),
              Type.Literal('ema'),
              Type.Literal('extremes'),
              Type.Literal('latest'),
            ],
            { default: 'average' },
          ),
        ),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        alarm: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        units: Type.Optional(Type.String()),
        label_color: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('green'),
              Type.Literal('brightgreen'),
              Type.Literal('yellow'),
              Type.Literal('yellowgreen'),
              Type.Literal('orange'),
              Type.Literal('red'),
              Type.Literal('blue'),
              Type.Literal('grey'),
              Type.Literal('gray'),
              Type.Literal('lightgrey'),
              Type.Literal('lightgray'),
            ]),
            Type.String(),
          ]),
        ),
        value_color: Type.Optional(Type.String()),
        text_color_lbl: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('green'),
              Type.Literal('brightgreen'),
              Type.Literal('yellow'),
              Type.Literal('yellowgreen'),
              Type.Literal('orange'),
              Type.Literal('red'),
              Type.Literal('blue'),
              Type.Literal('grey'),
              Type.Literal('gray'),
              Type.Literal('lightgrey'),
              Type.Literal('lightgray'),
            ]),
            Type.String(),
          ]),
        ),
        text_color_val: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('green'),
              Type.Literal('brightgreen'),
              Type.Literal('yellow'),
              Type.Literal('yellowgreen'),
              Type.Literal('orange'),
              Type.Literal('red'),
              Type.Literal('blue'),
              Type.Literal('grey'),
              Type.Literal('gray'),
              Type.Literal('lightgrey'),
              Type.Literal('lightgray'),
            ]),
            Type.String(),
          ]),
        ),
        multiply: Type.Optional(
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
        divide: Type.Optional(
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
        scale: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 100,
              () => 'must be >= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fixed_width_lbl: Type.Optional(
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
        fixed_width_val: Type.Optional(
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
        points: Type.Optional(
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
        group_options: Type.Optional(Type.String()),
        precision: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        refresh: Type.Optional(
          Type.Union([
            Type.Literal('auto'),
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/allmetrics',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union(
            [
              Type.Literal('shell'),
              Type.Literal('prometheus'),
              Type.Literal('prometheus_all_hosts'),
              Type.Literal('json'),
            ],
            { default: 'shell' },
          ),
        ),
        filter: Type.Optional(Type.String()),
        variables: Type.Optional(
          Type.Union(
            [
              Type.Literal('yes'),
              Type.Literal('no'),
              Type.Literal('1'),
              Type.Literal('0'),
              Type.Literal('true'),
              Type.Literal('false'),
            ],
            { default: 'no' },
          ),
        ),
        timestamps: Type.Optional(
          Type.Union(
            [
              Type.Literal('yes'),
              Type.Literal('no'),
              Type.Literal('1'),
              Type.Literal('0'),
              Type.Literal('true'),
              Type.Literal('false'),
            ],
            { default: 'yes' },
          ),
        ),
        names: Type.Optional(
          Type.Union([
            Type.Literal('yes'),
            Type.Literal('no'),
            Type.Literal('1'),
            Type.Literal('0'),
            Type.Literal('true'),
            Type.Literal('false'),
          ]),
        ),
        oldunits: Type.Optional(
          Type.Union(
            [
              Type.Literal('yes'),
              Type.Literal('no'),
              Type.Literal('1'),
              Type.Literal('0'),
              Type.Literal('true'),
              Type.Literal('false'),
            ],
            { default: 'no' },
          ),
        ),
        hideunits: Type.Optional(
          Type.Union(
            [
              Type.Literal('yes'),
              Type.Literal('no'),
              Type.Literal('1'),
              Type.Literal('0'),
              Type.Literal('true'),
              Type.Literal('false'),
            ],
            { default: 'no' },
          ),
        ),
        server: Type.Optional(Type.String()),
        prefix: Type.Optional(Type.String()),
        data: Type.Optional(
          Type.Union([Type.Literal('as-collected'), Type.Literal('average'), Type.Literal('sum')], {
            default: 'average',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/alerts',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        scope_contexts: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        contexts: Type.Optional(Type.String({ default: '*' })),
        alert: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        options: Type.Optional(Type.String()),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1000,
              () => 'must be >= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/api/v3/alert_transitions',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String()),
        nodes: Type.Optional(Type.String()),
        scope_contexts: Type.Optional(Type.String()),
        contexts: Type.Optional(Type.String()),
        alert: Type.Optional(Type.String()),
        transition: Type.Optional(Type.String()),
        last: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        anchor_gi: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        f_status: Type.Optional(Type.String()),
        f_type: Type.Optional(Type.String()),
        f_role: Type.Optional(Type.String()),
        f_class: Type.Optional(Type.String()),
        f_component: Type.Optional(Type.String()),
        f_node: Type.Optional(Type.String()),
        f_alert: Type.Optional(Type.String()),
        f_instance: Type.Optional(Type.String()),
        f_context: Type.Optional(Type.String()),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1000,
              () => 'must be >= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/api/v3/alert_config',
    tbValidator('query', Type.Object({ config: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/variable',
    tbValidator('query', Type.Object({ chart: Type.String(), variable: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/info',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String()),
        nodes: Type.Optional(Type.String()),
        options: Type.Optional(Type.String()),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1000,
              () => 'must be >= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/api/v3/node_instances',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String()),
        nodes: Type.Optional(Type.String()),
        options: Type.Optional(Type.String()),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1000,
              () => 'must be >= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/api/v3/stream_path',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        options: Type.Optional(Type.String()),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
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
    '/api/v3/versions',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        options: Type.Optional(Type.String()),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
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
    '/api/v3/progress',
    tbValidator('query', Type.Object({ transaction: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/function',
    tbValidator(
      'query',
      Type.Object({
        function: Type.String(),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 3600,
              () => 'must be <= 3600',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/function',
    tbValidator(
      'query',
      Type.Object({
        function: Type.String(),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 3600,
              () => 'must be <= 3600',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({}, { description: 'Function-specific parameters (varies by function)' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/functions',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        options: Type.Optional(Type.String()),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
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
    '/api/v3/config',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Optional(
          Type.Union(
            [
              Type.Literal('tree'),
              Type.Literal('get'),
              Type.Literal('schema'),
              Type.Literal('update'),
              Type.Literal('add'),
              Type.Literal('remove'),
              Type.Literal('enable'),
              Type.Literal('disable'),
              Type.Literal('test'),
              Type.Literal('restart'),
              Type.Literal('userconfig'),
            ],
            { default: 'tree' },
          ),
        ),
        path: Type.Optional(Type.String({ default: '/' })),
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '120' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10,
                () => 'must be >= 10',
              ),
              (value) => Number(value) <= 3600,
              () => 'must be <= 3600',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/config',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Optional(
          Type.Union(
            [
              Type.Literal('tree'),
              Type.Literal('get'),
              Type.Literal('schema'),
              Type.Literal('update'),
              Type.Literal('add'),
              Type.Literal('remove'),
              Type.Literal('enable'),
              Type.Literal('disable'),
              Type.Literal('test'),
              Type.Literal('restart'),
              Type.Literal('userconfig'),
            ],
            { default: 'tree' },
          ),
        ),
        path: Type.Optional(Type.String({ default: '/' })),
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '120' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10,
                () => 'must be >= 10',
              ),
              (value) => Number(value) <= 3600,
              () => 'must be <= 3600',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', Type.Object({}, { description: 'Configuration-specific data structure' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/settings',
    tbValidator(
      'query',
      Type.Object({
        file: Type.Optional(
          Type.Union([Type.Literal('default'), Type.Literal('')], { default: 'default' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/settings',
    tbValidator(
      'query',
      Type.Object({
        file: Type.Optional(
          Type.Union([Type.Literal('default'), Type.Literal('')], { default: 'default' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        version: Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: 'Current version from GET request',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/stream_info',
    tbValidator(
      'query',
      Type.Object({ machine_guid: Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v3/rtc_offer', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/claim',
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String({ format: 'uuid' })),
        token: Type.Optional(Type.String()),
        url: Type.Optional(Type.String({ format: 'uri' })),
        rooms: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/bearer_protection',
    tbValidator(
      'query',
      Type.Object({
        bearer_protection: Type.Optional(BearerProtectionValueSchema),
        claim_id: Type.String(),
        machine_guid: Type.String(),
        node_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/bearer_get_token',
    tbValidator(
      'query',
      Type.Object({
        claim_id: Type.String(),
        machine_guid: Type.String(),
        node_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/weights',
    tbValidator(
      'query',
      Type.Object({
        method: Type.Optional(
          Type.Union([
            Type.Literal('ks2'),
            Type.Literal('volume'),
            Type.Literal('anomaly-rate'),
            Type.Literal('value'),
          ]),
        ),
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        scope_contexts: Type.Optional(Type.String({ default: '*' })),
        scope_instances: Type.Optional(Type.String({ default: '*' })),
        scope_labels: Type.Optional(Type.String({ default: '*' })),
        scope_dimensions: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        contexts: Type.Optional(Type.String({ default: '*' })),
        instances: Type.Optional(Type.String({ default: '*' })),
        labels: Type.Optional(Type.String({ default: '*' })),
        alerts: Type.Optional(Type.String({ default: '*' })),
        dimensions: Type.Optional(Type.String({ default: '*' })),
        baseline_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        baseline_before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tier: Type.Optional(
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
        points: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        time_group: Type.Optional(
          Type.Union(
            [
              Type.Literal('min'),
              Type.Literal('max'),
              Type.Literal('avg'),
              Type.Literal('average'),
              Type.Literal('median'),
              Type.Literal('stddev'),
              Type.Literal('sum'),
              Type.Literal('incremental-sum'),
              Type.Literal('ses'),
              Type.Literal('des'),
              Type.Literal('cv'),
              Type.Literal('percentage-of-samples'),
              Type.Literal('countif'),
              Type.Literal('percentage-of-time'),
              Type.Literal('number-of-flaps'),
              Type.Literal('number-of-times'),
              Type.Literal('percentile'),
              Type.Literal('percentile25'),
              Type.Literal('percentile50'),
              Type.Literal('percentile75'),
              Type.Literal('percentile80'),
              Type.Literal('percentile90'),
              Type.Literal('percentile95'),
              Type.Literal('percentile97'),
              Type.Literal('percentile98'),
              Type.Literal('percentile99'),
              Type.Literal('trimmed-mean'),
              Type.Literal('trimmed-mean1'),
              Type.Literal('trimmed-mean2'),
              Type.Literal('trimmed-mean3'),
              Type.Literal('trimmed-mean5'),
              Type.Literal('trimmed-mean10'),
              Type.Literal('trimmed-mean15'),
              Type.Literal('trimmed-mean20'),
              Type.Literal('trimmed-mean25'),
              Type.Literal('trimmed-median'),
              Type.Literal('trimmed-median1'),
              Type.Literal('trimmed-median2'),
              Type.Literal('trimmed-median3'),
              Type.Literal('trimmed-median5'),
              Type.Literal('trimmed-median10'),
              Type.Literal('trimmed-median15'),
              Type.Literal('trimmed-median20'),
              Type.Literal('trimmed-median25'),
              Type.Literal('ema'),
              Type.Literal('extremes'),
              Type.Literal('latest'),
            ],
            { default: 'average' },
          ),
        ),
        time_group_options: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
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
    '/api/v2/alerts',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        scope_contexts: Type.Optional(Type.String({ default: '*' })),
        contexts: Type.Optional(Type.String({ default: '*' })),
        status: Type.Optional(Type.String()),
        alert: Type.Optional(Type.String()),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/api/v2/alert_transitions',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        scope_contexts: Type.Optional(Type.String({ default: '*' })),
        contexts: Type.Optional(Type.String({ default: '*' })),
        alert: Type.Optional(Type.String()),
        transition: Type.Optional(Type.String()),
        last: Type.Optional(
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
        anchor_gi: Type.Optional(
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
        f_status: Type.Optional(Type.String()),
        f_type: Type.Optional(Type.String()),
        f_role: Type.Optional(Type.String()),
        f_class: Type.Optional(Type.String()),
        f_component: Type.Optional(Type.String()),
        f_node: Type.Optional(Type.String()),
        f_alert: Type.Optional(Type.String()),
        f_instance: Type.Optional(Type.String()),
        f_context: Type.Optional(Type.String()),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/api/v2/alert_config',
    tbValidator('query', Type.Object({ config: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/info',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/api/v2/node_instances',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/api/v2/versions',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/api/v2/progress',
    tbValidator('query', Type.Object({ transaction: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/functions',
    tbValidator(
      'query',
      Type.Object({
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/rtc_offer', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/claim',
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String({ format: 'uuid' })),
        token: Type.Optional(Type.String()),
        url: Type.Optional(Type.String({ format: 'uri' })),
        rooms: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/bearer_protection',
    tbValidator(
      'query',
      Type.Object({
        bearer_protection: Type.Optional(BearerProtectionValueSchema),
        claim_id: Type.String(),
        machine_guid: Type.String(),
        node_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/bearer_get_token',
    tbValidator(
      'query',
      Type.Object({
        claim_id: Type.String(),
        machine_guid: Type.String(),
        node_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/weights',
    tbValidator(
      'query',
      Type.Object({
        method: Type.Optional(
          Type.Union([
            Type.Literal('ks2'),
            Type.Literal('volume'),
            Type.Literal('anomaly-rate'),
            Type.Literal('value'),
          ]),
        ),
        scope_nodes: Type.Optional(Type.String({ default: '*' })),
        scope_contexts: Type.Optional(Type.String({ default: '*' })),
        scope_instances: Type.Optional(Type.String({ default: '*' })),
        scope_labels: Type.Optional(Type.String({ default: '*' })),
        scope_dimensions: Type.Optional(Type.String({ default: '*' })),
        nodes: Type.Optional(Type.String({ default: '*' })),
        contexts: Type.Optional(Type.String({ default: '*' })),
        instances: Type.Optional(Type.String({ default: '*' })),
        labels: Type.Optional(Type.String({ default: '*' })),
        alerts: Type.Optional(Type.String({ default: '*' })),
        dimensions: Type.Optional(Type.String({ default: '*' })),
        baseline_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        baseline_before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tier: Type.Optional(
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
        points: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        time_group: Type.Optional(
          Type.Union(
            [
              Type.Literal('min'),
              Type.Literal('max'),
              Type.Literal('avg'),
              Type.Literal('average'),
              Type.Literal('median'),
              Type.Literal('stddev'),
              Type.Literal('sum'),
              Type.Literal('incremental-sum'),
              Type.Literal('ses'),
              Type.Literal('des'),
              Type.Literal('cv'),
              Type.Literal('percentage-of-samples'),
              Type.Literal('countif'),
              Type.Literal('percentage-of-time'),
              Type.Literal('number-of-flaps'),
              Type.Literal('number-of-times'),
              Type.Literal('percentile'),
              Type.Literal('percentile25'),
              Type.Literal('percentile50'),
              Type.Literal('percentile75'),
              Type.Literal('percentile80'),
              Type.Literal('percentile90'),
              Type.Literal('percentile95'),
              Type.Literal('percentile97'),
              Type.Literal('percentile98'),
              Type.Literal('percentile99'),
              Type.Literal('trimmed-mean'),
              Type.Literal('trimmed-mean1'),
              Type.Literal('trimmed-mean2'),
              Type.Literal('trimmed-mean3'),
              Type.Literal('trimmed-mean5'),
              Type.Literal('trimmed-mean10'),
              Type.Literal('trimmed-mean15'),
              Type.Literal('trimmed-mean20'),
              Type.Literal('trimmed-mean25'),
              Type.Literal('trimmed-median'),
              Type.Literal('trimmed-median1'),
              Type.Literal('trimmed-median2'),
              Type.Literal('trimmed-median3'),
              Type.Literal('trimmed-median5'),
              Type.Literal('trimmed-median10'),
              Type.Literal('trimmed-median15'),
              Type.Literal('trimmed-median20'),
              Type.Literal('trimmed-median25'),
              Type.Literal('ema'),
              Type.Literal('extremes'),
              Type.Literal('latest'),
            ],
            { default: 'average' },
          ),
        ),
        time_group_options: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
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
    '/api/v1/weights',
    tbValidator(
      'query',
      Type.Object({
        method: Type.Optional(
          Type.Union([
            Type.Literal('ks2'),
            Type.Literal('volume'),
            Type.Literal('anomaly-rate'),
            Type.Literal('value'),
          ]),
        ),
        context: Type.Optional(Type.String()),
        baseline_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        baseline_before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tier: Type.Optional(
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
        points: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        group: Type.Optional(
          Type.Union(
            [
              Type.Literal('min'),
              Type.Literal('max'),
              Type.Literal('avg'),
              Type.Literal('average'),
              Type.Literal('median'),
              Type.Literal('stddev'),
              Type.Literal('sum'),
              Type.Literal('incremental-sum'),
              Type.Literal('ses'),
              Type.Literal('des'),
              Type.Literal('cv'),
              Type.Literal('percentage-of-samples'),
              Type.Literal('countif'),
              Type.Literal('percentage-of-time'),
              Type.Literal('number-of-flaps'),
              Type.Literal('number-of-times'),
              Type.Literal('percentile'),
              Type.Literal('percentile25'),
              Type.Literal('percentile50'),
              Type.Literal('percentile75'),
              Type.Literal('percentile80'),
              Type.Literal('percentile90'),
              Type.Literal('percentile95'),
              Type.Literal('percentile97'),
              Type.Literal('percentile98'),
              Type.Literal('percentile99'),
              Type.Literal('trimmed-mean'),
              Type.Literal('trimmed-mean1'),
              Type.Literal('trimmed-mean2'),
              Type.Literal('trimmed-mean3'),
              Type.Literal('trimmed-mean5'),
              Type.Literal('trimmed-mean10'),
              Type.Literal('trimmed-mean15'),
              Type.Literal('trimmed-mean20'),
              Type.Literal('trimmed-mean25'),
              Type.Literal('trimmed-median'),
              Type.Literal('trimmed-median1'),
              Type.Literal('trimmed-median2'),
              Type.Literal('trimmed-median3'),
              Type.Literal('trimmed-median5'),
              Type.Literal('trimmed-median10'),
              Type.Literal('trimmed-median15'),
              Type.Literal('trimmed-median20'),
              Type.Literal('trimmed-median25'),
              Type.Literal('ema'),
              Type.Literal('extremes'),
              Type.Literal('latest'),
            ],
            { default: 'average' },
          ),
        ),
        group_options: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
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
    '/api/v1/metric_correlations',
    tbValidator(
      'query',
      Type.Object({
        method: Type.Optional(
          Type.Union([
            Type.Literal('ks2'),
            Type.Literal('volume'),
            Type.Literal('anomaly-rate'),
            Type.Literal('value'),
          ]),
        ),
        baseline_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        baseline_before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        points: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tier: Type.Optional(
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
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        options: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('jsonwrap'),
              Type.Literal('raw'),
              Type.Literal('minify'),
              Type.Literal('debug'),
              Type.Literal('nonzero'),
              Type.Literal('null2zero'),
              Type.Literal('abs'),
              Type.Literal('absolute'),
              Type.Literal('display-absolute'),
              Type.Literal('flip'),
              Type.Literal('reversed'),
              Type.Literal('min2max'),
              Type.Literal('percentage'),
              Type.Literal('seconds'),
              Type.Literal('ms'),
              Type.Literal('milliseconds'),
              Type.Literal('unaligned'),
              Type.Literal('match-ids'),
              Type.Literal('match-names'),
              Type.Literal('anomaly-bit'),
              Type.Literal('jw-anomaly-rates'),
              Type.Literal('details'),
              Type.Literal('group-by-labels'),
              Type.Literal('natural-points'),
              Type.Literal('virtual-points'),
              Type.Literal('selected-tier'),
              Type.Literal('all-dimensions'),
              Type.Literal('label-quotes'),
              Type.Literal('objectrows'),
              Type.Literal('google_json'),
              Type.Literal('minimal-stats'),
              Type.Literal('minimal'),
              Type.Literal('long-json-keys'),
              Type.Literal('long-keys'),
              Type.Literal('mcp-info'),
              Type.Literal('rfc3339'),
              Type.Literal('cardinality-limit-all'),
            ]),
            { default: ['seconds', 'jsonwrap'] },
          ),
        ),
        group: Type.Optional(
          Type.Union(
            [
              Type.Literal('min'),
              Type.Literal('max'),
              Type.Literal('avg'),
              Type.Literal('average'),
              Type.Literal('median'),
              Type.Literal('stddev'),
              Type.Literal('sum'),
              Type.Literal('incremental-sum'),
              Type.Literal('ses'),
              Type.Literal('des'),
              Type.Literal('cv'),
              Type.Literal('percentage-of-samples'),
              Type.Literal('countif'),
              Type.Literal('percentage-of-time'),
              Type.Literal('number-of-flaps'),
              Type.Literal('number-of-times'),
              Type.Literal('percentile'),
              Type.Literal('percentile25'),
              Type.Literal('percentile50'),
              Type.Literal('percentile75'),
              Type.Literal('percentile80'),
              Type.Literal('percentile90'),
              Type.Literal('percentile95'),
              Type.Literal('percentile97'),
              Type.Literal('percentile98'),
              Type.Literal('percentile99'),
              Type.Literal('trimmed-mean'),
              Type.Literal('trimmed-mean1'),
              Type.Literal('trimmed-mean2'),
              Type.Literal('trimmed-mean3'),
              Type.Literal('trimmed-mean5'),
              Type.Literal('trimmed-mean10'),
              Type.Literal('trimmed-mean15'),
              Type.Literal('trimmed-mean20'),
              Type.Literal('trimmed-mean25'),
              Type.Literal('trimmed-median'),
              Type.Literal('trimmed-median1'),
              Type.Literal('trimmed-median2'),
              Type.Literal('trimmed-median3'),
              Type.Literal('trimmed-median5'),
              Type.Literal('trimmed-median10'),
              Type.Literal('trimmed-median15'),
              Type.Literal('trimmed-median20'),
              Type.Literal('trimmed-median25'),
              Type.Literal('ema'),
              Type.Literal('extremes'),
              Type.Literal('latest'),
            ],
            { default: 'average' },
          ),
        ),
        group_options: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cardinality_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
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
    '/api/v1/function',
    tbValidator(
      'query',
      Type.Object({
        function: Type.String(),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/functions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/alarms',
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
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarms_values',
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
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarm_log',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(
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
    '/api/v1/alarm_count',
    tbValidator(
      'query',
      Type.Object({
        context: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('REMOVED'),
              Type.Literal('UNDEFINED'),
              Type.Literal('UNINITIALIZED'),
              Type.Literal('CLEAR'),
              Type.Literal('RAISED'),
              Type.Literal('WARNING'),
              Type.Literal('CRITICAL'),
            ],
            { default: 'RAISED' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarm_variables',
    tbValidator(
      'query',
      Type.Object({ chart: Type.Optional(Type.String({ default: 'system.cpu' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/manage/health',
    tbValidator(
      'query',
      Type.Object({
        cmd: Type.Optional(
          Type.Union([
            Type.Literal('DISABLE ALL'),
            Type.Literal('SILENCE ALL'),
            Type.Literal('DISABLE'),
            Type.Literal('SILENCE'),
            Type.Literal('RESET'),
            Type.Literal('LIST'),
          ]),
        ),
        alarm: Type.Optional(Type.String()),
        chart: Type.Optional(Type.String()),
        context: Type.Optional(Type.String()),
        hosts: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/aclk', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/variable',
    tbValidator('query', Type.Object({ chart: Type.String(), variable: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/registry',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Union([
          Type.Literal('hello'),
          Type.Literal('access'),
          Type.Literal('delete'),
          Type.Literal('search'),
          Type.Literal('switch'),
        ]),
        machine: Type.Optional(Type.String({ format: 'uuid' })),
        name: Type.Optional(Type.String()),
        url: Type.Optional(Type.String({ format: 'uri' })),
        delete_url: Type.Optional(Type.String({ format: 'uri' })),
        for: Type.Optional(Type.String({ format: 'uuid' })),
        to: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/dbengine_stats', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/ml_info', (c) => { throw new Error('Not implemented') })
