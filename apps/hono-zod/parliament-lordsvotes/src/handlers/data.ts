import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ComparatorsSchema } from '../components'

export const dataHandler = new Hono()
  .get(
    '/data/Divisions/groupedbyparty',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
