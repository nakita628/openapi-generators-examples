import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const searchHandler = new Hono()
  .get(
    '/search/metric_names',
    describeRoute({
      tags: ['metadata'],
      summary: 'Search metric names',
      operationId: 'search-metric-names',
      responses: {
        '200': {
          description: 'Metric names streamed successfully.',
          content: {
            'application/x-ndjson': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ description: 'NDJSON response stream.' })),
              ),
              examples: {
                metricNamesStream: {
                  summary: 'NDJSON stream of metric names',
                  value:
                    '{"results":[{"name":"http_requests_total","type":"counter","help":"Total HTTP requests."}]}\n{"status":"success","has_more":false,"returned":1}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching metric names.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/metric_names',
    describeRoute({
      tags: ['metadata'],
      summary: 'Search metric names',
      operationId: 'search-metric-names-post',
      responses: {
        '200': {
          description: 'Metric names streamed successfully via POST.',
          content: {
            'application/x-ndjson': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ description: 'NDJSON response stream.' })),
              ),
              examples: {
                metricNamesStream: {
                  summary: 'NDJSON stream of metric names',
                  value:
                    '{"results":[{"name":"http_requests_total","type":"counter","help":"Total HTTP requests."}]}\n{"status":"success","has_more":false,"returned":1}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching metric names via POST.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/label_names',
    describeRoute({
      tags: ['labels'],
      summary: 'Search label names',
      operationId: 'search-label-names',
      responses: {
        '200': {
          description: 'Label names streamed successfully.',
          content: {
            'application/x-ndjson': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ description: 'NDJSON response stream.' })),
              ),
              examples: {
                labelNamesStream: {
                  summary: 'NDJSON stream of label names',
                  value:
                    '{"results":[{"name":"instance"},{"name":"job"}]}\n{"status":"success","has_more":false,"returned":2}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching label names.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/label_names',
    describeRoute({
      tags: ['labels'],
      summary: 'Search label names',
      operationId: 'search-label-names-post',
      responses: {
        '200': {
          description: 'Label names streamed successfully via POST.',
          content: {
            'application/x-ndjson': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ description: 'NDJSON response stream.' })),
              ),
              examples: {
                labelNamesStream: {
                  summary: 'NDJSON stream of label names',
                  value:
                    '{"results":[{"name":"instance"},{"name":"job"}]}\n{"status":"success","has_more":false,"returned":2}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching label names via POST.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/label_values',
    describeRoute({
      tags: ['labels'],
      summary: 'Search label values',
      operationId: 'search-label-values',
      responses: {
        '200': {
          description: 'Label values streamed successfully.',
          content: {
            'application/x-ndjson': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ description: 'NDJSON response stream.' })),
              ),
              examples: {
                labelValuesStream: {
                  summary: 'NDJSON stream of label values',
                  value:
                    '{"results":[{"value":"localhost:9090"},{"value":"localhost:9091"}]}\n{"status":"success","has_more":true,"returned":2}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching label values.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/label_values',
    describeRoute({
      tags: ['labels'],
      summary: 'Search label values',
      operationId: 'search-label-values-post',
      responses: {
        '200': {
          description: 'Label values streamed successfully via POST.',
          content: {
            'application/x-ndjson': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ description: 'NDJSON response stream.' })),
              ),
              examples: {
                labelValuesStream: {
                  summary: 'NDJSON stream of label values',
                  value:
                    '{"results":[{"value":"localhost:9090"},{"value":"localhost:9091"}]}\n{"status":"success","has_more":true,"returned":2}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching label values via POST.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
