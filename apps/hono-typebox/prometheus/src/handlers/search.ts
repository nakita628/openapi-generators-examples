import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const searchHandler = new Hono()
  .get(
    '/search/metric_names',
    tbValidator(
      'query',
      Type.Object({
        'match[]': Type.Optional(Type.Array(Type.String())),
        'search[]': Type.Optional(Type.Array(Type.String())),
        search_expr: Type.Optional(Type.String()),
        fuzz_threshold: Type.Optional(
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
        fuzz_alg: Type.Optional(
          Type.Union([Type.Literal('subsequence'), Type.Literal('jarowinkler')], {
            examples: ['subsequence'],
          }),
        ),
        case_sensitive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort_by: Type.Optional(
          Type.Union([Type.Literal('alpha'), Type.Literal('score')], { examples: ['alpha'] }),
        ),
        sort_dir: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('dsc')], { examples: ['asc'] }),
        ),
        include_score: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cursor: Type.Optional(Type.String()),
        include_metadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        start: Type.Optional(
          Type.Union(
            [
              Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
          ),
        ),
        end: Type.Optional(
          Type.Union(
            [
              Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        batch_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
  .post(
    '/search/metric_names',
    tbValidator(
      'form',
      Type.Object(
        {
          'match[]': Type.Optional(
            Type.Array(Type.String(), {
              description: 'Form field: Series selector argument used to scope metric discovery.',
              examples: [['{job="prometheus"}']],
            }),
          ),
          'search[]': Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Form field: One or more search terms matched against metric names (OR logic).',
              examples: [['http_req']],
            }),
          ),
          search_expr: Type.Optional(
            Type.String({
              description:
                'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
              examples: ['http AND NOT bucket'],
            }),
          ),
          fuzz_threshold: Type.Optional(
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
          fuzz_alg: Type.Optional(
            Type.Union([Type.Literal('subsequence'), Type.Literal('jarowinkler')], {
              description:
                'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
              examples: ['subsequence'],
            }),
          ),
          case_sensitive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort_by: Type.Optional(
            Type.Union([Type.Literal('alpha'), Type.Literal('score')], {
              description:
                'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
              examples: ['alpha'],
            }),
          ),
          sort_dir: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('dsc')], {
              description:
                'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
              examples: ['asc'],
            }),
          ),
          include_score: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          start: Type.Optional(
            Type.String({
              description: 'Form field: The start time of the query.',
              examples: ['2026-01-02T12:37:00.000Z'],
            }),
          ),
          end: Type.Optional(
            Type.String({
              description: 'Form field: The end time of the query.',
              examples: ['2026-01-02T13:37:00.000Z'],
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          batch_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          cursor: Type.Optional(
            Type.String({
              description:
                'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
            }),
          ),
          include_metadata: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        },
        { additionalProperties: false, description: 'POST request body for metric name search.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/label_names',
    tbValidator(
      'query',
      Type.Object({
        'match[]': Type.Optional(Type.Array(Type.String())),
        'search[]': Type.Optional(Type.Array(Type.String())),
        search_expr: Type.Optional(Type.String()),
        fuzz_threshold: Type.Optional(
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
        fuzz_alg: Type.Optional(
          Type.Union([Type.Literal('subsequence'), Type.Literal('jarowinkler')], {
            examples: ['subsequence'],
          }),
        ),
        case_sensitive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort_by: Type.Optional(
          Type.Union([Type.Literal('alpha'), Type.Literal('score')], { examples: ['alpha'] }),
        ),
        sort_dir: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('dsc')], { examples: ['asc'] }),
        ),
        include_score: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cursor: Type.Optional(Type.String()),
        start: Type.Optional(
          Type.Union(
            [
              Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
          ),
        ),
        end: Type.Optional(
          Type.Union(
            [
              Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        batch_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
  .post(
    '/search/label_names',
    tbValidator(
      'form',
      Type.Object(
        {
          'match[]': Type.Optional(
            Type.Array(Type.String(), {
              description: 'Form field: Series selector argument used to scope label discovery.',
              examples: [['{__name__="up"}']],
            }),
          ),
          'search[]': Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Form field: One or more search terms matched against label names (OR logic).',
              examples: [['inst']],
            }),
          ),
          search_expr: Type.Optional(
            Type.String({
              description:
                'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
              examples: ['inst OR job'],
            }),
          ),
          fuzz_threshold: Type.Optional(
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
          fuzz_alg: Type.Optional(
            Type.Union([Type.Literal('subsequence'), Type.Literal('jarowinkler')], {
              description:
                'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
              examples: ['subsequence'],
            }),
          ),
          case_sensitive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort_by: Type.Optional(
            Type.Union([Type.Literal('alpha'), Type.Literal('score')], {
              description:
                'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
              examples: ['alpha'],
            }),
          ),
          sort_dir: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('dsc')], {
              description:
                'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
              examples: ['asc'],
            }),
          ),
          include_score: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          start: Type.Optional(
            Type.String({
              description: 'Form field: The start time of the query.',
              examples: ['2026-01-02T12:37:00.000Z'],
            }),
          ),
          end: Type.Optional(
            Type.String({
              description: 'Form field: The end time of the query.',
              examples: ['2026-01-02T13:37:00.000Z'],
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          batch_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          cursor: Type.Optional(
            Type.String({
              description:
                'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
            }),
          ),
        },
        { additionalProperties: false, description: 'POST request body for label name search.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/label_values',
    tbValidator(
      'query',
      Type.Object({
        label: Type.Optional(Type.String()),
        'match[]': Type.Optional(Type.Array(Type.String())),
        'search[]': Type.Optional(Type.Array(Type.String())),
        search_expr: Type.Optional(Type.String()),
        fuzz_threshold: Type.Optional(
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
        fuzz_alg: Type.Optional(
          Type.Union([Type.Literal('subsequence'), Type.Literal('jarowinkler')], {
            examples: ['subsequence'],
          }),
        ),
        case_sensitive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort_by: Type.Optional(
          Type.Union([Type.Literal('alpha'), Type.Literal('score')], { examples: ['alpha'] }),
        ),
        sort_dir: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('dsc')], { examples: ['asc'] }),
        ),
        include_score: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cursor: Type.Optional(Type.String()),
        start: Type.Optional(
          Type.Union(
            [
              Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
          ),
        ),
        end: Type.Optional(
          Type.Union(
            [
              Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        batch_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
  .post(
    '/search/label_values',
    tbValidator(
      'form',
      Type.Object(
        {
          label: Type.Optional(
            Type.String({
              description:
                'Form field: Label name whose values should be searched. Required unless cursor is set.',
              examples: ['instance'],
            }),
          ),
          'match[]': Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Form field: Series selector argument used to scope label value discovery.',
              examples: [['up']],
            }),
          ),
          'search[]': Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Form field: One or more search terms matched against label values (OR logic).',
              examples: [['909']],
            }),
          ),
          search_expr: Type.Optional(
            Type.String({
              description:
                'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
              examples: ['909 AND NOT 9091'],
            }),
          ),
          fuzz_threshold: Type.Optional(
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
          fuzz_alg: Type.Optional(
            Type.Union([Type.Literal('subsequence'), Type.Literal('jarowinkler')], {
              description:
                'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
              examples: ['subsequence'],
            }),
          ),
          case_sensitive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort_by: Type.Optional(
            Type.Union([Type.Literal('alpha'), Type.Literal('score')], {
              description:
                'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
              examples: ['alpha'],
            }),
          ),
          sort_dir: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('dsc')], {
              description:
                'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
              examples: ['asc'],
            }),
          ),
          include_score: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          start: Type.Optional(
            Type.String({
              description: 'Form field: The start time of the query.',
              examples: ['2026-01-02T12:37:00.000Z'],
            }),
          ),
          end: Type.Optional(
            Type.String({
              description: 'Form field: The end time of the query.',
              examples: ['2026-01-02T13:37:00.000Z'],
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          batch_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          cursor: Type.Optional(
            Type.String({
              description:
                'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
            }),
          ),
        },
        { additionalProperties: false, description: 'POST request body for label value search.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
