import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const providersHandler = new Hono()
  .get(
    '/providers',
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/applicationsets/:applicationSetId',
    sValidator('param', z.object({ applicationSetId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/applicationsets/:applicationSetId',
    sValidator('param', z.object({ applicationSetId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/authorizationsets/:authorizationsetid',
    sValidator('param', z.object({ authorizationsetid: z.string() })),
    sValidator('query', z.object({ authorizationSetId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/emailidentities/:emailIdentityId',
    sValidator('param', z.object({ emailIdentityId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/emailidentities/:emailIdentityId/sendtestemail',
    sValidator('param', z.object({ emailIdentityId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers',
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/announcements',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.object({
          action: z
            .literal('markAsRead')
            .meta({ description: 'The action to perform on the announcement', readOnly: false }),
          id: z
            .uuid()
            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .meta({
              description: 'The unique identifier of an object (GUID/UUID)',
              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
              readOnly: false,
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/benefitinkindtypes/:benefitInKindTypeId',
    sValidator('param', z.object({ benefitInKindTypeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/benefitinkindtypes/:benefitInKindTypeId',
    sValidator('param', z.object({ benefitInKindTypeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/benefitinkindtypes/:benefitInKindTypeId',
    sValidator('param', z.object({ benefitInKindTypeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/conceptemployees/import/:payrollAdministrationId',
    sValidator('param', z.object({ payrollAdministrationId: z.string() })),
    sValidator('query', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator('form', z.file()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/metadata/payrollAdministration/:payrollAdministrationId/payScale/:payscaleKey/paygrade/:paygradeKey',
    sValidator(
      'param',
      z.object({
        payrollAdministrationId: z.uuid(),
        payscaleKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        paygradeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        date: z.iso.date().exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/minimized/:conceptEmployeeId',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/conceptemployees/minimized/:conceptEmployeeId',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/conceptemployees/:conceptEmployeeId',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/assessment/initiate',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/citizenservicenumber',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/conceptemployees/:conceptEmployeeId/citizenservicenumber',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/conceptemployees/:conceptEmployeeId/convertToEmployee',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
        'x-validateonly': z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/audittrail',
    sValidator('param', z.object({ documentId: z.string(), conceptEmployeeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature/initiate',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature/report',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documenttemplates/:documentId/generatedocument',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documenttemplates/:documentId/generatedocument/preview',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/dossier"',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId/dossier"',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/preboardingtrajectory',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/conceptemployees/:conceptEmployeeId/preboardingtrajectory',
    sValidator('param', z.object({ conceptEmployeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/selfservice',
    sValidator('param', z.object({ conceptEmployeeId: z.string() })),
    sValidator(
      'query',
      z.object({
        employeeId: z.uuid(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/contractcodes/:contractCodeId',
    sValidator('param', z.object({ contractCodeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/contractcodes/:contractCodeId',
    sValidator('param', z.object({ contractCodeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/contractcodes/:contractCodeId',
    sValidator('param', z.object({ contractCodeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/customfields/:customFieldId',
    sValidator('param', z.object({ customFieldId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/customfields/:customFieldId',
    sValidator('param', z.object({ customFieldId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/customfields/:customFieldId',
    sValidator('param', z.object({ customFieldId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/customholidays/:customHolidayId',
    sValidator('param', z.object({ customHolidayId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/customholidays/:customHolidayId',
    sValidator('param', z.object({ customHolidayId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/customholidays/:customHolidayId',
    sValidator('param', z.object({ customHolidayId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/departments/:departmentId',
    sValidator('param', z.object({ departmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/departments/:departmentId',
    sValidator('param', z.object({ departmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/educationfurtherindications/:educationFurtherIndicationId',
    sValidator('param', z.object({ educationFurtherIndicationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/educationfurtherindications/:educationFurtherIndicationId',
    sValidator('param', z.object({ educationFurtherIndicationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/educationfurtherindications/:educationFurtherIndicationId',
    sValidator('param', z.object({ educationFurtherIndicationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/educationtypes/:educationTypeId',
    sValidator('param', z.object({ educationTypeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/educationtypes/:educationTypeId',
    sValidator('param', z.object({ educationTypeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/educationtypes/:educationTypeId',
    sValidator('param', z.object({ educationTypeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/emailidentities/:emailIdentityId',
    sValidator('param', z.object({ emailIdentityId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/emailidentities/:emailIdentityId/sendtestemail',
    sValidator('param', z.object({ emailIdentityId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/absencecontactHistory/:absencecontactHistoryId',
    sValidator('param', z.object({ absencecontactHistoryId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/absences/absencecontactHistory/:absencecontactHistoryId',
    sValidator('param', z.object({ absencecontactHistoryId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/absences/absencecontactHistory/:absencecontactHistoryId',
    sValidator('param', z.object({ absencecontactHistoryId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/absenceprogress/:absenceProgressId',
    sValidator('param', z.object({ absenceProgressId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/absences/absenceprogress/:absenceProgressId',
    sValidator('param', z.object({ absenceProgressId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/absences/absenceprogress/:absenceProgressId',
    sValidator('param', z.object({ absenceProgressId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/:absenceId',
    sValidator('param', z.object({ absenceId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/absences/:absenceId',
    sValidator('param', z.object({ absenceId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/absences/:absenceId',
    sValidator('param', z.object({ absenceId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/:absenceId/absencecontactHistory',
    sValidator('param', z.object({ absenceId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/absences/:absenceId/absencecontactHistory',
    sValidator('param', z.object({ absenceId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/absences/:absenceId/absenceprogress',
    sValidator('param', z.object({ absenceId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/absences/:absenceId/absenceprogress',
    sValidator('param', z.object({ absenceId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/absences/:absenceId/closeabsence',
    sValidator('param', z.object({ absenceId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/absences/:absenceId/reopenabsence',
    sValidator('param', z.object({ absenceId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/children/:childId',
    sValidator('param', z.object({ childId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/children/:childId',
    sValidator('param', z.object({ childId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/children/:childId',
    sValidator('param', z.object({ childId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/contacts/:contactId',
    sValidator('param', z.object({ contactId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/contacts/:contactId',
    sValidator('param', z.object({ contactId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/contacts/:contactId',
    sValidator('param', z.object({ contactId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/customfields/:employeeCustomFieldId',
    sValidator('param', z.object({ employeeCustomFieldId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/customfields/:employeeCustomFieldId',
    sValidator('param', z.object({ employeeCustomFieldId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/customfields/:employeeCustomFieldId',
    sValidator('param', z.object({ employeeCustomFieldId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/educations/:employeeEducationId',
    sValidator('param', z.object({ employeeEducationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/educations/:employeeEducationId',
    sValidator('param', z.object({ employeeEducationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/educations/:employeeEducationId',
    sValidator('param', z.object({ employeeEducationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/WageProposals',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/abpfunds/:abpFundId',
    sValidator('param', z.object({ abpFundId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/abpfunds/:abpFundId',
    sValidator('param', z.object({ abpFundId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/abpfunds/:abpFundId',
    sValidator('param', z.object({ abpFundId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/attachmentsofearnings/:attachmentOfEarningsId',
    sValidator('param', z.object({ attachmentOfEarningsId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/attachmentsofearnings/:attachmentOfEarningsId',
    sValidator('param', z.object({ attachmentOfEarningsId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/attachmentsofearnings/:attachmentOfEarningsId',
    sValidator('param', z.object({ attachmentOfEarningsId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/basesforcalculation/:baseforcalculationId',
    sValidator('param', z.object({ baseforcalculationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/basesforcalculation/:baseforcalculationId',
    sValidator('param', z.object({ baseforcalculationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/basesforcalculation/:baseforcalculationId',
    sValidator('param', z.object({ baseforcalculationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/basesforemploymentfundcalculation/:baseforemploymentfundcalculationId',
    sValidator('param', z.object({ baseforemploymentfundcalculationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/basesforemploymentfundcalculation/:baseforemploymentfundcalculationId',
    sValidator('param', z.object({ baseforemploymentfundcalculationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/basesforemploymentfundcalculation/:baseforemploymentfundcalculationId',
    sValidator('param', z.object({ baseforemploymentfundcalculationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/benefitsAndDeductions/:benefitsanddeductionsId',
    sValidator('param', z.object({ benefitsanddeductionsId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/benefitsAndDeductions/:benefitsanddeductionsId',
    sValidator('param', z.object({ benefitsanddeductionsId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/benefitsAndDeductions/:benefitsanddeductionsId',
    sValidator('param', z.object({ benefitsanddeductionsId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/benefitsinkind/:benefitInKindId',
    sValidator('param', z.object({ benefitInKindId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/benefitsinkind/:benefitInKindId',
    sValidator('param', z.object({ benefitInKindId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/benefitsinkind/:benefitInKindId',
    sValidator('param', z.object({ benefitInKindId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/companycars/:companyCarId',
    sValidator('param', z.object({ companyCarId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/companycars/:companyCarId',
    sValidator('param', z.object({ companyCarId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/companycars/:companyCarId',
    sValidator('param', z.object({ companyCarId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/costperhour/:costperhourId',
    sValidator('param', z.object({ costperhourId: z.string() })),
    sValidator('query', z.object({ costPerHourId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/costperhour/:costperhourId',
    sValidator('param', z.object({ costperhourId: z.string() })),
    sValidator('query', z.object({ costPerHourId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/costperhour/:costperhourId',
    sValidator('param', z.object({ costperhourId: z.string() })),
    sValidator('query', z.object({ costPerHourId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/customfields/:employmentCustomFieldId',
    sValidator('param', z.object({ employmentCustomFieldId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/customfields/:employmentCustomFieldId',
    sValidator('param', z.object({ employmentCustomFieldId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/customfields/:employmentCustomFieldId',
    sValidator('param', z.object({ employmentCustomFieldId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/customnotifications/:customNotificationId',
    sValidator('param', z.object({ customNotificationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/customnotifications/:customNotificationId',
    sValidator('param', z.object({ customNotificationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/customnotifications/:customNotificationId',
    sValidator('param', z.object({ customNotificationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/declarations/process',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/declarations/review',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/declarations/:declarationId',
    sValidator('param', z.object({ declarationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/declarations/:declarationId/attachment',
    sValidator('param', z.object({ declarationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/declarations/:declarationId/audittrail',
    sValidator('param', z.object({ declarationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/deviatingawfcontributions/:deviatingAwfContributionId',
    sValidator('param', z.object({ deviatingAwfContributionId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/deviatingawfcontributions/:deviatingAwfContributionId',
    sValidator('param', z.object({ deviatingAwfContributionId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/deviatingawfcontributions/:deviatingAwfContributionId',
    sValidator('param', z.object({ deviatingAwfContributionId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/deviatinghourlywages/:deviatingHourlyWageId',
    sValidator('param', z.object({ deviatingHourlyWageId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/deviatinghourlywages/:deviatingHourlyWageId',
    sValidator('param', z.object({ deviatingHourlyWageId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/deviatinghourlywages/:deviatingHourlyWageId',
    sValidator('param', z.object({ deviatingHourlyWageId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/employmentfunds/:employmentFundId',
    sValidator('param', z.object({ employmentFundId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/employmentfunds/:employmentFundId',
    sValidator('param', z.object({ employmentFundId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/employmentfunds/:employmentFundId',
    sValidator('param', z.object({ employmentFundId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/fiscalcompanycars/:fiscalCompanyCarId',
    sValidator('param', z.object({ fiscalCompanyCarId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/fiscalcompanycars/:fiscalCompanyCarId',
    sValidator('param', z.object({ fiscalCompanyCarId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/fiscalcompanycars/:fiscalCompanyCarId',
    sValidator('param', z.object({ fiscalCompanyCarId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/fiscalproperties/:fiscalPropertiesId',
    sValidator('param', z.object({ fiscalPropertiesId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/fiscalproperties/:fiscalPropertiesId',
    sValidator('param', z.object({ fiscalPropertiesId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/fiscalproperties/:fiscalPropertiesId',
    sValidator('param', z.object({ fiscalPropertiesId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/:healthcareInsuranceActConfigurationId',
    sValidator('param', z.object({ healthcareInsuranceActConfigurationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/:healthcareInsuranceActConfigurationId',
    sValidator('param', z.object({ healthcareInsuranceActConfigurationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/:healthcareInsuranceActConfigurationId',
    sValidator('param', z.object({ healthcareInsuranceActConfigurationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/journalallocations/:journalAllocationId',
    sValidator('param', z.object({ journalAllocationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/journalallocations/:journalAllocationId',
    sValidator('param', z.object({ journalAllocationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/journalallocations/:journalAllocationId',
    sValidator('param', z.object({ journalAllocationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/leave/:leaveId',
    sValidator('param', z.object({ leaveId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/leave/:leaveId',
    sValidator('param', z.object({ leaveId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/leave/:leaveId',
    sValidator('param', z.object({ leaveId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/leave/:leaveId/metadata',
    sValidator('param', z.object({ leaveId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/leaverequests',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/leaverequests/:leaveRequestId',
    sValidator('param', z.object({ leaveRequestId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/leaverequests/:leaveRequestId',
    sValidator('param', z.object({ leaveRequestId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/notes/:noteId',
    sValidator('param', z.object({ noteId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/notes/:noteId',
    sValidator('param', z.object({ noteId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/notes/:noteId',
    sValidator('param', z.object({ noteId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/organizationalentities/:organizationalEntityId',
    sValidator('param', z.object({ organizationalEntityId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/organizationalentities/:organizationalEntityId',
    sValidator('param', z.object({ organizationalEntityId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/organizationalentities/:organizationalEntityId',
    sValidator('param', z.object({ organizationalEntityId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/otherPayrollVariables/:otherPayrollVariablesId',
    sValidator('param', z.object({ otherPayrollVariablesId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/otherPayrollVariables/:otherPayrollVariablesId',
    sValidator('param', z.object({ otherPayrollVariablesId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/otherPayrollVariables/:otherPayrollVariablesId',
    sValidator('param', z.object({ otherPayrollVariablesId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/paymentinformationnonsepa/:paymentInformationNonSepaId',
    sValidator('param', z.object({ paymentInformationNonSepaId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/paymentinformationnonsepa/:paymentInformationNonSepaId',
    sValidator('param', z.object({ paymentInformationNonSepaId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/paymentinformationnonsepa/:paymentInformationNonSepaId',
    sValidator('param', z.object({ paymentInformationNonSepaId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/paymentinformationsepa/:paymentInformationSepaId',
    sValidator('param', z.object({ paymentInformationSepaId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/paymentinformationsepa/:paymentInformationSepaId',
    sValidator('param', z.object({ paymentInformationSepaId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/paymentinformationsepa/:paymentInformationSepaId',
    sValidator('param', z.object({ paymentInformationSepaId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/:paymentInformationSepaSeparatePaymentId',
    sValidator('param', z.object({ paymentInformationSepaSeparatePaymentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/:paymentInformationSepaSeparatePaymentId',
    sValidator('param', z.object({ paymentInformationSepaSeparatePaymentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/:paymentInformationSepaSeparatePaymentId',
    sValidator('param', z.object({ paymentInformationSepaSeparatePaymentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/payrollperioddata/:payrollperioddataId',
    sValidator('param', z.object({ payrollperioddataId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/payrollperioddata/:payrollperioddataId',
    sValidator('param', z.object({ payrollperioddataId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/payrollperioddata/:payrollperioddataId',
    sValidator('param', z.object({ payrollperioddataId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/pensionbenefits/:pensionBenefitId',
    sValidator('param', z.object({ pensionBenefitId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/pensionbenefits/:pensionBenefitId',
    sValidator('param', z.object({ pensionBenefitId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/pensionbenefits/:pensionBenefitId',
    sValidator('param', z.object({ pensionBenefitId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/protectedearnings/:protectedEarningsId',
    sValidator('param', z.object({ protectedEarningsId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/protectedearnings/:protectedEarningsId',
    sValidator('param', z.object({ protectedEarningsId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/protectedearnings/:protectedEarningsId',
    sValidator('param', z.object({ protectedEarningsId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/socialsecuritybenefits/:socialSecurityBenefitId',
    sValidator('param', z.object({ socialSecurityBenefitId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/socialsecuritybenefits/:socialSecurityBenefitId',
    sValidator('param', z.object({ socialSecurityBenefitId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/socialsecuritybenefits/:socialSecurityBenefitId',
    sValidator('param', z.object({ socialSecurityBenefitId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/socialsecurityconfigurations/:socialSecurityConfigurationId',
    sValidator('param', z.object({ socialSecurityConfigurationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/socialsecurityconfigurations/:socialSecurityConfigurationId',
    sValidator('param', z.object({ socialSecurityConfigurationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/socialsecurityconfigurations/:socialSecurityConfigurationId',
    sValidator('param', z.object({ socialSecurityConfigurationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/wachtgeld/:wachtegeldenId',
    sValidator('param', z.object({ wachtegeldenId: z.string() })),
    sValidator('query', z.object({ wachtgeldId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/wachtgeld/:wachtegeldenId',
    sValidator('param', z.object({ wachtegeldenId: z.string() })),
    sValidator('query', z.object({ wachtgeldId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/wachtgeld/:wachtegeldenId',
    sValidator('param', z.object({ wachtegeldenId: z.string() })),
    sValidator('query', z.object({ wachtgeldId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/wages/:wageId',
    sValidator('param', z.object({ wageId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/wages/:wageId',
    sValidator('param', z.object({ wageId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/wages/:wageId',
    sValidator('param', z.object({ wageId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/workinghours/:workinghoursId',
    sValidator('param', z.object({ workinghoursId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/workinghours/:workinghoursId',
    sValidator('param', z.object({ workinghoursId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/workinghours/:workinghoursId',
    sValidator('param', z.object({ workinghoursId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/:employmentId',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/abpfunds',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/abpfunds',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/attachmentsofearnings',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/attachmentsofearnings',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/basesforcalculation',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/basesforcalculation',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/basesforemploymentfundcalculation',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/basesforemploymentfundcalculation',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/benefitsInKind',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/benefitsInKind',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/benefitsanddeductions',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/benefitsanddeductions',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/companycars',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/companycars',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/correctstartdate',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/costperhour',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        includeEstimation: z.stringbool().exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/costperhour',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/customfields',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/customfields',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/customnotifications',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/customnotifications',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/declarations',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/deviatingawfcontributions',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/deviatingawfcontributions',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/deviatinghourlywages',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/deviatinghourlywages',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documents',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId',
    sValidator('param', z.object({ employmentId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId',
    sValidator('param', z.object({ employmentId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId',
    sValidator('param', z.object({ employmentId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/audittrail',
    sValidator('param', z.object({ documentId: z.string(), employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature',
    sValidator('param', z.object({ employmentId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature',
    sValidator('param', z.object({ employmentId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature/initiate',
    sValidator('param', z.object({ employmentId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature/report',
    sValidator('param', z.object({ employmentId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documenttemplates/:documentId/generatedocument',
    sValidator('param', z.object({ employmentId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documenttemplates/:documentId/generatedocument/preview',
    sValidator('param', z.object({ employmentId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/employeeprofile',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/employmentfunds',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/employmentfunds',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/fiscalcompanycars',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/fiscalcompanycars',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/fiscalproperties',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/fiscalproperties',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/healthcareinsuranceactconfigurations',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/healthcareinsuranceactconfigurations',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/journalallocations',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/journalallocations',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/leave',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/defaults',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/metadata',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/overview/:year',
    sValidator(
      'param',
      z.object({
        employmentId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/proposedleavehours',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        startDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2022-08-01'] })
          .exactOptional(),
        endDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2022-08-07'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leavebalances',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leavepolicies',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/leavepolicies',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.object({
          action: z
            .enum(['link', 'unlink'])
            .meta({ description: 'The action to perform.', readOnly: false }),
          id: z
            .uuid()
            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .meta({
              description: 'The unique identifier (GUID/UUID) of the leave policy',
              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
              readOnly: false,
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leaverequests',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/notes',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/notes',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/organizationalentities',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/organizationalentities',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/otherPayrollVariables',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/otherPayrollVariables',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/paymentinformationnonsepa',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/paymentinformationnonsepa',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepa',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepa',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepaseparatepayments',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepaseparatepayments',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payrollSimulatorData',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payrollperioddata',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/payrollperioddata',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/payrollperioddata',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payrollperiodresults/year/:year',
    sValidator(
      'param',
      z.object({
        employmentId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips/summary/:payrollPeriodId',
    sValidator('param', z.object({ employmentId: z.uuid(), payrollPeriodId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips/:payrollrunId',
    sValidator('param', z.object({ employmentId: z.uuid(), payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips/:year',
    sValidator(
      'param',
      z.object({
        employmentId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/pensionbenefits',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/pensionbenefits',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/protectedearnings',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/protectedearnings',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/reinstate',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/socialsecuritybenefits',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/socialsecuritybenefits',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/socialsecurityconfigurations',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/socialsecurityconfigurations',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/terminate',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/transitioncompensation',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/transitioncompensation/calculate',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/transitioncompensation/calculate/defaults',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/wachtgeld',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wachtgeld',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wageprojection',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wageprojection/basedOnDefaultClaConfiguration',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/wages',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wages',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/wagesheet/:year',
    sValidator(
      'param',
      z.object({
        employmentId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/workinghours',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/workinghours',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/yearendstatements',
    sValidator('param', z.object({ employmentId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/yearendstatements/:year',
    sValidator(
      'param',
      z.object({
        employmentId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/notes/:noteId',
    sValidator('param', z.object({ noteId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/notes/:noteId',
    sValidator('param', z.object({ noteId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/notes/:noteId',
    sValidator('param', z.object({ noteId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/partners/:partnerId',
    sValidator('param', z.object({ partnerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/partners/:partnerId',
    sValidator('param', z.object({ partnerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/partners/:partnerId',
    sValidator('param', z.object({ partnerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/selfservice',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/:employeeId',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/absences',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/absences',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/absences/overview',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        startDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-01'] }),
        endDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-31'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/benifyurl',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/changeaddressrequest',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/changecontactinformationrequest',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/children',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/children',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/citizenservicenumber',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/employees/:employeeId/citizenservicenumber',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/contacts',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/contacts',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/customfields',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/customfields',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/educations',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/educations',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/employments',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/employments',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/notes',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/notes',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/occupationaldisabilities',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/partners',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/partners',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/photo',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/employees/:employeeId/photo',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/employees/:employeeId/photo',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/photo/:version',
    sValidator('param', z.object({ employeeId: z.uuid(), version: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/employees/:employeeId/revokeEmployeeSelfServiceAccess',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/employees/:employeeId/selfservice',
    sValidator('param', z.object({ employeeId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/functions/:functionId',
    sValidator('param', z.object({ functionId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/functions/:functionId',
    sValidator('param', z.object({ functionId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/lastmodifiedversionnumbers',
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/agebasedleave/:ageBasedLeaveId',
    sValidator('param', z.object({ ageBasedLeaveId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/leavePolicies/agebasedleave/:ageBasedLeaveId',
    sValidator('param', z.object({ ageBasedLeaveId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/leavePolicies/agebasedleave/:ageBasedLeaveId',
    sValidator('param', z.object({ ageBasedLeaveId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/wagebasedleave/:wageBasedLeaveId',
    sValidator('param', z.object({ wageBasedLeaveId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/leavePolicies/wagebasedleave/:wageBasedLeaveId',
    sValidator('param', z.object({ wageBasedLeaveId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/leavePolicies/wagebasedleave/:wageBasedLeaveId',
    sValidator('param', z.object({ wageBasedLeaveId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/yearsofservicebasedleave/:yearsOfServiceBasedLeaveId',
    sValidator('param', z.object({ yearsOfServiceBasedLeaveId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/leavePolicies/yearsofservicebasedleave/:yearsOfServiceBasedLeaveId',
    sValidator('param', z.object({ yearsOfServiceBasedLeaveId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/leavePolicies/yearsofservicebasedleave/:yearsOfServiceBasedLeaveId',
    sValidator('param', z.object({ yearsOfServiceBasedLeaveId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/leavePolicies/:leavePolicyId',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/leavePolicies/:leavePolicyId',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId/agebasedleave',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/leavePolicies/:leavePolicyId/agebasedleave',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId/wagebasedleave',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/leavePolicies/:leavePolicyId/wagebasedleave',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId/yearsofservicebasedleave',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/leavePolicies/:leavePolicyId/yearsofservicebasedleave',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/leavepolicies/:leavePolicyId/employments',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/leavepolicies/:leavePolicyId/employments',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.object({
          action: z
            .enum(['link', 'unlink'])
            .meta({ description: 'The action to perform.', readOnly: false }),
          id: z
            .uuid()
            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .meta({
              description: 'The unique identifier (GUID/UUID) of the employment',
              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
              readOnly: false,
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/minimized',
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/notes/:noteId',
    sValidator('param', z.object({ noteId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/notes/:noteId',
    sValidator('param', z.object({ noteId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/notes/:noteId',
    sValidator('param', z.object({ noteId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/notifications',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.object({
          action: z
            .literal('markAsRead')
            .meta({ description: 'The action to perform on the notification', readOnly: false }),
          id: z
            .uuid()
            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .meta({
              description: 'The unique identifier of an object (GUID/UUID)',
              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
              readOnly: false,
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrollAdministrations/:payrollAdministrationId/mdvNotifications',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId',
    sValidator('param', z.object({ apgPensionDeclarationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId',
    sValidator('param', z.object({ apgPensionDeclarationId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator(
      'json',
      z
        .looseObject({
          action: z
            .enum(['confirm', 'cancel'])
            .meta({
              description: 'The action to perform on the apg pensiondeclaration',
              readOnly: false,
            }),
        })
        .refine((val) => ['id'].every((key) => key in val)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId/message',
    sValidator('param', z.object({ apgPensionDeclarationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId/overview',
    sValidator('param', z.object({ apgPensionDeclarationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId',
    sValidator('param', z.object({ journalrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId',
    sValidator('param', z.object({ journalrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/download',
    sValidator('param', z.object({ journalrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/errors',
    sValidator('param', z.object({ journalrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/exportAuditTrail',
    sValidator('param', z.object({ journalrunId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/results',
    sValidator('param', z.object({ journalrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/runoverview',
    sValidator('param', z.object({ journalrunId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        reportJournalNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportVoucherNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportDescription: z.string().exactOptional(),
        reportYear: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportPeriodNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/runoverviewperemployment',
    sValidator('param', z.object({ journalrunId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        reportJournalNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportVoucherNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportDescription: z.string().exactOptional(),
        reportYear: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportPeriodNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/send',
    sValidator('param', z.object({ journalrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/payrollruns',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.object({
          action: z
            .enum(['confirm', 'cancel'])
            .meta({ description: 'The action to perform on the payroll run', readOnly: false }),
          id: z
            .uuid()
            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .meta({
              description: 'The unique identifier (GUID/UUID) of the payroll run.',
              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
              readOnly: false,
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/notes/:noteId',
    sValidator('param', z.object({ noteId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/payrolladministrations/payrollruns/notes/:noteId',
    sValidator('param', z.object({ noteId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/payrolladministrations/payrollruns/notes/:noteId',
    sValidator('param', z.object({ noteId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/sepafiles/:sepafileId',
    sValidator('param', z.object({ sepafileId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        paymentType: z.enum(['Other', 'Salary']).default('Salary').exactOptional(),
        batchBooking: z
          .enum(['BtchBookgExclude', 'BtchBookgTrue', 'BtchBookgFalse'])
          .default('BtchBookgExclude')
          .exactOptional(),
        requestedExecutionDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/BalanceSheet',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/defaultset',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/errorsandwarnings',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/journalentriesperdistributionunitoverviews',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/notes',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/notes',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/paymentoverviews',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/payrollcontrolregister',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/payslips',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/results',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/runoverviews',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/sepafiles',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/totalsepafile',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        paymentType: z.enum(['Other', 'Salary']).default('Salary').exactOptional(),
        batchBooking: z
          .enum(['BtchBookgExclude', 'BtchBookgTrue', 'BtchBookgFalse'])
          .default('BtchBookgExclude')
          .exactOptional(),
        requestedExecutionDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/undo',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/wagesheets',
    sValidator('param', z.object({ payrollrunId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/payrolltaxreturns',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.object({
          action: z
            .enum(['confirm', 'cancel'])
            .meta({
              description: 'The action to perform on the payroll tax return',
              readOnly: false,
            }),
          id: z
            .uuid()
            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .meta({
              description: 'The unique identifier of an object (GUID/UUID)',
              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
              readOnly: false,
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:messageReference',
    sValidator('param', z.object({ messageReference: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        action: z
          .enum(['confirm', 'cancel'])
          .meta({
            description: 'The action to perform on the payroll tax return',
            readOnly: false,
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:messageReference/sendresponsemessagebymessagereference',
    sValidator('param', z.object({ messageReference: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        responseMessageFile: z
          .string()
          .meta({
            description: 'base64 encoded xml file of the response message',
            examples: [
              'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iSVNPLTg4NTktMSI/Pgo8UmVzcG9uc2VtZXNzYWdlIHZlcnNpb249IjIwMDYuMSI+Cgk8SWRlbnRpZmljYXRpb24+CgkJPE1lc3NhZ2VJZD5BLWVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWQ+CgkJPFJlZmVyc1RvTWVzc2FnZUlkPlZTUDAwMTAwMTE4MzcyMkwwNDAwMDAwMTIwMTIzNDwvUmVmZXJzVG9NZXNzYWdlSWQ+CgkJPE1lc3NhZ2VJZEJkPmVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWRCZD4KCQk8RGF0dW1UaWpkT250dmFuZ3N0PjIwMjAtMDEtMThUMTY6MDY6MzlaPC9EYXR1bVRpamRPbnR2YW5nc3Q+CgkJPFJlc3BvbnNlVHlwZT5hY2tub3dsZWRnZW1lbnQ8L1Jlc3BvbnNlVHlwZT4KCTwvSWRlbnRpZmljYXRpb24+CjwvUmVzcG9uc2VtZXNzYWdlPgo',
            ],
            readOnly: false,
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId',
    sValidator('param', z.object({ payrolltaxreturnId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/ideal',
    sValidator('param', z.object({ payrolltaxreturnId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/idealPaymentStatus',
    sValidator('param', z.object({ payrolltaxreturnId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/message',
    sValidator('param', z.object({ payrolltaxreturnId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/overview',
    sValidator('param', z.object({ payrolltaxreturnId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/sendresponsemessage',
    sValidator('param', z.object({ payrolltaxreturnId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        responseMessageFile: z
          .string()
          .meta({
            description: 'base64 encoded xml file of the response message',
            examples: [
              'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iSVNPLTg4NTktMSI/Pgo8UmVzcG9uc2VtZXNzYWdlIHZlcnNpb249IjIwMDYuMSI+Cgk8SWRlbnRpZmljYXRpb24+CgkJPE1lc3NhZ2VJZD5BLWVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWQ+CgkJPFJlZmVyc1RvTWVzc2FnZUlkPlZTUDAwMTAwMTE4MzcyMkwwNDAwMDAwMTIwMTIzNDwvUmVmZXJzVG9NZXNzYWdlSWQ+CgkJPE1lc3NhZ2VJZEJkPmVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWRCZD4KCQk8RGF0dW1UaWpkT250dmFuZ3N0PjIwMjAtMDEtMThUMTY6MDY6MzlaPC9EYXR1bVRpamRPbnR2YW5nc3Q+CgkJPFJlc3BvbnNlVHlwZT5hY2tub3dsZWRnZW1lbnQ8L1Jlc3BvbnNlVHlwZT4KCTwvSWRlbnRpZmljYXRpb24+CjwvUmVzcG9uc2VtZXNzYWdlPgo',
            ],
            readOnly: false,
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/upapensiondeclarations/:upaPensionDeclarationId',
    sValidator('param', z.object({ upaPensionDeclarationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/payrolladministrations/upapensiondeclarations/:upaPensionDeclarationId',
    sValidator('param', z.object({ upaPensionDeclarationId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator(
      'json',
      z
        .looseObject({
          action: z
            .enum(['confirm', 'cancel'])
            .meta({
              description: 'The action to perform on the upa pensiondeclaration',
              readOnly: false,
            }),
        })
        .refine((val) => ['id'].every((key) => key in val)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/upapensiondeclarations/:upaPensionDeclarationId/message',
    sValidator('param', z.object({ upaPensionDeclarationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/accumulatedbasicjournalresultsreport',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        reportType: z.enum(['nonAggregated', 'aggregatedPerGeneralLedgerAccount']),
        groupingType: z.enum(['perPeriod', 'perDistributionUnit', 'perPeriodPerDistributionUnit']),
        startPeriod: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        endPeriod: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/pdf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/accumulationsandbalancesreport',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        reportType: z.enum([
          'baseForCalculationBalancesAtStartOfYear',
          'leaveBalancesAtStartOfYear',
          'leaveAccrualWithinYear',
        ]),
        reportYear: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        includeEmploymentsThatEndedBeforeStartOfTheYear: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/pdf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/annualpayrolltaxreturnreport',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        reportYear: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/annualwagesheetreport',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        reportYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        endPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/pdf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/apgpensiondeclarations',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/apgpensiondeclarations/initiate',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/attachmentsofearningsreport',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        reportYear: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/pdf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/auditTrail/PayrollPeriodData',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        startDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-01'] }),
        endDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-31'] }),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/availablepayrollcomponentsets',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/deviatingpremiumswab',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        reportYear: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/pdf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/employmentPayrollDataAuditTrail',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        startDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-01'] }),
        endDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-31'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/journalruns',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/journalruns/initiate',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollPeriodDataAuditTrail',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        startDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-01'] }),
        endDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-31'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollPeriods/:payrollPeriodId/payrollperioddata',
    sValidator(
      'param',
      z.object({
        payrollAdministrationId: z.uuid(),
        payrollPeriodId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        payslipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        payrollComponentSet: z.uuid().exactOptional(),
        payrollComponentCategory: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolladministrationsettingsreport',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        reportYear: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollcomponents/year/:year',
    sValidator(
      'param',
      z.object({
        payrollAdministrationId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/compare',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        payrollPeriodId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/initialise',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/minimized',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/:payrollPeriodId/payrollresults',
    sValidator(
      'param',
      z.object({
        payrollAdministrationId: z.uuid(),
        payrollPeriodId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        payrollComponents: z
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
          .meta({ examples: ['70,151,12'] })
          .exactOptional(),
        payrollComponentSet: z.uuid().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollprocessoverview',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        payrollPeriodIdStart: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        payrollPeriodIdEnd: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollruns',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollruns/initiate',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollruns/:periodId/initiationvalues',
    sValidator('param', z.object({ payrollAdministrationId: z.string(), periodId: z.string() })),
    sValidator(
      'query',
      z.object({
        payrollrunId: z.uuid(),
        payrollPeriodId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolltaxreturns',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolltaxreturns/initiate',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolltaxreturns/:payrolltaxreturnId/sepafile',
    sValidator(
      'param',
      z.object({ payrollAdministrationId: z.uuid(), payrolltaxreturnId: z.uuid() }),
    ),
    sValidator('query', z.object({ requestedExecutionDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/periodreadyforpayroll',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/upapensiondeclarations',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/upapensiondeclarations/initiate',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/yearendstatements',
    sValidator('param', z.object({ payrollAdministrationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/yearendstatements/:year',
    sValidator(
      'param',
      z.object({
        payrollAdministrationId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
      }),
    ),
    sValidator('query', z.object({ includeEmployeeSelfService: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/downloadrequests',
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/users/downloadrequests',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/downloadrequests/:downloadRequestId',
    sValidator('param', z.object({ downloadRequestId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/users/downloadrequests/:downloadRequestId',
    sValidator('param', z.object({ downloadRequestId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/downloadrequests/:downloadRequestId/file',
    sValidator('param', z.object({ downloadRequestId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:employerUserId/configuredexternaltenant',
    sValidator('param', z.object({ employerUserId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/users/:employerUserId/configuredexternaltenant',
    sValidator('param', z.object({ employerUserId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/users/:userId',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/users/:userId',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/users/:userId',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId/employers',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId/integrations',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/users/:userId/integrations/:applicationId',
    sValidator('param', z.object({ userId: z.uuid(), applicationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/users/:userId/integrations/:applicationId',
    sValidator('param', z.object({ userId: z.uuid(), applicationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId/integrations/:applicationId/logo',
    sValidator('param', z.object({ applicationId: z.uuid(), userId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/users/:userId/notificationsettings',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/users/:userId/notificationsettings',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/workflows/:workflowId',
    sValidator('param', z.object({ workflowId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/workflows/:workflowId',
    sValidator('param', z.object({ workflowId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/workflows/:workflowId/transition',
    sValidator('param', z.object({ workflowId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/workflowtriggermappings/:workflowTriggerMappingId',
    sValidator('param', z.object({ workflowTriggerMappingId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/workflowtriggermappings/:workflowTriggerMappingId',
    sValidator('param', z.object({ workflowTriggerMappingId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/workflowtriggermappings/:workflowTriggerMappingId',
    sValidator('param', z.object({ workflowTriggerMappingId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/actualorganizationalentities',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/actualwages',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/actualworkinghours',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/administrations',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/announcements',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/applications',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/applications/:applicationId/users',
    sValidator('param', z.object({ employerId: z.uuid(), applicationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/assessments',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/assignedworkflows',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/auditTrail/EmployeeData',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        startDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-01'] }),
        endDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-31'] }),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/authorizations',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/benefitinkindtypes',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/benefitinkindtypes',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/billableitems',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/conceptemployees',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/conceptemployees',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/conceptemployees/selfservice',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/contractcodes',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/contractcodes',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/customfields',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/customfields',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/customholidays',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/customholidays',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/dashboard',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/dashboardLicenses',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/dashboardLicenses',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/datanewbusinesstoken',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/departments',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/departments',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documents',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/documents',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documents/authorizations',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/documents/authorizations',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.object({
          canWrite: z
            .object({
              departmentManager: z
                .boolean()
                .meta({ examples: [false], readOnly: false })
                .exactOptional(),
              employee: z
                .boolean()
                .meta({ examples: [false], readOnly: false })
                .exactOptional(),
              employer: z
                .boolean()
                .meta({ examples: [false], readOnly: false })
                .exactOptional(),
              provider: z
                .boolean()
                .meta({ examples: [true], readOnly: false })
                .exactOptional(),
            })
            .meta({
              description: 'This object describes the authorization per category for each role.\n',
            })
            .exactOptional(),
          category: z
            .string()
            .meta({
              description: 'The category\n',
              examples: ['Arbeidsovereenkomst'],
              readOnly: false,
            })
            .exactOptional(),
          isAuthorizaionEditRestricted: z
            .boolean()
            .meta({
              description:
                'Indicates whether the authorizations of the category can be edited or not.\n',
              readOnly: true,
            })
            .exactOptional(),
          isTemplate: z
            .boolean()
            .meta({
              description: 'Indicates whether the category is a template.\n',
              readOnly: true,
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/documents/completedossier',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/documents/completedossier/initiate',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documents/:documentId',
    sValidator('param', z.object({ employerId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/documents/:documentId',
    sValidator('param', z.object({ employerId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/documents/:documentId',
    sValidator('param', z.object({ employerId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documents/:documentId/audittrail',
    sValidator('param', z.object({ documentId: z.string(), employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documenttemplates',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/documenttemplates',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/documenttemplates/:documentId',
    sValidator('param', z.object({ employerId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/documenttemplates/:documentId',
    sValidator('param', z.object({ employerId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/documenttemplates/:documentId',
    sValidator('param', z.object({ employerId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/documenttemplates/:documentId/generatedocuments',
    sValidator('param', z.object({ employerId: z.uuid(), documentId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/educationfurtherindications',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/educationfurtherindications',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/educationtypes',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/educationtypes',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/emailidentities',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/emailidentities',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/emailidentities/verify',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/emailtemplates',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/emailtemplates/:emailTemplateId',
    sValidator('param', z.object({ employerId: z.uuid(), emailTemplateId: z.string() })),
    sValidator(
      'query',
      z.object({
        emailtemplateId: z.uuid(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/emailtemplates/:emailTemplateId',
    sValidator('param', z.object({ employerId: z.string(), emailTemplateId: z.string() })),
    sValidator('query', z.object({ emailtemplateId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/emailtemplates/:emailTemplateId',
    sValidator('param', z.object({ employerId: z.string(), emailTemplateId: z.string() })),
    sValidator('query', z.object({ emailtemplateId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'x-reportinput': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/actualpartners',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/children',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/contacts',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/WageProposals',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/actualbenefitsanddeductions',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/employees/employments/benefitsanddeductions',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/absences',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
        startDate: z.iso.date(),
        endDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/availablehours',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
        startDate: z.iso.date(),
        endDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/leave',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
        startDate: z.iso.date(),
        endDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/leaverequests',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
        startDate: z.iso.date(),
        endDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/comprehensive',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/declarations',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/declarations/withattachment',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/lastmodifiedversionnumbers',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/leaverequests',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/minimized',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/employees/employments/wages',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employees/selfservice',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/:employerId/employees/selfservice',
    sValidator('param', z.object({ employerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/employmenttemplates',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/externaltenants',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/functions',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/functions',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/leave',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leave/proposedleavehours',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        startDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2022-08-01'] })
          .exactOptional(),
        endDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2022-08-07'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavePolicies',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/leavePolicies',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/:employerId/leavePolicies',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavebalances',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2020-12-31'] })
          .exactOptional(),
        leaveType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ examples: [[1, 15, 99]] }),
            ),
          )
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavebalances/grouped',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2020-12-31'] })
          .exactOptional(),
        leaveType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ examples: [[1, 15, 99]] }),
            ),
          )
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
        groupBy: z.enum(['Department', 'Function']),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavetypes',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/leavetypes/:leaveTypeId',
    sValidator('param', z.object({ leaveTypeId: z.uuid(), employerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/leavetypes/:leaveTypeId',
    sValidator('param', z.object({ leaveTypeId: z.uuid(), employerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/logo',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/logo',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/employers/:employerId/logo',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/logo/:version',
    sValidator('param', z.object({ employerId: z.uuid(), version: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/modules',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/nationalholidays',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/nationalholidays/:nationalHolidayId',
    sValidator('param', z.object({ nationalHolidayId: z.uuid(), employerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providers/employers/:employerId/nationalholidays/:nationalHolidayId',
    sValidator('param', z.object({ nationalHolidayId: z.uuid(), employerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/notes',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/notes',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/notifications',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/payrolladministrations',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/proforma',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/proforma/initialize',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/providerlogo',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/providerlogo/:version',
    sValidator('param', z.object({ employerId: z.uuid(), version: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/useraccessibledepartments',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/users',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/users',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/users/departments',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/users/invite',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/users/link',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/users/:userId/authorizations',
    sValidator('param', z.object({ employerId: z.uuid(), userId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/:employerId/users/:userId/authorizations',
    sValidator('param', z.object({ employerId: z.uuid(), userId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/employers/:employerId/users/:userId/departments',
    sValidator('param', z.object({ employerId: z.uuid(), userId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.object({
          action: z
            .enum(['link', 'unlink'])
            .meta({ description: 'The action to perform.', readOnly: false })
            .exactOptional(),
          departmentId: z
            .uuid()
            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .meta({
              description: 'The unique identifier (GUID/UUID) of the department',
              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
              readOnly: false,
            })
            .exactOptional(),
          hasAccessToSubDepartments: z
            .boolean()
            .meta({
              description:
                'Indicates whether the user will have access to departments that are configured as sub-departments of the selected department.',
              examples: [false],
              readOnly: false,
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/workflows',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/employers/:employerId/workflowtriggermappings',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/employers/:employerId/workflowtriggermappings',
    sValidator('param', z.object({ employerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId/agebasedleave',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId/wagebasedleave',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId/yearsofservicebasedleave',
    sValidator('param', z.object({ leavePolicyId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/notificationsets/:notificationSetId',
    sValidator('param', z.object({ notificationSetId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/users/:providerUserId/configuredexternaltenant',
    sValidator('param', z.object({ providerUserId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/providers/users/:providerUserId/configuredexternaltenant',
    sValidator('param', z.object({ providerUserId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/applicationsets',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/:providerId/applicationsets',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/authorizations',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/authorizationsets',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/billableitems',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/emailidentities',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/:providerId/emailidentities',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/:providerId/emailidentities/verify',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/emailtemplates',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/emailtemplates/:emailTemplateId',
    sValidator('param', z.object({ providerId: z.uuid(), emailTemplateId: z.string() })),
    sValidator(
      'query',
      z.object({
        emailtemplateId: z.uuid(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/:providerId/employers',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/externaltenants',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/leavePolicies',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/logo',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/logo/:version',
    sValidator('param', z.object({ providerId: z.uuid(), version: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/notificationsets',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/payrollprocessstatus',
    sValidator('param', z.object({ providerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        payrollPeriodId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
