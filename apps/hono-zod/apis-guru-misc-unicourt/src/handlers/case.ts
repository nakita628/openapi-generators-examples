import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const caseHandler = new Hono()
  .get('/case/:caseId', sValidator('param', z.object({ caseId: z.string().length(18) })), (c) => { throw new Error('Not implemented') })
  .get(
    '/case/:caseId/attorneys',
    sValidator('param', z.object({ caseId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        isVisible: z.stringbool().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/docketEntries',
    sValidator('param', z.object({ caseId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        docketNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sortBy: z.enum(['latest to oldest', 'oldest to latest']).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/docketEntries/primaryDocuments',
    sValidator(
      'param',
      z.object({
        caseId: z
          .string()
          .length(18)
          .meta({ examples: ['CASEgued96d541f794'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        docketNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        inLibrary: z.stringbool().exactOptional(),
        afterFirstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        libraryDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/docketEntries/secondaryDocuments',
    sValidator('param', z.object({ caseId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        docketNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        inLibrary: z.stringbool().exactOptional(),
        afterFirstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        libraryDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/documents',
    sValidator('param', z.object({ caseId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        inLibrary: z.stringbool().exactOptional(),
        afterFirstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        libraryDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        firstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        sortBy: z.enum(['latest to oldest', 'oldest to latest']).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/hearings',
    sValidator('param', z.object({ caseId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        sortBy: z.enum(['latest to oldest', 'oldest to latest']).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/judges',
    sValidator('param', z.object({ caseId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        isVisible: z.stringbool().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/parties',
    sValidator('param', z.object({ caseId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        isVisible: z.stringbool().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        partyRoleId: z.string().length(18).exactOptional(),
        partyRoleGroupId: z.string().length(18).exactOptional(),
        attorneyRepresentationTypeId: z.string().length(18).exactOptional(),
        partyClassificationType: z.enum(['INDIVIDUAL', 'COMPANY', 'OTHER']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/relatedCases',
    sValidator('param', z.object({ caseId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
