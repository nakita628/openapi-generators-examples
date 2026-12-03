import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ComparatorsSchema,
  DivisionGroupByPartyViewModelSchema,
  DivisionViewModelSchema,
  MemberVotingRecordViewModelSchema,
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

export const dataHandler = new Hono()
  .get(
    '/data/Divisions/groupedbyparty',
    describeRoute({
      description: 'Get a list of Divisions which contain grouped by party',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DivisionGroupByPartyViewModelSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(DivisionGroupByPartyViewModelSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(DivisionGroupByPartyViewModelSchema)),
            },
          },
          description: 'List of divisions with votes grouped by party',
        },
        '400': { description: 'A parameter was not valid' },
      },
      summary: 'Return Divisions results grouped by party',
      tags: ['Divisions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SearchTerm: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Divisions containing search term within title or number',
              }),
              Type.Null(),
            ]),
          ),
          MemberId: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          IncludeWhenMemberWasTeller: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          StartDate: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description:
                  'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
              }),
              Type.Null(),
            ]),
          ),
          EndDate: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description:
                  'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
              }),
              Type.Null(),
            ]),
          ),
          DivisionNumber: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          'TotalVotesCast.Comparator': Type.Optional(ComparatorsSchema),
          'TotalVotesCast.ValueToCompare': Type.Optional(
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
          'Majority.Comparator': Type.Optional(ComparatorsSchema),
          'Majority.ValueToCompare': Type.Optional(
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
    '/data/Divisions/membervoting',
    describeRoute({
      description: 'Get a list of voting records for a Member.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MemberVotingRecordViewModelSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(MemberVotingRecordViewModelSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(MemberVotingRecordViewModelSchema)),
            },
          },
          description: 'List of voting records for a member',
        },
        '400': { description: 'A parameter was not valid' },
        '503': { description: 'Temporary error occured when trying to get division' },
      },
      summary: 'Return voting records for a Member',
      tags: ['Divisions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MemberId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          SearchTerm: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Divisions containing search term within title or number',
              }),
              Type.Null(),
            ]),
          ),
          IncludeWhenMemberWasTeller: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          StartDate: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description:
                  'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
              }),
              Type.Null(),
            ]),
          ),
          EndDate: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description:
                  'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
              }),
              Type.Null(),
            ]),
          ),
          DivisionNumber: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          'TotalVotesCast.Comparator': Type.Optional(ComparatorsSchema),
          'TotalVotesCast.ValueToCompare': Type.Optional(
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
          'Majority.Comparator': Type.Optional(ComparatorsSchema),
          'Majority.ValueToCompare': Type.Optional(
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
          skip: Type.Optional(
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
          take: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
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
    '/data/Divisions/search',
    describeRoute({
      description: 'Get a list of Divisions which meet the specified criteria.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DivisionViewModelSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DivisionViewModelSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(DivisionViewModelSchema))),
            },
          },
          description: 'List of divisions matching specified parameters',
        },
        '400': { description: 'A parameter was not valid' },
        '503': { description: 'Temporary error occured when trying to get division' },
      },
      summary: 'Return a list of Divisions',
      tags: ['Divisions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SearchTerm: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Divisions containing search term within title or number',
              }),
              Type.Null(),
            ]),
          ),
          MemberId: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          IncludeWhenMemberWasTeller: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          StartDate: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description:
                  'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
              }),
              Type.Null(),
            ]),
          ),
          EndDate: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description:
                  'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
              }),
              Type.Null(),
            ]),
          ),
          DivisionNumber: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          'TotalVotesCast.Comparator': Type.Optional(ComparatorsSchema),
          'TotalVotesCast.ValueToCompare': Type.Optional(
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
          'Majority.Comparator': Type.Optional(ComparatorsSchema),
          'Majority.ValueToCompare': Type.Optional(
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
          skip: Type.Optional(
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
          take: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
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
    '/data/Divisions/searchTotalResults',
    describeRoute({
      description:
        'Get total count of Divisions meeting the specified query, useful for paging lists etc...',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'Division with id matching given divisionId',
        },
        '400': { description: 'divisionId was not valid' },
      },
      summary: 'Return total results count',
      tags: ['Divisions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SearchTerm: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Divisions containing search term within title or number',
              }),
              Type.Null(),
            ]),
          ),
          MemberId: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          IncludeWhenMemberWasTeller: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          StartDate: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description:
                  'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
              }),
              Type.Null(),
            ]),
          ),
          EndDate: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description:
                  'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
              }),
              Type.Null(),
            ]),
          ),
          DivisionNumber: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          'TotalVotesCast.Comparator': Type.Optional(ComparatorsSchema),
          'TotalVotesCast.ValueToCompare': Type.Optional(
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
          'Majority.Comparator': Type.Optional(ComparatorsSchema),
          'Majority.ValueToCompare': Type.Optional(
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
    '/data/Divisions/:divisionId',
    describeRoute({
      description: 'Get a single Division which has the Id specified.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DivisionViewModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(DivisionViewModelSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(DivisionViewModelSchema)) },
          },
          description: 'Division with id matching given divisionId',
        },
        '400': { description: 'divisionId was not valid' },
        '404': { description: 'Division with given divisionId was not found' },
        '503': { description: 'Temporary error occured when trying to get division' },
      },
      summary: 'Return a Division',
      tags: ['Divisions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          divisionId: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
