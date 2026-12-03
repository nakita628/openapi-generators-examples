import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ComparatorsSchema,
  DivisionGroupByPartyViewModelSchema,
  DivisionViewModelSchema,
  MemberVotingRecordViewModelSchema,
} from '../components'

export const dataHandler = new Hono()
  .get(
    '/data/Divisions/groupedbyparty',
    describeRoute({
      description: 'Get a list of Divisions which contain grouped by party',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DivisionGroupByPartyViewModelSchema) },
            'text/json': { schema: resolver(DivisionGroupByPartyViewModelSchema) },
            'text/plain': { schema: resolver(DivisionGroupByPartyViewModelSchema) },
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
      z.object({
        SearchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Divisions containing search term within title or number' })
          .exactOptional(),
        MemberId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Divisions returning Member with Member ID voting records' }),
          )
          .exactOptional(),
        IncludeWhenMemberWasTeller: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Divisions where member was a teller as well as if they actually voted',
              }),
          )
          .exactOptional(),
        StartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        EndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        DivisionNumber: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
              }),
          )
          .exactOptional(),
        'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
        'TotalVotesCast.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        'Majority.Comparator': ComparatorsSchema.exactOptional(),
        'Majority.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(MemberVotingRecordViewModelSchema) },
            'text/json': { schema: resolver(MemberVotingRecordViewModelSchema) },
            'text/plain': { schema: resolver(MemberVotingRecordViewModelSchema) },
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
      z.object({
        MemberId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(2147483647),
          )
          .meta({ description: 'Id number of a Member whose voting records are to be returned' }),
        SearchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Divisions containing search term within title or number' })
          .exactOptional(),
        IncludeWhenMemberWasTeller: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Divisions where member was a teller as well as if they actually voted',
              }),
          )
          .exactOptional(),
        StartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        EndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        DivisionNumber: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
              }),
          )
          .exactOptional(),
        'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
        'TotalVotesCast.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        'Majority.Comparator': ComparatorsSchema.exactOptional(),
        'Majority.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .meta({
            description: 'The number of records to skip. Must be a positive integer. Default is 0',
          })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .meta({
            description:
              'The number of records to return per page. Must be more than 0. Default is 25',
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.array(DivisionViewModelSchema)) },
            'text/json': { schema: resolver(z.array(DivisionViewModelSchema)) },
            'text/plain': { schema: resolver(z.array(DivisionViewModelSchema)) },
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
      z.object({
        SearchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Divisions containing search term within title or number' })
          .exactOptional(),
        MemberId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Divisions returning Member with Member ID voting records' }),
          )
          .exactOptional(),
        IncludeWhenMemberWasTeller: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Divisions where member was a teller as well as if they actually voted',
              }),
          )
          .exactOptional(),
        StartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        EndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        DivisionNumber: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
              }),
          )
          .exactOptional(),
        'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
        'TotalVotesCast.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        'Majority.Comparator': ComparatorsSchema.exactOptional(),
        'Majority.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .meta({
            description: 'The number of records to skip. Must be a positive integer. Default is 0',
          })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .meta({
            description:
              'The number of records to return per page. Must be more than 0. Default is 25',
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/plain': { schema: resolver(z.int32()) },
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
      z.object({
        SearchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Divisions containing search term within title or number' })
          .exactOptional(),
        MemberId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Divisions returning Member with Member ID voting records' }),
          )
          .exactOptional(),
        IncludeWhenMemberWasTeller: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Divisions where member was a teller as well as if they actually voted',
              }),
          )
          .exactOptional(),
        StartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        EndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
          })
          .exactOptional(),
        DivisionNumber: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
              }),
          )
          .exactOptional(),
        'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
        'TotalVotesCast.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
        'Majority.Comparator': ComparatorsSchema.exactOptional(),
        'Majority.ValueToCompare': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'value to compare to with the operator provided' })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(DivisionViewModelSchema) },
            'text/json': { schema: resolver(DivisionViewModelSchema) },
            'text/plain': { schema: resolver(DivisionViewModelSchema) },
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
      z.object({
        divisionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Division with ID specified' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
