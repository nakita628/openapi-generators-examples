import { t, type UnwrapSchema } from 'elysia'
import { DivisionViewModelSchema } from '../../components/schemas'

export const DataModel = {
  getDataDivisionsGroupedbypartyQuery: t.Object({
    SearchTerm: t.Optional(
      t.Union([
        t.String({ description: 'Divisions containing search term within title or number' }),
        t.Null(),
      ]),
    ),
    MemberId: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Divisions returning Member with Member ID voting records',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    IncludeWhenMemberWasTeller: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Divisions where member was a teller as well as if they actually voted',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    StartDate: t.Optional(
      t.Union([
        t.Date({
          description:
            'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
        }),
        t.Null(),
      ]),
    ),
    EndDate: t.Optional(
      t.Union([
        t.Date({
          description:
            'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
        }),
        t.Null(),
      ]),
    ),
    DivisionNumber: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    'TotalVotesCast.Comparator': t.Optional(
      t.UnionEnum(
        ['LessThan', 'LessThanOrEqualTo', 'EqualTo', 'GreaterThanOrEqualTo', 'GreaterThan'],
        { default: undefined },
      ),
    ),
    'TotalVotesCast.ValueToCompare': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'value to compare to with the operator provided',
      }),
    ),
    'Majority.Comparator': t.Optional(
      t.UnionEnum(
        ['LessThan', 'LessThanOrEqualTo', 'EqualTo', 'GreaterThanOrEqualTo', 'GreaterThan'],
        { default: undefined },
      ),
    ),
    'Majority.ValueToCompare': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'value to compare to with the operator provided',
      }),
    ),
  }),
  getDataDivisionsMembervotingQuery: t.Object({
    MemberId: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      description: 'Id number of a Member whose voting records are to be returned',
    }),
    SearchTerm: t.Optional(
      t.Union([
        t.String({ description: 'Divisions containing search term within title or number' }),
        t.Null(),
      ]),
    ),
    IncludeWhenMemberWasTeller: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Divisions where member was a teller as well as if they actually voted',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    StartDate: t.Optional(
      t.Union([
        t.Date({
          description:
            'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
        }),
        t.Null(),
      ]),
    ),
    EndDate: t.Optional(
      t.Union([
        t.Date({
          description:
            'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
        }),
        t.Null(),
      ]),
    ),
    DivisionNumber: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    'TotalVotesCast.Comparator': t.Optional(
      t.UnionEnum(
        ['LessThan', 'LessThanOrEqualTo', 'EqualTo', 'GreaterThanOrEqualTo', 'GreaterThan'],
        { default: undefined },
      ),
    ),
    'TotalVotesCast.ValueToCompare': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'value to compare to with the operator provided',
      }),
    ),
    'Majority.Comparator': t.Optional(
      t.UnionEnum(
        ['LessThan', 'LessThanOrEqualTo', 'EqualTo', 'GreaterThanOrEqualTo', 'GreaterThan'],
        { default: undefined },
      ),
    ),
    'Majority.ValueToCompare': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'value to compare to with the operator provided',
      }),
    ),
    skip: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of records to skip. Must be a positive integer. Default is 0',
        default: 0,
      }),
    ),
    take: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of records to return per page. Must be more than 0. Default is 25',
        default: 25,
      }),
    ),
  }),
  getDataDivisionsSearchQuery: t.Object({
    SearchTerm: t.Optional(
      t.Union([
        t.String({ description: 'Divisions containing search term within title or number' }),
        t.Null(),
      ]),
    ),
    MemberId: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Divisions returning Member with Member ID voting records',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    IncludeWhenMemberWasTeller: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Divisions where member was a teller as well as if they actually voted',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    StartDate: t.Optional(
      t.Union([
        t.Date({
          description:
            'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
        }),
        t.Null(),
      ]),
    ),
    EndDate: t.Optional(
      t.Union([
        t.Date({
          description:
            'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
        }),
        t.Null(),
      ]),
    ),
    DivisionNumber: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    'TotalVotesCast.Comparator': t.Optional(
      t.UnionEnum(
        ['LessThan', 'LessThanOrEqualTo', 'EqualTo', 'GreaterThanOrEqualTo', 'GreaterThan'],
        { default: undefined },
      ),
    ),
    'TotalVotesCast.ValueToCompare': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'value to compare to with the operator provided',
      }),
    ),
    'Majority.Comparator': t.Optional(
      t.UnionEnum(
        ['LessThan', 'LessThanOrEqualTo', 'EqualTo', 'GreaterThanOrEqualTo', 'GreaterThan'],
        { default: undefined },
      ),
    ),
    'Majority.ValueToCompare': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'value to compare to with the operator provided',
      }),
    ),
    skip: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of records to skip. Must be a positive integer. Default is 0',
        default: 0,
      }),
    ),
    take: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of records to return per page. Must be more than 0. Default is 25',
        default: 25,
      }),
    ),
  }),
  getDataDivisionsSearchResponse200: t.Array(DivisionViewModelSchema),
  getDataDivisionsSearchTotalResultsQuery: t.Object({
    SearchTerm: t.Optional(
      t.Union([
        t.String({ description: 'Divisions containing search term within title or number' }),
        t.Null(),
      ]),
    ),
    MemberId: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Divisions returning Member with Member ID voting records',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    IncludeWhenMemberWasTeller: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Divisions where member was a teller as well as if they actually voted',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    StartDate: t.Optional(
      t.Union([
        t.Date({
          description:
            'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
        }),
        t.Null(),
      ]),
    ),
    EndDate: t.Optional(
      t.Union([
        t.Date({
          description:
            'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
        }),
        t.Null(),
      ]),
    ),
    DivisionNumber: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    'TotalVotesCast.Comparator': t.Optional(
      t.UnionEnum(
        ['LessThan', 'LessThanOrEqualTo', 'EqualTo', 'GreaterThanOrEqualTo', 'GreaterThan'],
        { default: undefined },
      ),
    ),
    'TotalVotesCast.ValueToCompare': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'value to compare to with the operator provided',
      }),
    ),
    'Majority.Comparator': t.Optional(
      t.UnionEnum(
        ['LessThan', 'LessThanOrEqualTo', 'EqualTo', 'GreaterThanOrEqualTo', 'GreaterThan'],
        { default: undefined },
      ),
    ),
    'Majority.ValueToCompare': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'value to compare to with the operator provided',
      }),
    ),
  }),
  getDataDivisionsSearchTotalResultsResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  getDataDivisionsByDivisionIdParams: t.Object({
    divisionId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Division with ID specified',
    }),
  }),
} as const

export type DataModel = { [k in keyof typeof DataModel]: UnwrapSchema<(typeof DataModel)[k]> }
