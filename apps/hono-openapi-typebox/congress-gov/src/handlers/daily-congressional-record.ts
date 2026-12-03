import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DailyCongressionalRecord2Schema,
  DailyCongressionalRecordIssueSchema,
  DailyCongressionalRecordArticlesSchema,
} from '../components'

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

export const dailyCongressionalRecordHandler = new Hono()
  .get(
    '/daily-congressional-record',
    describeRoute({
      operationId: 'getDailyCongressionalRecords',
      tags: ['daily-congressional-record'],
      summary: 'Returns a list of daily congressional record issues sorted by most recent.',
      description: 'Returns a list of daily congressional record issues sorted by most recent.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DailyCongressionalRecord2Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DailyCongressionalRecord2Schema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/daily-congressional-record/:volumeNumber',
    describeRoute({
      operationId: 'getDailyCongressionalRecordsByVolumeNumber',
      tags: ['daily-congressional-record'],
      summary:
        'Returns a list of daily Congressional Records filtered by the specified volume number.',
      description:
        'Returns a list of daily Congressional Records filtered by the specified volume number.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DailyCongressionalRecord2Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DailyCongressionalRecord2Schema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          volumeNumber: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/daily-congressional-record/:volumeNumber/:issueNumber',
    describeRoute({
      operationId: 'getDailyCongressionalRecordIssue',
      tags: ['daily-congressional-record'],
      summary:
        'Returns a list of daily Congressional Records filtered by the specified volume number and specified issue number.',
      description:
        'Returns a list of daily Congressional Records filtered by the specified volume number and specified issue number.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DailyCongressionalRecordIssueSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DailyCongressionalRecordIssueSchema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          volumeNumber: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          issueNumber: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/daily-congressional-record/:volumeNumber/:issueNumber/articles',
    describeRoute({
      operationId: 'getDailyCongressionalRecordIssueArticles',
      tags: ['daily-congressional-record'],
      summary:
        'Returns a list of daily Congressional Record articles filtered by the specified volume number and specified issue number.',
      description:
        'Returns a list of daily Congressional Record articles filtered by the specified volume number and specified issue number.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DailyCongressionalRecordArticlesSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(DailyCongressionalRecordArticlesSchema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          volumeNumber: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          issueNumber: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
