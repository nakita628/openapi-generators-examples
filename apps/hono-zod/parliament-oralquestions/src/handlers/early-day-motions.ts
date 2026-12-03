import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const earlyDayMotionsHandler = new Hono().get(
  '/EarlyDayMotions/list',
  sValidator(
    'query',
    z.object({
      'parameters.edmIds': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      'parameters.uINWithAmendmentSuffix': z.string().exactOptional(),
      'parameters.searchTerm': z.string().exactOptional(),
      'parameters.currentStatusDateStart': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.currentStatusDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.isPrayer': z.stringbool().exactOptional(),
      'parameters.memberId': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'parameters.includeSponsoredByMember': z.stringbool().exactOptional(),
      'parameters.tabledStartDate': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.tabledEndDate': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.statuses': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['Published', 'Withdrawn'])),
        )
        .exactOptional(),
      'parameters.orderBy': z
        .enum([
          'DateTabledAsc',
          'DateTabledDesc',
          'TitleAsc',
          'TitleDesc',
          'SignatureCountAsc',
          'SignatureCountDesc',
        ])
        .exactOptional(),
      'parameters.skip': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'parameters.take': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
